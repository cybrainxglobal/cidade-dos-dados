// Glossário da Marina: palavras de dados explicadas sem complicação.
// formas: jeitos de a palavra aparecer nos textos (minúsculas). A primeira vez que uma delas
// aparece numa explicação, ela vira um botão que abre a definição.
// Campos: id, termo, grupo, formas, simples (o que é), cidade (analogia), exemplo,
// cenario (opcional): situação real no ambiente Microsoft, com entrada, processamento e saída.

const gruposGlossario = [
  "Os lugares da cidade", "O caminho dos dados", "Formatos e ferramentas", "Qualidade e regras",
  "Acesso e privacidade", "Pipelines e processamento", "Bancos e modelagem", "DevOps e operação",
  "Nuvem e plataformas Microsoft"
];
// Ordem em que os grupos aparecem na página: do conceito à prática.
const ordemGrupos = [0, 1, 5, 6, 2, 3, 7, 4, 8];

const glossario = [
  // ---------- Os lugares da cidade ----------
  { id: "data-lake", termo: "Data Lake", grupo: 0, formas: ["data lake", "lago de dados"],
    simples: "Um grande depósito que guarda dados de todo tipo (planilhas, fotos, áudios, arquivos de sistemas) do jeito que chegaram, sem mexer.",
    cidade: "O lago, para onde a chuva de dados escorre.",
    exemplo: "Guardar o arquivo do caixa exatamente como ele foi enviado, inclusive com o reenvio.",
    cenario: { titulo: "Rede de farmácias guarda tudo o que chega das lojas",
      entrada: "Toda noite, cada uma das 300 lojas envia um CSV de vendas e os XML das notas fiscais. Um pipeline do Data Factory copia os arquivos para o OneLake (ou para o Azure Data Lake Storage), na pasta bronze/vendas/ano=2026/mes=12/dia=10.",
      processamento: "Quase nenhum: o arquivo fica como chegou. O pipeline só registra metadados (loja de origem, horário de chegada, quantidade de linhas) e confere se o arquivo não veio vazio.",
      saida: "Os originais ficam disponíveis para auditoria e para reprocessar quando uma regra mudar. Cientistas de dados exploram as pastas com notebooks Spark.",
      ferramentas: ["Data Factory", "OneLake", "Azure Data Lake Storage", "Notebook Spark"] } },
  { id: "data-warehouse", termo: "Data Warehouse", grupo: 0, formas: ["data warehouse", "armazém de dados"],
    simples: "Um armazém de dados já conferidos e organizados em tabelas, prontos para relatórios e comparações.",
    cidade: "O supermercado: só vai para a prateleira o que passou pela esteira.",
    exemplo: "A tabela com os 9 pedidos confirmados do domingo.",
    cenario: { titulo: "Financeiro de uma indústria fecha a DRE do mês",
      entrada: "Todo dia às 5h, um pipeline copia os lançamentos novos do ERP (como SAP ou Dynamics 365 Finance) e a planilha de orçamento para tabelas de preparação (staging) do Fabric Warehouse.",
      processamento: "Procedimentos em T-SQL padronizam moeda e centro de custo, tratam estornos e montam um esquema estrela: a fato_lancamentos ligada às dimensões conta, centro de custo e data. Um teste confere se o total bate com o ERP.",
      saida: "Um modelo semântico do Power BI, com medidas como Receita e Margem, alimenta a DRE. A segurança por linha (RLS) faz cada gerente ver só o próprio centro de custo.",
      ferramentas: ["Data Factory", "Fabric Warehouse", "T-SQL", "Power BI"] } },
  { id: "lakehouse", termo: "Lakehouse", grupo: 0, formas: ["lakehouse"],
    simples: "Lago e armazém na mesma base: os arquivos originais e as tabelas tratadas convivem, em camadas.",
    cidade: "O prédio: subsolo (bronze) com os originais, térreo (prata) com os dados limpos e cobertura (ouro) com os números prontos.",
    exemplo: "Recalcular as vendas com uma regra nova sem pedir os arquivos de novo.",
    cenario: { titulo: "Loja virtual acompanha vendas e cliques no mesmo lugar",
      entrada: "Os pedidos do Azure SQL são espelhados no OneLake pelo Mirroring, quase em tempo real, e os cliques do site chegam pelo Eventstream. Atalhos levam tudo para a camada bronze de um Lakehouse do Fabric.",
      processamento: "Notebooks Spark, agendados num pipeline, gravam a prata (sem duplicatas, horário convertido para Brasília, cliente ligado ao pedido) e depois a ouro (vendas por hora e funil de conversão), tudo em tabelas Delta.",
      saida: "O Power BI lê a camada ouro em modo Direct Lake, sem importar cópia. A ciência de dados usa a mesma prata para prever a demanda.",
      ferramentas: ["Mirroring", "Eventstream", "Lakehouse do Fabric", "Notebook Spark", "Direct Lake"] } },
  { id: "camadas", termo: "Bronze, prata e ouro (medalhão)", grupo: 0, formas: ["bronze, prata e ouro", "arquitetura medalhão", "medalhão", "camada ouro", "camada prata", "camada bronze"],
    simples: "Um jeito comum de dividir os dados por grau de tratamento: bronze é o original, prata é o dado limpo e ouro é o número pronto para decidir. Também é chamada de arquitetura medalhão.",
    cidade: "Os três andares do prédio do Lakehouse." },
  { id: "data-mart", termo: "Data Mart", grupo: 0, formas: ["data marts", "data mart", "marts", "mart"],
    simples: "Um recorte dos dados feito para uma área ou público, com só o que ele precisa.",
    cidade: "As lojas especializadas: cada vitrine atende um público.",
    exemplo: "A vitrine do Financeiro, com pagamentos e estornos, sem o telefone do cliente.",
    cenario: { titulo: "Cada área com o seu painel, sem ver o que não deve",
      entrada: "A camada ouro do Lakehouse ou o Fabric Warehouse já têm vendas, campanhas e pagamentos tratados.",
      processamento: "Para cada área, cria-se um recorte: um esquema com visões SQL (mkt, vendas, fin) e um modelo semântico só com as tabelas e colunas daquele público. A segurança por linha mostra a cada gerente só a sua região; colunas sensíveis, como CPF, ficam de fora.",
      saida: "Cada área recebe um aplicativo do Power BI, que também abre no Teams. Marketing vê campanhas; Financeiro vê pagamentos e estornos.",
      ferramentas: ["Fabric Warehouse", "Visões SQL", "Modelo semântico", "Aplicativo do Power BI"] } },
  { id: "data-mesh", termo: "Data Mesh", grupo: 0, formas: ["data mesh", "mesh"],
    simples: "Um jeito de organizar a empresa em que cada área cuida dos dados que conhece melhor e os entrega para as outras como um produto.",
    cidade: "Os bairros: cada um é dono dos seus dados e segue as regras comuns da cidade.",
    exemplo: "O Financeiro é dono dos pagamentos e responde quando um estorno some.",
    cenario: { titulo: "Grupo varejista em que cada área é dona dos seus dados",
      entrada: "Cada área (Vendas, Logística, Financeiro) tem seus workspaces no Fabric, agrupados em Domínios do Fabric. Vendas traz os dados do Dynamics 365; Logística, da API da transportadora; Financeiro, do ERP.",
      processamento: "Cada equipe constrói e mantém os próprios pipelines e testes, publica com CI/CD e responde pela qualidade. Uma equipe de plataforma oferece capacidade, modelos prontos e regras comuns: o mesmo id_cliente, nomes padronizados e rótulos de sensibilidade do Purview.",
      saida: "Produtos de dados com dono, descrição e selo de “Certificado” aparecem no catálogo do OneLake. As outras áreas usam por atalhos, sem copiar, e sabem a quem perguntar.",
      ferramentas: ["Domínios do Fabric", "Workspaces", "Catálogo do OneLake", "Microsoft Purview", "Atalhos"] } },
  { id: "data-fabric", termo: "Data Fabric", grupo: 0, formas: ["data fabric"],
    simples: "Uma camada que conecta dados espalhados pela empresa: ajuda a achar (catálogo), a liberar o acesso (permissões) e a cruzar os dados sem copiar tudo para um lugar só.",
    cidade: "As estradas inteligentes, com placas, cancelas e cruzamentos.",
    exemplo: "Achar a tabela de pagamentos no catálogo e cruzá-la com os pedidos, com acesso autorizado.",
    cenario: { titulo: "Empresa com dados no Azure e na AWS",
      entrada: "Os dados ficam onde estão: pedidos no Azure SQL e entregas num bucket do Amazon S3, herdado de uma aquisição. O OneLake cria um atalho para o S3 e o Mirroring espelha o Azure SQL.",
      processamento: "O Microsoft Purview varre as fontes, monta o catálogo, classifica dados sensíveis (como CPF) e desenha a linhagem. Rótulos de sensibilidade e permissões definem quem pode ver cada conjunto.",
      saida: "A analista busca “entregas” no catálogo, pede acesso, o dono aprova e ela cruza pedidos (Azure) com entregas (S3) numa só consulta SQL, sem cópia manual. A linhagem mostra de onde veio cada número.",
      ferramentas: ["Atalhos do OneLake", "Mirroring", "Microsoft Purview", "Endpoint SQL"] } },
  { id: "microsoft-fabric", termo: "Microsoft Fabric", grupo: 0, formas: ["microsoft fabric"],
    simples: "Plataforma de dados da Microsoft que junta, num só lugar, o lago (OneLake), a integração (Data Factory), o Lakehouse, o Warehouse, o tempo real e o Power BI. Apesar do nome, não é a mesma coisa que o conceito Data Fabric.",
    exemplo: "Um workspace do Fabric com um pipeline, um Lakehouse e um relatório do Power BI." },
  { id: "data-hub", termo: "Data Hub", grupo: 0, formas: ["data hub"],
    simples: "Um ponto central por onde os dados passam e são distribuídos para vários sistemas, com regras de troca combinadas. Mais parecido com uma estação central do que com um depósito.",
    cidade: "A rodoviária: os dados chegam, fazem baldeação e seguem para outros bairros." },

  // ---------- O caminho dos dados ----------
  { id: "ingestao", termo: "Ingestão", grupo: 1, formas: ["ingestão", "ingerir"],
    simples: "Trazer os dados das fontes (site, caixa, banco) para dentro da plataforma de dados.",
    cidade: "A chuva caindo e escorrendo para o lago." },
  { id: "etl", termo: "ETL", grupo: 1, formas: ["etl"],
    simples: "Extrair, Transformar e Carregar: tirar os dados da fonte, tratar (tirar cópias, aplicar regras) e guardar no destino.",
    cidade: "A esteira do supermercado.",
    exemplo: "Tirar as 2 cópias e o estorno antes de pôr os pedidos na prateleira." },
  { id: "elt", termo: "ELT", grupo: 1, formas: ["elt"],
    simples: "A mesma ideia do ETL em outra ordem: primeiro os dados são carregados no destino e depois tratados lá dentro." },
  { id: "lote", termo: "Lote (batch)", grupo: 1, formas: ["lotes", "lote", "batch"],
    simples: "Um pacote de dados enviado de uma vez, como todas as vendas da manhã num arquivo só.",
    cidade: "O balde cheio levado de uma vez até o lago.",
    exemplo: "Os arquivos lote_a.csv e lote_b.csv que o caixa da feira mandou." },
  { id: "metadados", termo: "Metadados", grupo: 1, formas: ["metadados", "metadado"],
    simples: "Dados sobre o dado: de onde veio, quando chegou, o que contém e quem cuida.",
    cidade: "As etiquetas do lago e as placas das estradas.",
    exemplo: "Fonte: Caixa da feira · Chegou: domingo, 11h05 · Conteúdo: fichas #202 e #207." },
  { id: "catalogo", termo: "Catálogo de dados", grupo: 1, formas: ["catálogo de dados", "catálogo"],
    simples: "Uma lista pesquisável dos dados da empresa, com descrição, dono, data de atualização e o caminho para pedir acesso.",
    cidade: "As placas das estradas inteligentes." },
  { id: "linhagem", termo: "Linhagem", grupo: 1, formas: ["linhagem"],
    simples: "O mapa de onde um dado veio e por quais etapas passou até chegar ao relatório.",
    cidade: "O caminho Caixa → Lago → Prateleira → Vitrine.",
    exemplo: "Descobrir que o painel da Dona Lu lia as fichas cruas do lago." },
  { id: "produto-de-dados", termo: "Produto de dados", grupo: 1, formas: ["produtos de dados", "produto de dados"],
    simples: "Um conjunto de dados entregue com cuidado de produto: tem dono, descrição, atualização combinada e um jeito de pedir acesso.",
    cidade: "O selo que o bairro do Financeiro carimba nos pagamentos." },
  { id: "dominio", termo: "Domínio", grupo: 1, formas: ["domínios", "domínio"],
    simples: "Uma área de negócio que conhece bem um assunto, como Vendas ou Financeiro.",
    cidade: "Um bairro da cidade." },
  { id: "governanca-federada", termo: "Governança federada", grupo: 1, formas: ["governança federada"],
    simples: "Regras comuns para todos, com cada área cuidando dos próprios dados.",
    cidade: "As leis valem para a cidade inteira, mas cada bairro cuida das suas ruas." },
  { id: "governanca", termo: "Governança de dados", grupo: 1, formas: ["governança"],
    simples: "O conjunto de regras e de responsáveis que garante que os dados sejam confiáveis, seguros e bem usados." },
  { id: "autosservico", termo: "Autosserviço", grupo: 1, formas: ["autosserviço", "autoatendimento"],
    simples: "Ferramentas que deixam cada área achar e usar os dados sozinha, sem pedir tudo a uma equipe central." },
  { id: "ciclo-de-vida", termo: "Ciclo de vida dos dados", grupo: 1, formas: ["ciclo de vida dos dados", "ciclo de vida"],
    simples: "As fases por que todo dado passa: nasce numa fonte, é trazido (ingestão), guardado, transformado e entregue a quem usa. Por baixo de tudo ficam segurança, governança, orquestração e DataOps.",
    cidade: "Chuva → lago → esteira → prateleira → vitrine." },

  // ---------- Pipelines e processamento ----------
  { id: "pipeline", termo: "Pipeline de dados", grupo: 5, formas: ["pipelines de dados", "pipeline de dados", "pipelines", "pipeline"],
    simples: "A sequência automática de etapas que leva o dado da fonte até quem usa: coletar, tratar, guardar e entregar, sempre na mesma ordem e no horário combinado.",
    cidade: "A linha completa da cidade: caminhão, esteira, prateleira e vitrine funcionando sozinhos todo dia.",
    exemplo: "Todo dia às 5h: copiar as vendas do caixa, tirar as cópias, atualizar a prateleira e o painel.",
    cenario: { titulo: "Atualização diária das vendas de uma rede de padarias",
      entrada: "Às 5h, um gatilho agendado inicia o pipeline no Data Factory do Fabric. A atividade Copy data busca no banco do caixa só as vendas alteradas desde a última execução (carga incremental).",
      processamento: "Em seguida, um notebook limpa e tira duplicatas e um procedimento SQL atualiza o Warehouse. Se uma etapa falha, o pipeline tenta de novo e, se o erro continuar, manda um alerta no Teams.",
      saida: "A última atividade atualiza o modelo semântico do Power BI: o painel abre às 7h com os números de ontem. O histórico de cada execução fica no Monitor do Fabric.",
      ferramentas: ["Pipeline do Data Factory", "Copy data", "Notebook", "Teams", "Monitor do Fabric"] } },
  { id: "orquestracao", termo: "Orquestração", grupo: 5, formas: ["orquestração", "orquestrador", "orquestrar"],
    simples: "Coordenar várias etapas e pipelines: decidir a ordem, o horário, o que fazer se algo falhar e quem avisar.",
    cidade: "O maestro da cidade: ninguém sai antes da hora e, se um caminhão quebra, os seguintes esperam.",
    exemplo: "Só atualizar o painel depois que a carga do Financeiro terminar sem erro." },
  { id: "dag", termo: "DAG", grupo: 5, formas: ["dags", "dag"],
    simples: "O desenho das tarefas de um pipeline, com setas que mostram quem depende de quem, sem voltar em círculo.",
    cidade: "O roteiro do caminhão: primeiro o lago, depois a esteira, depois a prateleira." },
  { id: "airflow", termo: "Apache Airflow", grupo: 5, formas: ["apache airflow", "airflow"],
    simples: "Ferramenta aberta de orquestração muito usada: cada pipeline é escrito em Python como um DAG de tarefas, com agendamento, novas tentativas e alertas.",
    exemplo: "Também existe Airflow gerenciado na nuvem, inclusive dentro do Microsoft Fabric." },
  { id: "dbt", termo: "dbt", grupo: 5, formas: ["dbt"],
    simples: "Ferramenta que organiza as transformações em SQL como código: cada tabela é um arquivo, com testes, documentação e linhagem gerados automaticamente.",
    exemplo: "Um modelo pedidos_confirmados.sql com o teste “id_pedido único e nunca vazio”." },
  { id: "spark", termo: "Apache Spark", grupo: 5, formas: ["apache spark", "pyspark", "spark"],
    simples: "Motor que processa grandes volumes dividindo o trabalho entre várias máquinas ao mesmo tempo. Dá para usar com Python (PySpark), SQL ou Scala.",
    cidade: "Um mutirão: em vez de uma pessoa contar 1 milhão de fichas, cem pessoas contam 10 mil cada e somam no fim.",
    exemplo: "Os notebooks do Microsoft Fabric e do Azure Databricks rodam Spark." },
  { id: "databricks", termo: "Databricks", grupo: 5, formas: ["azure databricks", "databricks"],
    simples: "Plataforma de dados e IA criada pelos autores do Spark. Junta notebooks, Spark, tabelas Delta, pipelines, catálogo (Unity Catalog) e aprendizado de máquina. No Azure, chama-se Azure Databricks.",
    cidade: "Uma fábrica completa instalada no prédio do Lakehouse: máquinas potentes (Spark) e uma portaria que controla quem entra (Unity Catalog).",
    exemplo: "Um job diário que lê a bronze, limpa na prata e calcula a ouro.",
    cenario: { titulo: "Seguradora processa milhões de sinistros com Azure Databricks",
      entrada: "Arquivos de sinistros e fotos chegam ao Azure Data Lake Storage. O Auto Loader do Databricks percebe cada arquivo novo e o carrega numa tabela Delta da camada bronze.",
      processamento: "Pipelines declarativos do Lakeflow (o antigo Delta Live Tables) limpam e validam os dados com regras de qualidade, geram prata e ouro e registram tudo no Unity Catalog, que controla acesso e linhagem. Um job agenda o processo em clusters que ligam e desligam sozinhos.",
      saida: "Analistas consultam a ouro pelo Databricks SQL ou pelo Power BI. Os mesmos dados treinam um modelo que aponta sinistros suspeitos, versionado com MLflow.",
      ferramentas: ["Azure Databricks", "Auto Loader", "Lakeflow", "Unity Catalog", "MLflow"] } },
  { id: "notebook", termo: "Notebook", grupo: 5, formas: ["notebooks", "notebook"],
    simples: "Um documento que mistura código, resultados e textos explicativos, executado em blocos. Muito usado para explorar dados e escrever transformações em Python ou SQL." },
  { id: "streaming", termo: "Streaming (tempo real)", grupo: 5, formas: ["streaming", "tempo real", "fluxo contínuo"],
    simples: "Processar os dados à medida que chegam, evento por evento, em vez de esperar juntar um lote.",
    cidade: "A torneira aberta: a água corre o tempo todo. O lote é o balde cheio levado de uma vez.",
    exemplo: "Avisar em segundos quando a câmara fria passa de 8 °C.",
    cenario: { titulo: "Frigorífico monitora a temperatura das câmaras frias",
      entrada: "Sensores mandam a temperatura a cada 5 segundos para o Azure IoT Hub (ou para os Event Hubs). O Eventstream do Fabric recebe esse fluxo contínuo.",
      processamento: "O Eventstream descarta leituras inválidas e calcula a média por minuto de cada câmara. Os eventos vão para um Eventhouse, onde consultas em KQL olham os últimos minutos.",
      saida: "Um painel em tempo real mostra cada câmara, e o Activator manda um alerta no Teams quando a média passa de 8 °C por mais de 5 minutos.",
      ferramentas: ["IoT Hub / Event Hubs", "Eventstream", "Eventhouse (KQL)", "Activator"] } },
  { id: "cdc", termo: "CDC (captura de mudanças)", grupo: 5, formas: ["captura de mudanças", "cdc"],
    simples: "Técnica que lê só o que mudou na fonte (inserções, alterações e exclusões) desde a última vez, em vez de copiar a tabela inteira.",
    cidade: "O fiscal que anota só as vendas novas e as correções do caixa desde a última visita.",
    exemplo: "O Mirroring do Microsoft Fabric aplica essa ideia: replica só o que mudou no Azure SQL.",
    cenario: { titulo: "Banco do caixa copiado sem pesar o sistema",
      entrada: "O banco Azure SQL do caixa recebe milhares de vendas por hora. Copiar a tabela inteira de hora em hora deixaria o sistema lento.",
      processamento: "O Mirroring do Fabric acompanha as mudanças do banco e replica no OneLake só as inserções, alterações e exclusões, em tabelas Delta, quase em tempo real.",
      saida: "As tabelas espelhadas ficam disponíveis para SQL, notebooks e Power BI (Direct Lake), sem pipeline de cópia e sem consultas pesadas no banco do caixa.",
      ferramentas: ["Azure SQL Database", "Mirroring do Fabric", "OneLake", "Endpoint SQL"] } },
  { id: "carga-incremental", termo: "Carga incremental", grupo: 5, formas: ["carga incremental", "incremental"],
    simples: "Trazer só os registros novos ou alterados desde a última carga, usando uma marca (marca d’água) como a data de alteração.",
    exemplo: "Buscar só os pedidos com data_alteração depois de ontem, 23h59." },
  { id: "idempotencia", termo: "Idempotência", grupo: 5, formas: ["idempotência", "idempotente"],
    simples: "Rodar a mesma etapa duas vezes dá o mesmo resultado que rodar uma. É o que permite refazer uma carga sem medo.",
    cidade: "Se o caixa reenviar o lote, a prateleira continua com 9 pedidos, não 11.",
    exemplo: "Gravar com MERGE pelo id_pedido, em vez de só acrescentar linhas." },
  { id: "backfill", termo: "Backfill", grupo: 5, formas: ["backfill"],
    simples: "Rodar o pipeline para datas passadas, para preencher um buraco ou aplicar uma regra nova ao histórico.",
    cidade: "Recontar os domingos anteriores com a regra nova do estorno." },
  { id: "reverse-etl", termo: "Reverse ETL", grupo: 5, formas: ["reverse etl"],
    simples: "Levar dados tratados de volta para os sistemas do dia a dia, como o CRM ou a ferramenta de e-mail, para a equipe agir com eles.",
    exemplo: "Mandar a lista de clientes que pararam de comprar do Warehouse para o CRM de Vendas." },
  { id: "hadoop", termo: "Hadoop, HDFS e MapReduce", grupo: 5, formas: ["hadoop", "hdfs", "mapreduce"],
    simples: "A primeira geração aberta de big data: o HDFS espalha os arquivos por várias máquinas e o MapReduce processa em duas fases (espalhar e juntar). Hoje, muitas empresas usam Spark e armazenamento em nuvem no lugar." },
  { id: "mensageria", termo: "Mensageria (filas e tópicos)", grupo: 5, formas: ["mensageria", "filas de mensagens", "fila de mensagens"],
    simples: "Sistemas que recebem mensagens de quem produz e entregam a quem consome, sem os dois precisarem estar conectados ao mesmo tempo. Na fila, cada mensagem vai para um consumidor; no tópico (stream), vários leem no seu ritmo.",
    cidade: "Os correios da cidade: o caixa posta a carta e segue o trabalho; quem assinou recebe quando puder.",
    exemplo: "Azure Service Bus (filas), Apache Kafka e Event Hubs (streams)." },
  { id: "kafka", termo: "Apache Kafka", grupo: 5, formas: ["apache kafka", "kafka"],
    simples: "Plataforma aberta de streaming que guarda os eventos em ordem, em tópicos, para vários sistemas lerem no seu ritmo.",
    exemplo: "Os Event Hubs do Azure aceitam aplicativos que falam o protocolo do Kafka." },
  { id: "sincrono", termo: "Síncrono e assíncrono", grupo: 5, formas: ["assíncrono", "assíncrona", "síncrono", "síncrona"],
    simples: "Síncrono: quem pede espera a resposta na hora, como numa ligação. Assíncrono: deixa o recado e segue, como numa mensagem de texto." },

  // ---------- Bancos e modelagem ----------
  { id: "banco-relacional", termo: "Banco de dados relacional", grupo: 6, formas: ["banco de dados relacional", "bancos relacionais", "banco relacional"],
    simples: "Guarda os dados em tabelas que se ligam por chaves e responde a perguntas em SQL.",
    exemplo: "SQL Server, Azure SQL Database, PostgreSQL e MySQL." },
  { id: "nosql", termo: "NoSQL", grupo: 6, formas: ["nosql"],
    simples: "Bancos que não usam só tabelas: guardam documentos (JSON), pares chave-valor, colunas largas ou grafos. Ganham flexibilidade e escala em troca de algumas garantias dos relacionais.",
    exemplo: "Azure Cosmos DB, MongoDB, Redis, Cassandra e Neo4j." },
  { id: "acid", termo: "Transação (ACID)", grupo: 6, formas: ["acid", "transações", "transação"],
    simples: "Um conjunto de operações que acontece por inteiro ou não acontece. ACID resume as garantias: atomicidade, consistência, isolamento e durabilidade.",
    cidade: "Na venda, o dinheiro entra e o pão sai do estoque juntos. Se um falhar, nada é registrado." },
  { id: "indexacao", termo: "Índice de banco de dados", grupo: 6, formas: ["indexação"],
    simples: "Uma estrutura que acelera as buscas, como o índice de um livro. Deixa a leitura rápida, mas pesa um pouco na escrita." },
  { id: "normalizacao", termo: "Normalização", grupo: 6, formas: ["normalização", "desnormalização", "desnormalizar"],
    simples: "Organizar as tabelas para cada informação ficar num lugar só, sem repetição. Desnormalizar é o caminho inverso: repetir de propósito para as consultas ficarem mais simples e rápidas.",
    exemplo: "O endereço do cliente fica na tabela de clientes, não repetido em cada pedido." },
  { id: "oltp-olap", termo: "OLTP e OLAP", grupo: 6, formas: ["oltp", "olap"],
    simples: "OLTP é o sistema do dia a dia, que registra muitas operações pequenas. OLAP é o ambiente de análise, que lê muitos dados de uma vez para responder perguntas.",
    cidade: "O caixa da feira (OLTP) e o escritório do Financeiro fechando o mês (OLAP)." },
  { id: "modelagem-dimensional", termo: "Modelagem dimensional", grupo: 6, formas: ["modelagem dimensional", "modelo dimensional"],
    simples: "Jeito de organizar o Warehouse para análise: tabelas de fatos (o que aconteceu, com números) ligadas a dimensões (quem, o quê, onde, quando).",
    cidade: "O recibo da compra no centro, cercado pelas fichas de quem comprou, o quê, onde e quando.",
    cenario: { titulo: "Rede de supermercados analisa vendas por loja, produto e dia",
      entrada: "Vendas, produtos, lojas e clientes vêm do ERP e do caixa para a camada prata (ou para o staging do Warehouse).",
      processamento: "A equipe monta um esquema estrela: a fato_vendas (uma linha por item vendido, com quantidade e valor) ligada às dimensões produto, loja, cliente e calendário. Mudança de endereço do cliente vira nova versão (SCD tipo 2), para o histórico não mudar.",
      saida: "No Power BI, o modelo semântico liga a fato às dimensões. Perguntas como “vendas de pães por loja em dezembro” ficam rápidas e fáceis de montar.",
      ferramentas: ["Fabric Warehouse ou Lakehouse", "T-SQL ou Spark", "Modelo semântico do Power BI"] } },
  { id: "fato-dimensao", termo: "Fato e dimensão", grupo: 6, formas: ["tabelas fato", "tabela fato", "tabela de fatos", "dimensões", "dimensão"],
    simples: "Fato é o registro do acontecimento com números, como cada venda com o valor. Dimensão é a ficha que descreve o contexto: produto, cliente, loja, data.",
    cidade: "O recibo da compra (fato) e as fichas de quem comprou, o quê e onde (dimensões)." },
  { id: "esquema-estrela", termo: "Esquema estrela e floco de neve", grupo: 6, formas: ["esquema estrela", "floco de neve", "star schema"],
    simples: "Estrela: um fato no centro ligado direto às dimensões. Floco de neve: as dimensões se dividem em subtabelas. O Power BI funciona melhor com o esquema estrela." },
  { id: "scd", termo: "SCD (dimensão que muda devagar)", grupo: 6, formas: ["scd"],
    simples: "Regra para quando um dado da ficha muda com o tempo, como o bairro do cliente. No tipo 1, sobrescreve. No tipo 2, guarda a versão antiga com datas de validade, para o histórico não mudar.",
    cidade: "Quando a cliente muda de bairro, as compras antigas continuam contando para o bairro antigo." },
  { id: "granularidade", termo: "Granularidade", grupo: 6, formas: ["granularidade", "grão"],
    simples: "O que exatamente cada linha da tabela representa: um pedido, um item do pedido ou um dia. Definir isso primeiro evita contar a mesma coisa duas vezes.",
    exemplo: "Na prateleira da feira, o grão é “um pedido confirmado por linha”." },
  { id: "cap", termo: "Teorema CAP", grupo: 6, formas: ["teorema cap"],
    simples: "Em sistemas espalhados por várias máquinas, quando a rede falha é preciso escolher: responder sempre (disponibilidade) ou responder só com o dado garantidamente atual (consistência)." },
  { id: "escala", termo: "Escala vertical e horizontal", grupo: 6, formas: ["escala horizontal", "escala vertical", "escalar"],
    simples: "Vertical: trocar por uma máquina maior. Horizontal: somar mais máquinas trabalhando juntas.",
    cidade: "Um caminhão maior ou mais caminhões." },

  // ---------- Formatos e ferramentas ----------
  { id: "api", termo: "API", grupo: 2, formas: ["apis", "api"],
    simples: "Um guichê combinado entre sistemas: um sistema pede uma informação e o outro responde num formato conhecido.",
    exemplo: "A loja pergunta à transportadora onde está o pacote e recebe a resposta." },
  { id: "json", termo: "JSON", grupo: 2, formas: ["json"],
    simples: "Um formato de texto que organiza os dados em pares de nome e valor. É muito usado nas respostas de APIs.",
    exemplo: "rastreio: BR123 · situação: Entregue." },
  { id: "csv", termo: "CSV", grupo: 2, formas: ["csv"],
    simples: "Uma tabela gravada como texto simples: uma linha por registro e as colunas separadas por vírgula ou ponto e vírgula." },
  { id: "xlsx", termo: "XLSX", grupo: 2, formas: ["xlsx"],
    simples: "O arquivo do Excel. Pode ter várias abas, fórmulas e formatação." },
  { id: "avro", termo: "Avro", grupo: 2, formas: ["avro"],
    simples: "Formato compacto que grava o esquema (os nomes e tipos das colunas) junto com os dados. Comum em streaming e no Kafka." },
  { id: "sql", termo: "SQL", grupo: 2, formas: ["t-sql", "sql"],
    simples: "A linguagem usada para fazer perguntas às tabelas, como “quanto vendemos por dia?”. O T-SQL é o “sotaque” de SQL da Microsoft." },
  { id: "python", termo: "Python", grupo: 2, formas: ["python"],
    simples: "A linguagem de programação mais usada em dados: scripts de ingestão, notebooks, Spark (PySpark), testes e automação." },
  { id: "banco-operacional", termo: "Banco de dados operacional", grupo: 2, formas: ["banco operacional", "banco de dados operacional"],
    simples: "O banco que registra o dia a dia, uma operação por vez, como o sistema do caixa. É feito para atender rápido, não para análises pesadas." },
  { id: "erp", termo: "ERP", grupo: 2, formas: ["erp"],
    simples: "O sistema que registra a operação da empresa inteira: vendas, compras, estoque, notas fiscais e finanças.",
    exemplo: "SAP S/4HANA e Dynamics 365 Finance." },
  { id: "bucket", termo: "Bucket", grupo: 2, formas: ["buckets", "bucket"],
    simples: "Nome que a AWS e o Google dão a uma grande “pasta” na nuvem onde os arquivos ficam guardados." },
  { id: "delta-iceberg", termo: "Delta e Iceberg", grupo: 2, formas: ["delta lake", "delta", "iceberg"],
    simples: "Formatos que guardam, junto com os arquivos, um índice dizendo quais arquivos formam a tabela. Assim, várias ferramentas leem os arquivos como se fossem uma tabela só, com histórico de versões." },
  { id: "colunar", termo: "Formato colunar (Parquet)", grupo: 2, formas: ["formato colunar", "colunar", "parquet"],
    simples: "Um formato que guarda os dados coluna por coluna. Se a pergunta usa só duas colunas, a ferramenta lê só essas duas: fica mais rápido e mais barato." },
  { id: "particao", termo: "Partição", grupo: 2, formas: ["particionar", "partições", "partição"],
    simples: "Dividir os arquivos em pastas, por exemplo uma por dia, para que a consulta pule o que não interessa." },
  { id: "mecanismo-consulta", termo: "Ferramenta de consulta", grupo: 2, formas: ["mecanismo de consulta", "ferramenta de consulta"],
    simples: "A ferramenta que recebe a pergunta (em SQL, por exemplo), lê os dados e devolve a resposta.",
    exemplo: "Amazon Athena, BigQuery e o endpoint SQL do Fabric." },
  { id: "modelo-semantico", termo: "Modelo semântico", grupo: 2, formas: ["modelos semânticos", "modelo semântico"],
    simples: "No Power BI, a parte que guarda as regras de cálculo (as medidas) e as ligações entre as tabelas. Vários relatórios podem usar o mesmo modelo.",
    cidade: "A régua comum: todo relatório mede do mesmo jeito." },
  { id: "visao", termo: "Visão", grupo: 2, formas: ["visões sql", "visão sql", "visão autorizada", "visões autorizadas"],
    simples: "Uma consulta salva que aparece como se fosse uma tabela. Mostra só as linhas e colunas de que um público precisa.",
    cidade: "Uma vitrine montada sem tirar os produtos do estoque." },
  { id: "conector", termo: "Conector", grupo: 2, formas: ["conectores", "conector"],
    simples: "Uma peça pronta que ensina uma ferramenta a conversar com outro sistema: uma API, um banco ou uma planilha." },
  { id: "atalho", termo: "Atalho", grupo: 2, formas: ["atalhos", "atalho"],
    simples: "Um apontamento para dados que continuam em outro lugar, como um atalho no computador: dá para usar sem copiar." },

  // ---------- Qualidade e regras ----------
  { id: "duplicata", termo: "Duplicata", grupo: 3, formas: ["duplicatas", "duplicata", "deduplicar", "duplicação"],
    simples: "O registro repetido de um mesmo acontecimento. Deduplicar é reconhecer e tirar essas repetições.",
    cidade: "As cópias do reenvio do caixa: #202 e #207." },
  { id: "identificador", termo: "Identificador (chave)", grupo: 3, formas: ["identificadores", "identificador", "chave comum"],
    simples: "Um código único que aponta para uma coisa só, como o número do pedido. É a chave para ligar uma tabela à outra.",
    exemplo: "id_pedido #205." },
  { id: "cruzamento", termo: "Cruzar tabelas", grupo: 3, formas: ["cruzamento", "cruzar", "junção", "junções"],
    simples: "Juntar duas tabelas usando uma coluna em comum, como ligar cada pedido ao seu pagamento pelo id_pedido.",
    cidade: "O cruzamento das estradas, onde dados de bairros diferentes se encontram." },
  { id: "metrica", termo: "Métrica", grupo: 3, formas: ["métricas", "métrica", "medidas"],
    simples: "Um número definido com uma regra clara, como “pedidos confirmados por dia”. No Power BI, as métricas viram medidas." },
  { id: "indicador", termo: "Indicador", grupo: 3, formas: ["indicadores", "indicador"],
    simples: "Uma métrica usada para acompanhar se as coisas vão bem, como “% de entregas no prazo”." },
  { id: "agregado", termo: "Agregado", grupo: 3, formas: ["agregados", "agregado", "agregação", "agregar"],
    simples: "Um resumo que junta vários registros num número só: total por dia, média por turno." },
  { id: "estorno", termo: "Estorno", grupo: 3, formas: ["estornos", "estorno", "estornado"],
    simples: "A devolução do dinheiro de um pagamento. Pedido estornado não conta como venda.",
    cidade: "O pedido #205 da Dona Lu." },
  { id: "conciliacao", termo: "Conciliação", grupo: 3, formas: ["conciliação", "conciliar"],
    simples: "Conferir duas fontes independentes, como o extrato do banco e a lista de pedidos, para ver se contam a mesma história." },
  { id: "reprocessar", termo: "Reprocessar", grupo: 3, formas: ["reprocessar", "reprocessamento"],
    simples: "Refazer o tratamento a partir dos dados originais, por exemplo quando uma regra muda." },
  { id: "utc", termo: "UTC e fuso horário", grupo: 3, formas: ["utc", "fuso"],
    simples: "UTC é a hora de referência mundial. Brasília fica 3 horas atrás: 14h em UTC são 11h em Brasília." },
  { id: "amostra", termo: "Amostra", grupo: 3, formas: ["amostra"],
    simples: "A quantidade de casos usada num cálculo. Uma média feita com poucas respostas pode enganar." },
  { id: "contrato-de-dados", termo: "Contrato de dados", grupo: 3, formas: ["contrato de dados"],
    simples: "Um acordo entre quem produz e quem usa um dado: quais campos vêm, com que qualidade e como as mudanças serão avisadas." },
  { id: "qualidade-dados", termo: "Qualidade de dados", grupo: 3, formas: ["qualidade de dados", "qualidade dos dados", "regras de qualidade"],
    simples: "Medir se os dados estão completos, únicos, válidos, atualizados e consistentes, com testes automáticos que barram ou avisam quando algo foge da regra.",
    cidade: "O inspetor da esteira.",
    exemplo: "Teste: id_pedido nunca vazio e nunca repetido; valor sempre maior que zero." },

  // ---------- DevOps e operação ----------
  { id: "git", termo: "Git", grupo: 7, formas: ["controle de versão", "versionamento", "github", "git"],
    simples: "Sistema que guarda o histórico de cada mudança no código, com autor e data. Permite trabalhar em ramificações (branches) e voltar atrás.",
    cidade: "O livro de obras da prefeitura: toda reforma fica anotada e dá para desfazer.",
    exemplo: "GitHub e Azure Repos guardam o repositório; o Microsoft Fabric conecta um workspace ao Git." },
  { id: "pull-request", termo: "Pull request", grupo: 7, formas: ["pull requests", "pull request", "code review"],
    simples: "Pedido para juntar uma mudança ao código principal. Outra pessoa revisa e os testes automáticos rodam antes da aprovação." },
  { id: "ci-cd", termo: "CI/CD", grupo: 7, formas: ["ci/cd", "integração contínua", "entrega contínua", "implantação contínua"],
    simples: "CI (integração contínua): a cada mudança, testes automáticos conferem se nada quebrou. CD (entrega contínua): o que passou nos testes é publicado de forma automática e repetível, de desenvolvimento para teste e produção.",
    cidade: "A inspeção de obras: toda reforma é testada numa rua de treino antes de mudar a rua de verdade.",
    exemplo: "GitHub Actions ou Azure Pipelines rodando os testes a cada pull request.",
    cenario: { titulo: "Equipe de dados publica mudanças sem medo de quebrar o painel",
      entrada: "A engenheira cria uma ramificação (branch) no Git, altera o notebook e uma medida do modelo semântico e abre um pull request no GitHub ou no Azure DevOps.",
      processamento: "O pull request dispara o GitHub Actions (ou o Azure Pipelines): testes do código Python, validação do modelo e testes de dados numa amostra. Um colega revisa. Aprovado, o código entra na ramificação principal.",
      saida: "Os pipelines de implantação do Fabric levam a mudança de Desenvolvimento para Teste e, depois de validada, para Produção, trocando a conexão de cada ambiente por regras de implantação. Se der problema, volta-se à versão anterior pelo Git.",
      ferramentas: ["Git", "GitHub Actions / Azure Pipelines", "Integração Git do Fabric", "Pipelines de implantação"] } },
  { id: "ambientes", termo: "Ambientes (dev, teste e produção)", grupo: 7, formas: ["dev, teste e produção", "ambiente de produção", "ambiente de desenvolvimento", "ambiente de teste"],
    simples: "Cópias separadas da solução: desenvolvimento para criar, teste para validar e produção, a que as pessoas usam de verdade.",
    cidade: "A maquete, a rua de treino e a cidade real." },
  { id: "iac", termo: "Infraestrutura como código (IaC)", grupo: 7, formas: ["infraestrutura como código", "terraform", "bicep", "iac"],
    simples: "Descrever servidores, bancos e permissões em arquivos de texto versionados no Git, para criar tudo igual de novo com um comando.",
    cidade: "A planta da cidade: com ela, dá para construir um bairro idêntico em outro lugar.",
    exemplo: "Terraform ou Bicep criando o Data Factory e o armazenamento do ambiente de teste." },
  { id: "docker", termo: "Contêiner (Docker)", grupo: 7, formas: ["contêineres", "contêiner", "docker"],
    simples: "Pacote que leva o programa junto com tudo de que ele precisa para rodar igual em qualquer máquina.",
    cidade: "O contêiner de mudança: tudo fechado, chega inteiro em qualquer porto." },
  { id: "kubernetes", termo: "Kubernetes", grupo: 7, formas: ["kubernetes", "aks"],
    simples: "Sistema que organiza muitos contêineres: liga, desliga, reinicia os que caem e distribui o trabalho entre as máquinas.",
    cidade: "O porto que decide onde fica cada contêiner.",
    exemplo: "O AKS é o Kubernetes gerenciado do Azure." },
  { id: "testes", termo: "Testes de código e de dados", grupo: 7, formas: ["testes unitários", "teste unitário", "testes de integração", "teste de integração", "testes automáticos", "smoke test"],
    simples: "Unitário: testa uma peça isolada, como uma função de limpeza. Integração: testa as peças juntas, como o pipeline com dados de amostra. Ponta a ponta: do caixa ao painel. Smoke: um teste rápido logo depois de publicar, para ver se o básico funciona." },
  { id: "observabilidade", termo: "Monitoramento e observabilidade", grupo: 7, formas: ["observabilidade", "monitoramento", "alertas"],
    simples: "Acompanhar se os pipelines rodaram, quanto demoraram, quantas linhas trouxeram e se os dados estão em dia, com alertas quando algo foge do normal.",
    cidade: "A central de câmeras da cidade: avisa quando o caminhão atrasa.",
    exemplo: "O Monitor do Fabric, o Azure Monitor e ferramentas como o Datadog." },
  { id: "sla", termo: "SLA e atualização (freshness)", grupo: 7, formas: ["freshness", "sla"],
    simples: "SLA é a promessa de serviço: até que horas os dados chegam e com que frequência. Freshness é quão recente o dado está agora.",
    exemplo: "“As vendas de ontem estão no painel até as 7h.”" },
  { id: "dataops", termo: "DataOps", grupo: 7, formas: ["dataops"],
    simples: "Levar ao trabalho com dados as práticas de DevOps: versionar, testar, automatizar a publicação e monitorar, para entregar mais rápido e com menos erro." },

  // ---------- Acesso e privacidade ----------
  { id: "permissao", termo: "Permissão de acesso", grupo: 4, formas: ["permissões", "permissão", "controle de acesso"],
    simples: "A regra que diz quem pode ver ou mudar cada dado.",
    cidade: "A cancela das estradas inteligentes." },
  { id: "autenticacao", termo: "Autenticação e autorização", grupo: 4, formas: ["autenticação", "autorização", "microsoft entra id", "entra id"],
    simples: "Autenticação confere quem você é (login, senha, segundo fator). Autorização decide o que você pode fazer depois de entrar. No mundo Microsoft, o login fica com o Microsoft Entra ID (antigo Azure AD).",
    cidade: "Mostrar o documento na portaria (autenticação) e ter a chave do andar certo (autorização)." },
  { id: "menor-privilegio", termo: "Menor privilégio", grupo: 4, formas: ["menor privilégio"],
    simples: "Cada pessoa recebe só o acesso de que precisa para o seu trabalho, nada a mais." },
  { id: "rls", termo: "Segurança por linha (RLS)", grupo: 4, formas: ["segurança por linha", "rls"],
    simples: "Regra que filtra as linhas que cada pessoa enxerga na mesma tabela ou no mesmo relatório.",
    exemplo: "O gerente do Sul vê só as vendas do Sul, no mesmo painel que o gerente do Norte." },
  { id: "criptografia", termo: "Criptografia", grupo: 4, formas: ["criptografia", "criptografados", "criptografado"],
    simples: "Embaralhar os dados com uma chave para que só quem tem a chave consiga ler, tanto guardados quanto viajando pela rede." },
  { id: "mascaramento", termo: "Mascaramento e tokenização", grupo: 4, formas: ["mascaramento", "mascarar", "tokenização"],
    simples: "Mascarar é esconder parte do dado na exibição (***.456.789-**). Tokenizar é trocar o dado por um código sem relação com ele, guardando a correspondência num cofre separado.",
    exemplo: "O Azure SQL e o Fabric Warehouse têm mascaramento dinâmico de dados." },
  { id: "auditoria", termo: "Auditoria", grupo: 4, formas: ["auditoria", "auditar"],
    simples: "O registro de quem acessou ou mudou o quê, e quando. Serve para investigar e para provar o que aconteceu." },
  { id: "lgpd", termo: "LGPD", grupo: 4, formas: ["lgpd", "gdpr"],
    simples: "A Lei Geral de Proteção de Dados: a lei brasileira que diz como empresas podem coletar e usar dados pessoais. Na Europa, o equivalente é o GDPR." },
  { id: "dado-sensivel", termo: "Dado pessoal sensível", grupo: 4, formas: ["dados pessoais sensíveis", "dados sensíveis", "dado sensível"],
    simples: "Dados pessoais que pedem cuidado extra pela LGPD, como saúde, religião e biometria." },
  { id: "pseudonimizacao", termo: "Pseudonimização", grupo: 4, formas: ["pseudonimização", "pseudonimizar", "pseudonimizado"],
    simples: "Trocar nome e documento por um código. Continua sendo dado pessoal, porque quem tem a tabela de códigos consegue voltar à pessoa." },
  { id: "anonimizacao", termo: "Anonimização", grupo: 4, formas: ["anonimização", "anonimizados", "anonimizar", "anônimo"],
    simples: "Tirar qualquer jeito razoável de descobrir quem é a pessoa. Um dado anonimizado deixa de ser dado pessoal." },
  { id: "retencao", termo: "Prazo de guarda (retenção)", grupo: 4, formas: ["retenção", "prazo de guarda"],
    simples: "Por quanto tempo um dado pode ficar guardado antes de ser apagado." },

  // ---------- Nuvem e plataformas Microsoft ----------
  { id: "nuvem", termo: "Computação em nuvem", grupo: 8, formas: ["computação em nuvem", "nuvem"],
    simples: "Usar servidores, armazenamento e serviços de um provedor pela internet, pagando pelo uso, em vez de comprar máquinas.",
    exemplo: "Microsoft Azure, AWS e Google Cloud." },
  { id: "serverless", termo: "Serverless (sem servidor)", grupo: 8, formas: ["serverless", "sem servidor"],
    simples: "Você usa o serviço e paga pelo uso sem cuidar das máquinas por trás. O provedor aumenta ou reduz a capacidade conforme a demanda." },
  { id: "azure", termo: "Microsoft Azure", grupo: 8, formas: ["microsoft azure", "azure"],
    simples: "A nuvem da Microsoft: oferece armazenamento, bancos de dados, integração, IA e centenas de outros serviços." },
  { id: "adls", termo: "Azure Data Lake Storage", grupo: 8, formas: ["azure data lake storage", "azure blob storage", "blob storage", "adls"],
    simples: "O armazenamento de arquivos do Azure feito para lagos de dados: guarda arquivos de qualquer tamanho em pastas, com permissões por pasta." },
  { id: "onelake", termo: "OneLake", grupo: 8, formas: ["onelake"],
    simples: "O lago único do Microsoft Fabric: todas as equipes guardam arquivos e tabelas Delta num só lugar, e os atalhos trazem dados de outros lugares sem copiar.",
    cidade: "O lago central da cidade, com canais para os lagos vizinhos." },
  { id: "data-factory", termo: "Data Factory", grupo: 8, formas: ["azure data factory", "data factory"],
    simples: "O serviço de integração da Microsoft, no Azure e no Fabric: copia dados de centenas de fontes com conectores, transforma com fluxos visuais (Dataflow Gen2) e agenda tudo em pipelines.",
    cidade: "A frota de caminhões e a esteira, com horário marcado." },
  { id: "synapse", termo: "Azure Synapse Analytics", grupo: 8, formas: ["azure synapse", "synapse"],
    simples: "Plataforma de análise do Azure que junta armazém SQL, Spark e pipelines. Veio antes do Fabric e ainda é usada por muitas empresas; a Microsoft apresenta o Fabric como o próximo passo." },
  { id: "power-bi", termo: "Power BI", grupo: 8, formas: ["power bi"],
    simples: "A ferramenta de relatórios e painéis da Microsoft. Lê os dados por um modelo semântico e permite filtrar, cruzar e compartilhar.",
    cidade: "O painel da barraca da Dona Lu." },
  { id: "direct-lake", termo: "Direct Lake", grupo: 8, formas: ["direct lake"],
    simples: "Modo do Power BI no Fabric que lê as tabelas Delta do OneLake direto, sem importar uma cópia e sem consultar a fonte a cada clique." },
  { id: "mirroring", termo: "Mirroring (espelhamento)", grupo: 8, formas: ["mirroring", "espelhamento", "espelhados", "espelhadas"],
    simples: "Recurso do Microsoft Fabric que mantém no OneLake uma réplica, quase em tempo real, de bancos como Azure SQL, Cosmos DB e Snowflake, sem montar pipeline." },
  { id: "eventstream", termo: "Eventstream e Event Hubs", grupo: 8, formas: ["eventstream", "event hubs"],
    simples: "Os Event Hubs do Azure recebem milhões de eventos por segundo. No Fabric, o Eventstream captura, transforma e entrega esses eventos em tempo real para um Lakehouse ou um Eventhouse." },
  { id: "purview", termo: "Microsoft Purview", grupo: 8, formas: ["microsoft purview", "purview"],
    simples: "O serviço de governança da Microsoft: mapeia e cataloga os dados, mostra a linhagem, classifica informações sensíveis (como CPF) e aplica rótulos de sensibilidade.",
    cidade: "A prefeitura, com o mapa oficial, as placas e a fiscalização." },
  { id: "unity-catalog", termo: "Unity Catalog", grupo: 8, formas: ["unity catalog"],
    simples: "O catálogo e o controle de acesso do Databricks: registra tabelas, arquivos e modelos, define quem acessa e mostra a linhagem." }
];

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
      return `<button type="button" class="termo" data-termo="${termo.id}" aria-label="${achado}: o que é ${termo.termo}?">${achado}</button>`;
    });
  }).join("");
}

