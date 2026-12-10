// Mapa mental de la ingeniería de datos, siguiendo la ruta de roadmap.sh/data-engineer.
// Cada nodo: r (etiqueta), t (texto propio, opcional), g (id del glosario, opcional),
// ms (cómo aparece en el mundo Microsoft, opcional) y f (hijos).
// Los nodos con "g" muestran la definición, la analogía y el escenario Microsoft del glosario.

const mapaMental = { r: "Ingeniería de datos", t: "Construir y mantener los caminos que llevan los datos desde donde nacen hasta quien decide, con calidad, seguridad y a la hora correcta. Los números muestran un orden de estudio, inspirado en roadmap.sh: empieza por el 1 y avanza.", f: [
  { r: "Fundamentos", t: "Qué hace la profesión y cómo viven los datos, desde que nacen hasta el panel.", f: [
    { r: "Qué es la ingeniería de datos", t: "Diseñar, construir y operar los sistemas que recogen, guardan, tratan y entregan datos. En la ciudad, es quien construye y mantiene el lago, la cinta, las estanterías y las carreteras: si esa tubería falla, ningún panel funciona." },
    { r: "Ciclo de vida de los datos", g: "ciclo-de-vida", f: [
      { r: "Generación", t: "Donde nace el dato: sistemas, aplicaciones, sensores, planillas. La ingeniería rara vez controla la fuente, pero necesita conocerla bien." },
      { r: "Ingesta", g: "ingestao" },
      { r: "Almacenamiento", t: "Elegir dónde y cómo guardar: lago, almacén, Lakehouse, base de datos. Pesan el costo, el volumen, la velocidad de lectura y quién lo va a usar." },
      { r: "Transformación", g: "etl" },
      { r: "Entrega (serving)", t: "Dejar el dato listo para quien lo usa: paneles, APIs, modelos de IA u otros sistemas." } ] },
    { r: "Ingeniería frente a ciencia de datos", t: "La ingeniería construye las carreteras y garantiza que el dato llegue limpio y a tiempo; la ciencia de datos usa ese dato para pronosticar y descubrir patrones. Una depende de la otra." },
    { r: "Habilidades del día a día", t: "SQL, Python, modelado, nube, automatización y, igual de importante, conversar con las áreas de negocio para entender qué significa cada número." },
    { r: "Elegir tecnologías", t: "Empieza por el problema: volumen, velocidad, quién lo usa, presupuesto y lo que el equipo ya sabe. Una buena herramienta es la que el equipo logra mantener funcionando." } ] },
  { r: "Programación", t: "Las herramientas de trabajo de toda persona ingeniera de datos.", f: [
    { r: "SQL", g: "sql" },
    { r: "Python (recomendado)", g: "python" },
    { r: "Scala, Java y Go", t: "Aparecen en sistemas de alto rendimiento y en el ecosistema de Spark y Kafka. No son obligatorios para empezar." },
    { r: "Git y GitHub", g: "git" },
    { r: "Linux y terminal", t: "La mayoría de los servidores y contenedores usa Linux. Navegar por carpetas, leer logs y ejecutar scripts en la terminal es lo básico." },
    { r: "Redes", t: "Nociones de IP, puertos, DNS, HTTPS y firewall ayudan a entender por qué falla la conexión con una fuente." },
    { r: "Estructuras de datos", t: "Listas, diccionarios, colas, ordenación y costo de cada operación: ayudan a escribir código que aguante millones de filas." },
    { r: "Sistemas distribuidos", t: "Varias computadoras trabajando como una sola. Traen escala, pero también fallas parciales, retrasos y copias que hay que coordinar." } ] },
  { r: "Fuentes de datos", t: "De dónde llegan los datos. Cada fuente tiene su ritmo, su formato y sus problemas.", f: [
    { r: "Bases operativas", g: "banco-operacional" },
    { r: "APIs", g: "api" },
    { r: "Logs", t: "Registros automáticos de lo que ocurrió en un sistema: accesos, errores, clics. Son voluminosos y excelentes para entender comportamientos." },
    { r: "Apps móviles", t: "Eventos de uso de la aplicación (pantallas, toques, compras), muchas veces enviados en lotes cuando el celular vuelve a tener internet." },
    { r: "IoT (sensores)", t: "Sensores enviando lecturas todo el tiempo: temperatura, posición, consumo. Piden ingesta en tiempo real.", ms: "Azure IoT Hub, Event Hubs y el Eventstream de Fabric." },
    { r: "Archivos y planillas", t: "CSV, XLSX y JSON enviados por socios o exportados de sistemas. Todavía muy comunes, y llenos de sorpresas de formato." } ] },
  { r: "Bases de datos", t: "Donde las aplicaciones guardan y consultan datos. Entender cada tipo ayuda a extraer sin estorbar.", f: [
    { r: "Relacionales", g: "banco-relacional", f: [
      { r: "SQL Server y Azure SQL", t: "La base de datos relacional de Microsoft, en servidor propio (SQL Server) o como servicio en la nube (Azure SQL Database).", ms: "El Mirroring de Fabric replica Azure SQL en OneLake." },
      { r: "PostgreSQL y MySQL", t: "Bases relacionales abiertas y muy populares. En Azure existen versiones administradas de las dos." },
      { r: "Índices", g: "indexacao" },
      { r: "Transacciones (ACID)", g: "acid" } ] },
    { r: "NoSQL", g: "nosql", f: [
      { r: "Documento", t: "Guarda cada registro como un documento JSON flexible.", ms: "Azure Cosmos DB y MongoDB." },
      { r: "Clave-valor", t: "Búsqueda muy rápida por una clave, como un armario con etiquetas. Se usa para caché y sesiones.", ms: "Azure Cache for Redis." },
      { r: "Columnar ancho", t: "Muchas columnas, escritura masiva y datos repartidos entre varias máquinas. Ej.: Cassandra, HBase." },
      { r: "Grafo", t: "Guarda personas, cosas y las relaciones entre ellas. Excelente para redes sociales y detección de fraude. Ej.: Neo4j." } ] },
    { r: "Normalización", g: "normalizacao" },
    { r: "OLTP frente a OLAP", g: "oltp-olap" },
    { r: "Teorema CAP", g: "cap" },
    { r: "Escalado vertical frente a horizontal", g: "escala" } ] },
  { r: "Modelado de datos", t: "Diseñar las tablas para que las preguntas sean fáciles de responder y difíciles de equivocar.", f: [
    { r: "Modelado dimensional", g: "modelagem-dimensional" },
    { r: "Hecho y dimensión", g: "fato-dimensao" },
    { r: "Estrella frente a copo de nieve", g: "esquema-estrela" },
    { r: "SCD", g: "scd" },
    { r: "Granularidad", g: "granularidade" },
    { r: "Modelo semántico", g: "modelo-semantico" } ] },
  { r: "Arquitecturas", t: "Los lugares de la ciudad: formas de organizar dónde están los datos y cómo circulan.", f: [
    { r: "Data Lake", g: "data-lake" },
    { r: "Data Warehouse", g: "data-warehouse" },
    { r: "Lakehouse", g: "lakehouse", f: [
      { r: "Bronce, plata y oro", g: "camadas" },
      { r: "Delta e Iceberg", g: "delta-iceberg" } ] },
    { r: "Data Mart", g: "data-mart" },
    { r: "Data Mesh", g: "data-mesh" },
    { r: "Data Fabric", g: "data-fabric" },
    { r: "Data Hub", g: "data-hub" },
    { r: "Formatos de archivo", t: "Cómo se graba el dato cambia la velocidad, el costo y quién puede leerlo.", f: [
      { r: "CSV y JSON", g: "csv" },
      { r: "Parquet (columnar)", g: "colunar" },
      { r: "Avro", g: "avro" },
      { r: "Particiones", g: "particao" } ] } ] },
  { r: "Ingesta", t: "Traer los datos hacia dentro: de vez en cuando, de a poco o todo el tiempo.", f: [
    { r: "Lote (batch)", g: "lote" },
    { r: "Tiempo real (streaming)", g: "streaming" },
    { r: "Híbrido", t: "Una parte en tiempo real (lo que pide reacción rápida) y otra en lote (el resto). Es lo más común en la práctica." },
    { r: "Carga incremental", g: "carga-incremental" },
    { r: "CDC", g: "cdc" },
    { r: "Mirroring", g: "mirroring" },
    { r: "Conectores", g: "conector" } ] },
  { r: "Pipelines y transformación", t: "El corazón del trabajo: automatizar el camino del dato y las reglas que se aplican en el medio.", f: [
    { r: "ETL y ELT", g: "etl", f: [
      { r: "Extraer", t: "Leer los datos de la fuente sin estorbar a quien la está usando: de preferencia solo lo que cambió." },
      { r: "Transformar", t: "Limpiar, estandarizar, quitar duplicados, aplicar reglas de negocio y unir tablas." },
      { r: "Cargar", t: "Grabar en el destino de forma que se pueda rehacer sin duplicar (idempotente)." },
      { r: "ELT", g: "elt" } ] },
    { r: "Pipeline", g: "pipeline" },
    { r: "Orquestación", g: "orquestracao", f: [
      { r: "DAG", g: "dag" },
      { r: "Apache Airflow", g: "airflow" },
      { r: "Data Factory", g: "data-factory" },
      { r: "Prefect, Dagster, Luigi", t: "Otros orquestadores en Python. Resuelven el mismo problema que Airflow con estilos distintos." } ] },
    { r: "dbt", g: "dbt" },
    { r: "Apache Spark", g: "spark" },
    { r: "Databricks", g: "databricks" },
    { r: "Notebooks", g: "notebook" },
    { r: "Idempotencia", g: "idempotencia" },
    { r: "Backfill", g: "backfill" } ] },
  { r: "Mensajería y eventos", t: "Cómo conversan los sistemas sin quedarse esperando unos a otros.", f: [
    { r: "Por qué usarla", g: "mensageria" },
    { r: "Síncrono frente a asíncrono", g: "sincrono" },
    { r: "Colas frente a streams", t: "En la cola, cada mensaje se entrega a un consumidor y sale. En el stream, los eventos quedan guardados en orden y varios consumidores leen a su ritmo." },
    { r: "Apache Kafka", g: "kafka" },
    { r: "Event Hubs y Eventstream", g: "eventstream" },
    { r: "RabbitMQ y Service Bus", t: "Colas de mensajes para integrar sistemas con garantía de entrega.", ms: "Azure Service Bus es la opción administrada de Microsoft." } ] },
  { r: "Nube", t: "Donde se ejecuta hoy la mayor parte de la ingeniería de datos.", f: [
    { r: "Qué es la nube", g: "nuvem" },
    { r: "Serverless", g: "serverless" },
    { r: "Microsoft Azure", g: "azure", f: [
      { r: "Data Lake Storage", g: "adls" },
      { r: "Azure SQL", t: "Base de datos relacional administrada: Microsoft se encarga de las copias de seguridad, las actualizaciones y la disponibilidad." },
      { r: "Data Factory", g: "data-factory" },
      { r: "Synapse Analytics", g: "synapse" },
      { r: "Azure Databricks", g: "databricks" } ] },
    { r: "Microsoft Fabric", g: "microsoft-fabric", f: [
      { r: "OneLake", g: "onelake" },
      { r: "Lakehouse y Warehouse", t: "Las dos formas de guardar tablas en Fabric: el Lakehouse (archivos + tablas Delta, con Spark) y el Warehouse (tablas con T-SQL completo). Ambos graban en OneLake." },
      { r: "Eventstream", g: "eventstream" },
      { r: "Power BI", g: "power-bi" } ] },
    { r: "AWS y Google Cloud", t: "Las otras grandes nubes tienen piezas equivalentes: S3 y Cloud Storage (lago), Redshift y BigQuery (almacén), Glue y Dataflow (integración)." } ] },
  { r: "Clústeres y big data", t: "Cuando una sola máquina no da abasto, muchas trabajan juntas.", f: [
    { r: "Computación en clúster", t: "Varias máquinas se reparten un mismo trabajo; si una se cae, otra asume su parte." },
    { r: "Hadoop, HDFS y MapReduce", g: "hadoop" },
    { r: "Spark en el clúster", g: "spark" },
    { r: "Kubernetes", g: "kubernetes" },
    { r: "Programación de jobs", t: "Decidir cuándo y dónde se ejecuta cada trabajo, con cuánta memoria y procesador, sin que uno estorbe al otro." } ] },
  { r: "DevOps de datos", t: "Tratar los pipelines como software: versionados, probados y publicados con seguridad.", f: [
    { r: "Git y pull requests", g: "pull-request" },
    { r: "CI/CD", g: "ci-cd", f: [
      { r: "GitHub Actions", t: "La automatización de GitHub: ejecuta pruebas y publicaciones con cada cambio en el repositorio." },
      { r: "Azure DevOps", t: "Repositorios (Azure Repos), tableros y automatización (Azure Pipelines) de Microsoft." },
      { r: "Pipelines de implementación de Fabric", t: "Llevan elementos de Fabric de Desarrollo a Prueba y Producción, cambiando las conexiones con reglas de cada entorno." } ] },
    { r: "Entornos", g: "ambientes" },
    { r: "Infraestructura como código", g: "iac" },
    { r: "Contenedores", g: "docker" },
    { r: "Pruebas", g: "testes" },
    { r: "Monitoreo", g: "observabilidade" },
    { r: "DataOps", g: "dataops" } ] },
  { r: "Entrega y análisis", t: "La última milla: el dato llegando a quien decide.", f: [
    { r: "BI y paneles", g: "power-bi" },
    { r: "Modelo semántico", g: "modelo-semantico" },
    { r: "Direct Lake", g: "direct-lake" },
    { r: "Reverse ETL", g: "reverse-etl" },
    { r: "APIs de datos", t: "Exponer datos tratados para que aplicaciones y socios los consuman de forma controlada.", ms: "En Fabric, la API para GraphQL publica tablas como una API." },
    { r: "Datos para IA", t: "Los modelos de IA necesitan datos limpios, documentados y actualizados. La misma plata y el mismo oro del Lakehouse alimentan entrenamientos y asistentes." } ] },
  { r: "Gobernanza y seguridad", t: "Confianza: saber de dónde viene el dato, quién puede verlo y si está bien.", f: [
    { r: "Autenticación y autorización", g: "autenticacao" },
    { r: "Permisos", g: "permissao", f: [
      { r: "Mínimo privilegio", g: "menor-privilegio" },
      { r: "Seguridad por fila", g: "rls" } ] },
    { r: "Cifrado", g: "criptografia" },
    { r: "Enmascaramiento y tokenización", g: "mascaramento" },
    { r: "Calidad de datos", g: "qualidade-dados" },
    { r: "Linaje", g: "linhagem" },
    { r: "Catálogo y metadatos", g: "catalogo" },
    { r: "Microsoft Purview", g: "purview" },
    { r: "LGPD y RGPD", g: "lgpd" },
    { r: "SLA", g: "sla" } ] }
] };
