// Data engineering mind map, following the roadmap.sh/data-engineer track.
// Each node: r (label), t (own text, optional), g (glossary id, optional),
// ms (how it shows up in the Microsoft world, optional) and f (children).
// Nodes with "g" show the glossary's definition, analogy and Microsoft scenario.

const mapaMental = { r: "Data engineering", t: "Building and maintaining the paths that take data from where it's born to whoever decides, with quality, security and on time. The numbers show a study order, inspired by roadmap.sh: start with 1 and move on.", f: [
  { r: "Fundamentals", t: "What the profession does and how data lives, from birth to the dashboard.", f: [
    { r: "What data engineering is", t: "Designing, building and operating the systems that collect, store, process and deliver data. In the city, it's whoever builds and maintains the lake, the conveyor belt, the shelves and the roads: if this plumbing fails, no dashboard works." },
    { r: "Data lifecycle", g: "ciclo-de-vida", f: [
      { r: "Generation", t: "Where data is born: systems, apps, sensors, spreadsheets. Engineering rarely controls the source, but needs to know it well." },
      { r: "Ingestion", g: "ingestao" },
      { r: "Storage", t: "Choosing where and how to store: lake, warehouse, Lakehouse, database. It weighs cost, volume, read speed and who will use it." },
      { r: "Transformation", g: "etl" },
      { r: "Serving", t: "Getting the data ready for whoever uses it: dashboards, APIs, AI models or other systems." } ] },
    { r: "Engineering vs. data science", t: "Engineering builds the roads and makes sure data arrives clean and on time; data science uses that data to forecast and discover patterns. Each depends on the other." },
    { r: "Day-to-day skills", t: "SQL, Python, modeling, cloud, automation and, just as important, talking to business areas to understand what each number means." },
    { r: "Choosing technologies", t: "Start with the problem: volume, speed, who uses it, budget and what the team already knows. A good tool is one the team can keep running." } ] },
  { r: "Programming", t: "Every data engineer's working tools.", f: [
    { r: "SQL", g: "sql" },
    { r: "Python (recommended)", g: "python" },
    { r: "Scala, Java and Go", t: "They show up in high-performance systems and in the Spark and Kafka ecosystem. Not required to get started." },
    { r: "Git and GitHub", g: "git" },
    { r: "Linux and the terminal", t: "Most servers and containers run Linux. Navigating folders, reading logs and running scripts in the terminal are basics." },
    { r: "Networking", t: "Basics of IP, ports, DNS, HTTPS and firewalls help you understand why the connection to a source fails." },
    { r: "Data structures", t: "Lists, dictionaries, queues, sorting and the cost of each operation: they help you write code that handles millions of rows." },
    { r: "Distributed systems", t: "Several computers working as one. They bring scale, but also partial failures, delays and copies that need coordinating." } ] },
  { r: "Data sources", t: "Where data comes from. Each source has its own pace, format and problems.", f: [
    { r: "Operational databases", g: "banco-operacional" },
    { r: "APIs", g: "api" },
    { r: "Logs", t: "Automatic records of what happened in a system: accesses, errors, clicks. They're large and great for understanding behavior." },
    { r: "Mobile apps", t: "App usage events (screens, taps, purchases), often sent in batches when the phone gets internet again." },
    { r: "IoT (sensors)", t: "Sensors sending readings all the time: temperature, position, consumption. They call for real-time ingestion.", ms: "Azure IoT Hub, Event Hubs and Fabric Eventstream." },
    { r: "Files and spreadsheets", t: "CSV, XLSX and JSON sent by partners or exported from systems. Still very common, and full of format surprises." } ] },
  { r: "Databases", t: "Where applications store and query data. Understanding each type helps you extract without getting in the way.", f: [
    { r: "Relational", g: "banco-relacional", f: [
      { r: "SQL Server and Azure SQL", t: "Microsoft's relational database, on your own server (SQL Server) or as a cloud service (Azure SQL Database).", ms: "Fabric Mirroring replicates Azure SQL into OneLake." },
      { r: "PostgreSQL and MySQL", t: "Very popular open-source relational databases. Azure has managed versions of both." },
      { r: "Indexes", g: "indexacao" },
      { r: "Transactions (ACID)", g: "acid" } ] },
    { r: "NoSQL", g: "nosql", f: [
      { r: "Document", t: "Stores each record as a flexible JSON document.", ms: "Azure Cosmos DB and MongoDB." },
      { r: "Key-value", t: "Very fast lookup by a key, like a cabinet with labels. Used for caching and sessions.", ms: "Azure Cache for Redis." },
      { r: "Wide column", t: "Many columns, massive writes and data spread across many machines. E.g.: Cassandra, HBase." },
      { r: "Graph", t: "Stores people, things and the links between them. Great for social networks and fraud detection. E.g.: Neo4j." } ] },
    { r: "Normalization", g: "normalizacao" },
    { r: "OLTP vs. OLAP", g: "oltp-olap" },
    { r: "CAP theorem", g: "cap" },
    { r: "Vertical vs. horizontal scaling", g: "escala" } ] },
  { r: "Data modeling", t: "Designing tables so questions are easy to answer and hard to get wrong.", f: [
    { r: "Dimensional modeling", g: "modelagem-dimensional" },
    { r: "Fact and dimension", g: "fato-dimensao" },
    { r: "Star vs. snowflake", g: "esquema-estrela" },
    { r: "SCD", g: "scd" },
    { r: "Granularity", g: "granularidade" },
    { r: "Semantic model", g: "modelo-semantico" } ] },
  { r: "Architectures", t: "The city's places: ways of organizing where data lives and how it flows.", f: [
    { r: "Data Lake", g: "data-lake" },
    { r: "Data Warehouse", g: "data-warehouse" },
    { r: "Lakehouse", g: "lakehouse", f: [
      { r: "Bronze, silver and gold", g: "camadas" },
      { r: "Delta and Iceberg", g: "delta-iceberg" } ] },
    { r: "Data Mart", g: "data-mart" },
    { r: "Data Mesh", g: "data-mesh" },
    { r: "Data Fabric", g: "data-fabric" },
    { r: "Data Hub", g: "data-hub" },
    { r: "File formats", t: "How data is saved changes speed, cost and who can read it.", f: [
      { r: "CSV and JSON", g: "csv" },
      { r: "Parquet (columnar)", g: "colunar" },
      { r: "Avro", g: "avro" },
      { r: "Partitions", g: "particao" } ] } ] },
  { r: "Ingestion", t: "Bringing data in: every so often, little by little or all the time.", f: [
    { r: "Batch", g: "lote" },
    { r: "Real time (streaming)", g: "streaming" },
    { r: "Hybrid", t: "Part in real time (what needs a quick reaction) and part in batches (the rest). It's the most common in practice." },
    { r: "Incremental load", g: "carga-incremental" },
    { r: "CDC", g: "cdc" },
    { r: "Mirroring", g: "mirroring" },
    { r: "Connectors", g: "conector" } ] },
  { r: "Pipelines and transformation", t: "The heart of the work: automating the data's path and the rules applied along the way.", f: [
    { r: "ETL and ELT", g: "etl", f: [
      { r: "Extract", t: "Read data from the source without getting in the way of its users: ideally only what changed." },
      { r: "Transform", t: "Clean, standardize, remove duplicates, apply business rules and join tables." },
      { r: "Load", t: "Write to the destination in a way you can redo without duplicating (idempotent)." },
      { r: "ELT", g: "elt" } ] },
    { r: "Pipeline", g: "pipeline" },
    { r: "Orchestration", g: "orquestracao", f: [
      { r: "DAG", g: "dag" },
      { r: "Apache Airflow", g: "airflow" },
      { r: "Data Factory", g: "data-factory" },
      { r: "Prefect, Dagster, Luigi", t: "Other Python orchestrators. They solve the same problem as Airflow in different styles." } ] },
    { r: "dbt", g: "dbt" },
    { r: "Apache Spark", g: "spark" },
    { r: "Databricks", g: "databricks" },
    { r: "Notebooks", g: "notebook" },
    { r: "Idempotency", g: "idempotencia" },
    { r: "Backfill", g: "backfill" } ] },
  { r: "Messaging and events", t: "How systems talk without waiting on each other.", f: [
    { r: "Why use it", g: "mensageria" },
    { r: "Synchronous vs. asynchronous", g: "sincrono" },
    { r: "Queues vs. streams", t: "In a queue, each message is delivered to one consumer and leaves. In a stream, events stay stored in order and several consumers read at their own pace." },
    { r: "Apache Kafka", g: "kafka" },
    { r: "Event Hubs and Eventstream", g: "eventstream" },
    { r: "RabbitMQ and Service Bus", t: "Message queues to integrate systems with guaranteed delivery.", ms: "Azure Service Bus is Microsoft's managed option." } ] },
  { r: "Cloud", t: "Where most data engineering runs today.", f: [
    { r: "What the cloud is", g: "nuvem" },
    { r: "Serverless", g: "serverless" },
    { r: "Microsoft Azure", g: "azure", f: [
      { r: "Data Lake Storage", g: "adls" },
      { r: "Azure SQL", t: "A managed relational database: Microsoft takes care of backups, updates and availability." },
      { r: "Data Factory", g: "data-factory" },
      { r: "Synapse Analytics", g: "synapse" },
      { r: "Azure Databricks", g: "databricks" } ] },
    { r: "Microsoft Fabric", g: "microsoft-fabric", f: [
      { r: "OneLake", g: "onelake" },
      { r: "Lakehouse and Warehouse", t: "The two ways to store tables in Fabric: the Lakehouse (files + Delta tables, with Spark) and the Warehouse (tables with full T-SQL). Both write to OneLake." },
      { r: "Eventstream", g: "eventstream" },
      { r: "Power BI", g: "power-bi" } ] },
    { r: "AWS and Google Cloud", t: "The other big clouds have equivalent pieces: S3 and Cloud Storage (lake), Redshift and BigQuery (warehouse), Glue and Dataflow (integration)." } ] },
  { r: "Clusters and big data", t: "When one machine can't cope, many work together.", f: [
    { r: "Cluster computing", t: "Several machines split the same job; if one goes down, another takes over its part." },
    { r: "Hadoop, HDFS and MapReduce", g: "hadoop" },
    { r: "Spark on a cluster", g: "spark" },
    { r: "Kubernetes", g: "kubernetes" },
    { r: "Job scheduling", t: "Deciding when and where each job runs, with how much memory and processing power, without one getting in the way of another." } ] },
  { r: "Data DevOps", t: "Treating pipelines as software: versioned, tested and published safely.", f: [
    { r: "Git and pull requests", g: "pull-request" },
    { r: "CI/CD", g: "ci-cd", f: [
      { r: "GitHub Actions", t: "GitHub's automation: runs tests and deployments on every change to the repository." },
      { r: "Azure DevOps", t: "Microsoft's repositories (Azure Repos), boards and automation (Azure Pipelines)." },
      { r: "Fabric deployment pipelines", t: "They take Fabric items from Development to Test and Production, swapping connections through each environment's rules." } ] },
    { r: "Environments", g: "ambientes" },
    { r: "Infrastructure as code", g: "iac" },
    { r: "Containers", g: "docker" },
    { r: "Tests", g: "testes" },
    { r: "Monitoring", g: "observabilidade" },
    { r: "DataOps", g: "dataops" } ] },
  { r: "Serving and analytics", t: "The last mile: data reaching whoever decides.", f: [
    { r: "BI and dashboards", g: "power-bi" },
    { r: "Semantic model", g: "modelo-semantico" },
    { r: "Direct Lake", g: "direct-lake" },
    { r: "Reverse ETL", g: "reverse-etl" },
    { r: "Data APIs", t: "Exposing processed data for apps and partners to consume in a controlled way.", ms: "In Fabric, the API for GraphQL publishes tables as an API." },
    { r: "Data for AI", t: "AI models need clean, documented and up-to-date data. The same Lakehouse silver and gold layers feed training and assistants." } ] },
  { r: "Governance and security", t: "Trust: knowing where data comes from, who can see it and whether it's right.", f: [
    { r: "Authentication and authorization", g: "autenticacao" },
    { r: "Permissions", g: "permissao", f: [
      { r: "Least privilege", g: "menor-privilegio" },
      { r: "Row-level security", g: "rls" } ] },
    { r: "Encryption", g: "criptografia" },
    { r: "Masking and tokenization", g: "mascaramento" },
    { r: "Data quality", g: "qualidade-dados" },
    { r: "Lineage", g: "linhagem" },
    { r: "Catalog and metadata", g: "catalogo" },
    { r: "Microsoft Purview", g: "purview" },
    { r: "LGPD and GDPR", g: "lgpd" },
    { r: "SLA", g: "sla" } ] }
] };