// Situação real no ambiente Microsoft: entrada → processamento → saída.
function cenarioMs(termo) {
  const c = termo.cenario;
  if (!c) return "";
  const usados = new Set([termo.id]);
  const passos = [["entrada", "Entrada", c.entrada], ["processamento", "Processamento", c.processamento], ["saida", "Saída", c.saida]];
  return `<div class="ms-cenario">
    <p class="ms-rotulo">${icon("route")} Na vida real, com Microsoft</p>
    <h4>${c.titulo}</h4>
    <ol class="ms-fluxo">${passos.map(([classe, nome, texto], i) => `<li class="ms-${classe}"><span class="ms-fase">${i + 1} · ${nome}</span><p>${comGlossario(texto, usados, 3)}</p></li>`).join("")}</ol>
    <p class="ms-ferramentas"><span class="sr-only">Ferramentas usadas: </span>${c.ferramentas.map((f) => `<span>${f}</span>`).join("")}</p>
  </div>`;
}

function explicacaoTermo(termo, comCenario = true) {
  return `<p>${termo.simples}</p>
    ${termo.cidade ? `<p class="termo-cidade"><strong>Na cidade:</strong> ${termo.cidade}</p>` : ""}
    ${termo.exemplo ? `<p class="termo-exemplo"><strong>Exemplo:</strong> ${termo.exemplo}</p>` : ""}
    ${comCenario ? cenarioMs(termo) : ""}`;
}

