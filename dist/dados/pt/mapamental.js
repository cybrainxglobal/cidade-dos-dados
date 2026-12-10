// Mapa mental da engenharia de dados, seguindo a trilha do roadmap.sh/data-engineer.
// Cada nó: r (rótulo), t (texto próprio, opcional), g (id do glossário, opcional),
// ms (como aparece no mundo Microsoft, opcional) e f (filhos).
// Os nós com "g" mostram a definição, a analogia e o cenário Microsoft do glossário.

const mapaMental = { r: "Engenharia de dados", t: "Construir e manter os caminhos que levam os dados de onde nascem até quem decide, com qualidade, segurança e no horário certo. Os números mostram uma ordem de estudo, inspirada no roadmap.sh: comece pelo 1 e avance.", f: [
  { r: "Fundamentos", t: "O que a profissão faz e como os dados vivem, do nascimento até o painel.", f: [
    { r: "O que é engenharia de dados", t: "Projetar, construir e operar os sistemas que coletam, guardam, tratam e entregam dados. Na cidade, é quem constrói e mantém o lago, a esteira, as prateleiras e as estradas: se essa encanação falha, nenhum painel funciona." },
    { r: "Ciclo de vida dos dados", g: "ciclo-de-vida", f: [
      { r: "Geração", t: "Onde o dado nasce: sistemas, aplicativos, sensores, planilhas. A engenharia raramente controla a fonte, mas precisa conhecê-la bem." },
      { r: "Ingestão", g: "ingestao" },
      { r: "Armazenamento", t: "Escolher onde e como guardar: lago, armazém, Lakehouse, banco. Pesa custo, volume, velocidade de leitura e quem vai usar." },
      { r: "Transformação", g: "etl" },
      { r: "Entrega (serving)", t: "Deixar o dado pronto para quem usa: painéis, APIs, modelos de IA ou outros sistemas." } ] },
    { r: "Engenharia × ciência de dados", t: "A engenharia constrói as estradas e garante que o dado chegue limpo e no horário; a ciência de dados usa esse dado para prever e descobrir padrões. Uma depende da outra." },
    { r: "Habilidades do dia a dia", t: "SQL, Python, modelagem, nuvem, automação e, tão importante quanto, conversar com as áreas de negócio para entender o que cada número significa." },
    { r: "Escolher tecnologias", t: "Comece pelo problema: volume, velocidade, quem usa, orçamento e o que a equipe já sabe. Ferramenta boa é a que a equipe consegue manter funcionando." } ] },
  { r: "Programação", t: "As ferramentas de trabalho de toda pessoa engenheira de dados.", f: [
    { r: "SQL", g: "sql" },
    { r: "Python (recomendado)", g: "python" },
    { r: "Scala, Java e Go", t: "Aparecem em sistemas de alto desempenho e no ecossistema do Spark e do Kafka. Não são obrigatórias para começar." },
    { r: "Git e GitHub", g: "git" },
    { r: "Linux e terminal", t: "A maioria dos servidores e contêineres roda Linux. Navegar em pastas, ler logs e rodar scripts no terminal é básico." },
    { r: "Redes", t: "Noções de IP, portas, DNS, HTTPS e firewall ajudam a entender por que a conexão com uma fonte falha." },
    { r: "Estruturas de dados", t: "Listas, dicionários, filas, ordenação e custo de cada operação: ajudam a escrever código que aguenta milhões de linhas." },
    { r: "Sistemas distribuídos", t: "Vários computadores trabalhando como um só. Trazem escala, mas também falhas parciais, atrasos e cópias que precisam ser coordenadas." } ] },
  { r: "Fontes de dados", t: "De onde os dados chegam. Cada fonte tem seu ritmo, seu formato e seus problemas.", f: [
    { r: "Bancos operacionais", g: "banco-operacional" },
    { r: "APIs", g: "api" },
    { r: "Logs", t: "Registros automáticos do que aconteceu num sistema: acessos, erros, cliques. São volumosos e ótimos para entender comportamento." },
    { r: "Apps móveis", t: "Eventos de uso do aplicativo (telas, toques, compras), muitas vezes enviados em lotes quando o celular volta a ter internet." },
    { r: "IoT (sensores)", t: "Sensores mandando leituras o tempo todo: temperatura, posição, consumo. Pedem ingestão em tempo real.", ms: "Azure IoT Hub, Event Hubs e Eventstream do Fabric." },
    { r: "Arquivos e planilhas", t: "CSV, XLSX e JSON enviados por parceiros ou exportados de sistemas. Ainda muito comuns, e cheios de surpresas de formato." } ] },
  { r: "Bancos de dados", t: "Onde as aplicações guardam e consultam dados. Entender cada tipo ajuda a extrair sem atrapalhar.", f: [
    { r: "Relacionais", g: "banco-relacional", f: [
      { r: "SQL Server e Azure SQL", t: "O banco relacional da Microsoft, em servidor próprio (SQL Server) ou como serviço na nuvem (Azure SQL Database).", ms: "O Mirroring do Fabric replica o Azure SQL no OneLake." },
      { r: "PostgreSQL e MySQL", t: "Bancos relacionais abertos e muito populares. No Azure, existem versões gerenciadas dos dois." },
      { r: "Índices", g: "indexacao" },
      { r: "Transações (ACID)", g: "acid" } ] },
    { r: "NoSQL", g: "nosql", f: [
      { r: "Documento", t: "Guarda cada registro como um documento JSON flexível.", ms: "Azure Cosmos DB e MongoDB." },
      { r: "Chave-valor", t: "Busca muito rápida por uma chave, como um armário com etiquetas. Usado para cache e sessões.", ms: "Azure Cache for Redis." },
      { r: "Colunar largo", t: "Muitas colunas, escrita massiva e dados espalhados por várias máquinas. Ex.: Cassandra, HBase." },
      { r: "Grafo", t: "Guarda pessoas, coisas e as ligações entre elas. Ótimo para redes sociais e detecção de fraude. Ex.: Neo4j." } ] },
    { r: "Normalização", g: "normalizacao" },
    { r: "OLTP × OLAP", g: "oltp-olap" },
    { r: "Teorema CAP", g: "cap" },
    { r: "Escala vertical × horizontal", g: "escala" } ] },
  { r: "Modelagem de dados", t: "Desenhar as tabelas para que as perguntas sejam fáceis de responder e difíceis de errar.", f: [
    { r: "Modelagem dimensional", g: "modelagem-dimensional" },
    { r: "Fato e dimensão", g: "fato-dimensao" },
    { r: "Estrela × floco de neve", g: "esquema-estrela" },
    { r: "SCD", g: "scd" },
    { r: "Granularidade", g: "granularidade" },
    { r: "Modelo semântico", g: "modelo-semantico" } ] },
  { r: "Arquiteturas", t: "Os lugares da cidade: jeitos de organizar onde os dados ficam e como circulam.", f: [
    { r: "Data Lake", g: "data-lake" },
    { r: "Data Warehouse", g: "data-warehouse" },
    { r: "Lakehouse", g: "lakehouse", f: [
      { r: "Bronze, prata e ouro", g: "camadas" },
      { r: "Delta e Iceberg", g: "delta-iceberg" } ] },
    { r: "Data Mart", g: "data-mart" },
    { r: "Data Mesh", g: "data-mesh" },
    { r: "Data Fabric", g: "data-fabric" },
    { r: "Data Hub", g: "data-hub" },
    { r: "Formatos de arquivo", t: "Como o dado é gravado muda a velocidade, o custo e quem consegue ler.", f: [
      { r: "CSV e JSON", g: "csv" },
      { r: "Parquet (colunar)", g: "colunar" },
      { r: "Avro", g: "avro" },
      { r: "Partições", g: "particao" } ] } ] },
  { r: "Ingestão", t: "Trazer os dados para dentro: de vez em quando, aos poucos ou o tempo todo.", f: [
    { r: "Lote (batch)", g: "lote" },
    { r: "Tempo real (streaming)", g: "streaming" },
    { r: "Híbrido", t: "Parte em tempo real (o que pede reação rápida) e parte em lote (o resto). É o mais comum na prática." },
    { r: "Carga incremental", g: "carga-incremental" },
    { r: "CDC", g: "cdc" },
    { r: "Mirroring", g: "mirroring" },
    { r: "Conectores", g: "conector" } ] },
  { r: "Pipelines e transformação", t: "O coração do trabalho: automatizar o caminho do dado e as regras aplicadas no meio dele.", f: [
    { r: "ETL e ELT", g: "etl", f: [
      { r: "Extrair", t: "Ler os dados da fonte sem atrapalhar quem está usando: de preferência só o que mudou." },
      { r: "Transformar", t: "Limpar, padronizar, tirar duplicatas, aplicar regras de negócio e juntar tabelas." },
      { r: "Carregar", t: "Gravar no destino de forma que dê para refazer sem duplicar (idempotente)." },
      { r: "ELT", g: "elt" } ] },
    { r: "Pipeline", g: "pipeline" },
    { r: "Orquestração", g: "orquestracao", f: [
      { r: "DAG", g: "dag" },
      { r: "Apache Airflow", g: "airflow" },
      { r: "Data Factory", g: "data-factory" },
      { r: "Prefect, Dagster, Luigi", t: "Outros orquestradores em Python. Resolvem o mesmo problema do Airflow com estilos diferentes." } ] },
    { r: "dbt", g: "dbt" },
    { r: "Apache Spark", g: "spark" },
    { r: "Databricks", g: "databricks" },
    { r: "Notebooks", g: "notebook" },
    { r: "Idempotência", g: "idempotencia" },
    { r: "Backfill", g: "backfill" } ] },
  { r: "Mensageria e eventos", t: "Como os sistemas conversam sem ficar esperando uns pelos outros.", f: [
    { r: "Por que usar", g: "mensageria" },
    { r: "Síncrono × assíncrono", g: "sincrono" },
    { r: "Filas × streams", t: "Na fila, cada mensagem é entregue a um consumidor e sai. No stream, os eventos ficam guardados em ordem e vários consumidores leem no seu ritmo." },
    { r: "Apache Kafka", g: "kafka" },
    { r: "Event Hubs e Eventstream", g: "eventstream" },
    { r: "RabbitMQ e Service Bus", t: "Filas de mensagens para integrar sistemas com garantia de entrega.", ms: "O Azure Service Bus é a opção gerenciada da Microsoft." } ] },
  { r: "Nuvem", t: "Onde a maior parte da engenharia de dados roda hoje.", f: [
    { r: "O que é nuvem", g: "nuvem" },
    { r: "Serverless", g: "serverless" },
    { r: "Microsoft Azure", g: "azure", f: [
      { r: "Data Lake Storage", g: "adls" },
      { r: "Azure SQL", t: "Banco relacional gerenciado: a Microsoft cuida de backup, atualização e disponibilidade." },
      { r: "Data Factory", g: "data-factory" },
      { r: "Synapse Analytics", g: "synapse" },
      { r: "Azure Databricks", g: "databricks" } ] },
    { r: "Microsoft Fabric", g: "microsoft-fabric", f: [
      { r: "OneLake", g: "onelake" },
      { r: "Lakehouse e Warehouse", t: "Os dois jeitos de guardar tabelas no Fabric: o Lakehouse (arquivos + tabelas Delta, com Spark) e o Warehouse (tabelas com T-SQL completo). Ambos gravam no OneLake." },
      { r: "Eventstream", g: "eventstream" },
      { r: "Power BI", g: "power-bi" } ] },
    { r: "AWS e Google Cloud", t: "As outras grandes nuvens têm peças equivalentes: S3 e Cloud Storage (lago), Redshift e BigQuery (armazém), Glue e Dataflow (integração)." } ] },
  { r: "Clusters e big data", t: "Quando uma máquina só não dá conta, muitas trabalham juntas.", f: [
    { r: "Computação em cluster", t: "Várias máquinas dividem um mesmo trabalho; se uma cai, outra assume a parte dela." },
    { r: "Hadoop, HDFS e MapReduce", g: "hadoop" },
    { r: "Spark no cluster", g: "spark" },
    { r: "Kubernetes", g: "kubernetes" },
    { r: "Agendamento de jobs", t: "Decidir quando e onde cada trabalho roda, com quanta memória e processador, sem um atrapalhar o outro." } ] },
  { r: "DevOps de dados", t: "Tratar pipelines como software: versionado, testado e publicado com segurança.", f: [
    { r: "Git e pull requests", g: "pull-request" },
    { r: "CI/CD", g: "ci-cd", f: [
      { r: "GitHub Actions", t: "Automação do GitHub: roda testes e publicações a cada mudança no repositório." },
      { r: "Azure DevOps", t: "Repositórios (Azure Repos), quadros e automação (Azure Pipelines) da Microsoft." },
      { r: "Pipelines de implantação do Fabric", t: "Levam itens do Fabric de Desenvolvimento para Teste e Produção, trocando conexões por regras de cada ambiente." } ] },
    { r: "Ambientes", g: "ambientes" },
    { r: "Infraestrutura como código", g: "iac" },
    { r: "Contêineres", g: "docker" },
    { r: "Testes", g: "testes" },
    { r: "Monitoramento", g: "observabilidade" },
    { r: "DataOps", g: "dataops" } ] },
  { r: "Entrega e análise", t: "A última milha: o dado chegando a quem decide.", f: [
    { r: "BI e painéis", g: "power-bi" },
    { r: "Modelo semântico", g: "modelo-semantico" },
    { r: "Direct Lake", g: "direct-lake" },
    { r: "Reverse ETL", g: "reverse-etl" },
    { r: "APIs de dados", t: "Expor dados tratados para aplicativos e parceiros consumirem de forma controlada.", ms: "No Fabric, a API para GraphQL publica tabelas como uma API." },
    { r: "Dados para IA", t: "Modelos de IA precisam de dados limpos, documentados e atualizados. A mesma prata e ouro do Lakehouse alimentam treinos e assistentes." } ] },
  { r: "Governança e segurança", t: "Confiança: saber de onde o dado vem, quem pode ver e se ele está certo.", f: [
    { r: "Autenticação e autorização", g: "autenticacao" },
    { r: "Permissões", g: "permissao", f: [
      { r: "Menor privilégio", g: "menor-privilegio" },
      { r: "Segurança por linha", g: "rls" } ] },
    { r: "Criptografia", g: "criptografia" },
    { r: "Mascaramento e tokenização", g: "mascaramento" },
    { r: "Qualidade de dados", g: "qualidade-dados" },
    { r: "Linhagem", g: "linhagem" },
    { r: "Catálogo e metadados", g: "catalogo" },
    { r: "Microsoft Purview", g: "purview" },
    { r: "LGPD e GDPR", g: "lgpd" },
    { r: "SLA", g: "sla" } ] }
] };