function abrirTermo(id) {
  const termo = glossario.find((g) => g.id === id);
  if (!termo) return;
  openDialog(`${icon("bulb")} Glossário da Marina`, termo.termo, `${explicacaoTermo(termo)}<button type="button" class="text-button" data-go="glossario" data-ancora="g-${termo.id}">${icon("arrow")} Ver todas as palavras</button>`);
}

let glossarioSoCenarios = false;

function renderGlossario() {
  const comCenario = glossario.filter((g) => g.cenario).length;
  return `<section class="glossario">
    <div class="section-lead"><div class="eyebrow">${icon("bulb")} Glossário da Marina</div>
      <h1 tabindex="-1">Palavras de dados, sem complicação<span class="title-dot">.</span></h1>
      <p>${glossario.length} palavras explicadas em linguagem do dia a dia, ligadas a um lugar da cidade. ${comCenario} delas trazem um cenário real no ambiente Microsoft, com entrada, processamento e saída. Nas explicações do site, as palavras sublinhadas também abrem a definição.</p></div>
    <div class="glossario-ferramentas">
      <label class="glossario-busca">${icon("filter")}<span class="sr-only">Buscar palavra</span><input type="search" id="glossario-busca" placeholder="Buscar palavra… (ex.: pipeline, cancela, CI/CD)" autocomplete="off"></label>
      <button type="button" class="button quiet" data-glossario-cenarios aria-pressed="${glossarioSoCenarios}">${icon("route")} Só os cenários Microsoft</button>
    </div>
    <nav class="glossario-grupos" aria-label="Grupos do glossário">${ordemGrupos.map((i) => `<button type="button" data-rolar="grupo-${i}">${gruposGlossario[i]}</button>`).join("")}</nav>
    <p class="glossario-vazio" id="glossario-vazio" hidden>Nenhuma palavra encontrada. Tente outra grafia.</p>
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
