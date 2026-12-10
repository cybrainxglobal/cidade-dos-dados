// Paradas del paseo y escenarios reales (español). Misma estructura e ids que dados/pt/conteudo.js.
const paradas = [
  {
    id: "chuva", icon: "rain", color: "blue", titulo: "Llueven datos todos los días", lugar: "La lluvia de datos",
    guia: "¿Recuerdas el misterio? El panel de Doña Lu contó 12 pedidos y Finanzas, solo 9. Todo empieza aquí: cada clic, pago o mensaje de la feria se convierte en una gota de dato. Nuestro primer sospechoso es el pedido #205. Atrapa en el aire solo las gotas que hablan de él.",
    explicacao: "Un mismo pedido deja rastros en lugares distintos: el sitio web registra el clic, el banco registra el pago y WhatsApp guarda el mensaje del cliente. Cada rastro cuenta un pedazo de la historia. Juntos, muestran lo que pasó de verdad.",
    macete: "Todo lo que pasa deja una gota. Un solo pedido moja varios lugares: el sitio web, el banco y WhatsApp.", pergunta: "¿Dónde dejó rastro este hecho?",
    fundo: "Volumen es la cantidad de datos. Variedad es la mezcla de formatos, como texto, fotos y tablas. Velocidad es el ritmo al que llegan los datos. Un solo pedido puede aparecer en varios sistemas y cada rastro cuenta una parte de la historia."
  },
  {
    id: "lago", icon: "lake", color: "blue", termo: "Data Lake", titulo: "El lago", lugar: "Lago",
    guia: "Toda esta lluvia escurre hacia el lago. Aquí los archivos quedan tal como llegaron, incluidos los que envió la caja de Doña Lu. El problema es que están mezclados con muchas otras cosas. ¿Me ayudas a encontrar los archivos de la caja de este domingo?",
    explicacao: "El Data Lake guarda datos de todo tipo (planillas, fotos, audios, archivos de sistemas) sin cambiar nada. Eso es genial para investigar después. Pero, sin etiquetas como fuente y fecha (los metadatos), encontrar el archivo correcto se vuelve una búsqueda del tesoro.",
    macete: "El LAGO es un archivo de pruebas: todo entra tal como llegó, con etiqueta de origen y fecha. Nadie corrige el original.", pergunta: "¿Voy a necesitar el original para comprobar después?",
    fundo: "Guardar el original ayuda a investigar diferencias y rehacer análisis cuando cambia la regla. Un lago puede tener áreas organizadas, un catálogo que describe los archivos y permisos. Sin esos cuidados, encontrar e interpretar los datos se vuelve difícil.",
    x: 19, y: 36, ferramentas: [
      ["Microsoft", "OneLake", "Es el lago único de Microsoft Fabric: un solo lugar para guardar archivos y tablas de la empresa, organizados por equipo.", "Guardar fotos y archivos originales de la feria para consultarlos después.", "Organiza los archivos por fuente y fecha. Controla quién tiene acceso.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview/"],
      ["Google Cloud", "Cloud Storage", "Guarda archivos de cualquier tipo en grandes “carpetas” en la nube, llamadas buckets.", "Guardar las planillas y las fotos de la feria en áreas identificadas por origen.", "El almacenamiento conserva los archivos. La regla para saber qué pedidos están confirmados llega en la etapa de tratamiento.", "https://docs.cloud.google.com/storage/docs/introduction"],
      ["AWS", "Amazon S3", "Guarda archivos de cualquier tipo en buckets (grandes carpetas en la nube). Es la base de muchos lagos de datos.", "Recibir archivos de pagos, registros de clics y fotos en sus formatos originales.", "Combina el almacenamiento con reglas de acceso, nombres descriptivos y un catálogo cuando necesites encontrar los datos.", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"]
    ]
  },
  {
    id: "mercado", icon: "warehouse", color: "peach", termo: "Data Warehouse", titulo: "El supermercado", lugar: "Supermercado",
    guia: "Las fichas de la caja llegaron al supermercado. Aquí nada va a la estantería sin revisión. Van a pasar una por una por la cinta y tú decides qué entra en la cuenta. ¡Recuerda las pistas del #205 y del reenvío!",
    explicacao: "En el Data Warehouse, los datos se tratan antes de ir a la estantería: quitamos copias repetidas, aplicamos reglas (como “reembolsado no es venta”) y organizamos todo en tablas listas para informes. Este camino se llama ETL: extraer, transformar y cargar.",
    macete: "El WAREHOUSE es una estantería revisada: solo sube lo que pasó por la cinta, sin copias y con la regla aplicada.", pergunta: "¿Este número ya se revisó con una regla que vale para todos?",
    fundo: "La preparación puede hacerse antes de cargar los datos (ETL) o después de que entran en la plataforma (ELT). En ambos casos, la ciudad necesita definir qué significa “confirmado”, verificar los datos y registrar cómo llegó al total.",
    x: 50, y: 24, ferramentas: [
      ["Microsoft", "Fabric Warehouse", "Organiza los datos en tablas para consultas e informes. Data Factory en Fabric puede mover y preparar los datos.", "Reunir pedidos y pagos en tablas para calcular las ventas por día.", "Define una regla común de confirmación y recuerda que Data Factory es la cinta de tratamiento.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "BigQuery", "Es un almacén de datos en la nube: responde preguntas sobre tablas enormes sin que el equipo tenga que ocuparse de servidores.", "Cruzar pagos y pedidos y calcular el total diario con una pregunta en SQL, un lenguaje para consultar tablas.", "Documenta la diferencia entre pedido realizado, pagado y confirmado.", "https://docs.cloud.google.com/bigquery/docs/introduction"],
      ["AWS", "Amazon Redshift", "Es el almacén de datos de AWS: guarda tablas organizadas y responde preguntas hechas en SQL, el lenguaje de las consultas.", "Agrupar las ventas por semana, producto y tienda a partir de tablas organizadas.", "Mantén identificadores y fechas coherentes para poder unir tablas con confianza.", "https://docs.aws.amazon.com/redshift/latest/dg/welcome.html"]
    ]
  },
  {
    id: "predio", icon: "building", color: "mint", termo: "Lakehouse", titulo: "El mismo edificio", lugar: "Mismo edificio",
    guia: "En este edificio, el lago y el supermercado viven juntos. En el sótano están los originales, en la planta baja los datos limpios y en el último piso los números listos. Cada persona de la feria necesita un piso distinto: llévala en el ascensor.",
    explicacao: "El Lakehouse une la flexibilidad del lago con la organización del almacén en una sola base. Muchos equipos dividen el edificio en tres capas: bronce (original), plata (limpio) y oro (listo para decidir). Como el original queda en el sótano, se puede recalcular todo cuando cambia una regla.",
    macete: "LAKE + HOUSE: el lago en el sótano y el supermercado arriba, en el mismo edificio. El bronce guarda, la plata limpia, el oro responde.", pergunta: "¿Necesito el original y el número listo en el mismo lugar?",
    fundo: "El edificio representa una sola base técnica, usada por todos. Los archivos originales conviven con tablas en formatos como Delta o Iceberg, que funcionan como un índice: dicen qué archivos forman cada tabla, para que varias herramientas puedan leer y actualizar los datos. La preparación y los permisos siguen existiendo.",
    x: 81, y: 17, ferramentas: [
      ["Microsoft", "Fabric Lakehouse", "Guarda archivos y tablas lado a lado en OneLake (las tablas usan el formato Delta), con herramientas para tratar y consultar los datos.", "Conservar las fichas originales y ofrecer una tabla con los pedidos confirmados en el mismo entorno.", "El equipo aún tiene que configurar el tratamiento y decidir quién puede abrir cada capa.", "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview"],
      ["Google Cloud", "Lakehouse + BigQuery", "El Lakehouse de Google guarda las tablas en un formato abierto, Apache Iceberg, que muchas herramientas saben leer, incluido BigQuery.", "Mantener archivos y tablas abiertas en una base integrada, con BigQuery consultando los pedidos preparados.", "Iceberg funciona como un índice: dice qué archivos forman la tabla, para que las herramientas lo lean todo como una sola tabla.", "https://docs.cloud.google.com/lakehouse/docs/introduction"],
      ["AWS", "Lakehouse de Amazon SageMaker", "Une el lago (Amazon S3) y el almacén (Amazon Redshift) en una sola base. Herramientas de consulta, como Athena, leen las tablas directamente ahí.", "Conservar los archivos de la feria en S3 y consultar los pedidos organizados en tablas Iceberg.", "El catálogo y los permisos ayudan a conectar la herramienta de consulta con los datos correctos.", "https://docs.aws.amazon.com/sagemaker-lakehouse-architecture/latest/userguide/lakehouse-s3-tables-integration.html"]
    ]
  },
  {
    id: "lojas", icon: "shop", color: "gold", termo: "Data Marts", titulo: "Las tiendas especializadas", lugar: "Tiendas especializadas",
    guia: "La estantería quedó perfecta, con 9 pedidos. Pero cada área de la feria quiere ver solo su parte. Para eso existen las tiendas especializadas. Hay fila en el mostrador: manda a cada persona a la vitrina que responde a su pregunta.",
    explicacao: "Un Data Mart es una vitrina con el pedazo de datos que necesita un público: Marketing ve campañas, Ventas ve productos y Finanzas ve pagos. Una buena vitrina muestra solo los campos útiles y deja fuera lo sensible, como el teléfono o el número de tarjeta.",
    macete: "El MART es la vitrina de un área: muestra solo lo que ese público usa y deja el dato sensible en el depósito.", pergunta: "¿Para quién es este recorte?",
    fundo: "Un mart puede ser un conjunto de tablas o de vistas, que son consultas guardadas presentadas como tablas. Su recorte puede venir de un Warehouse o de un Lakehouse. Compartir las definiciones de los números ayuda a mantener las vitrinas coherentes.",
    x: 38, y: 65, ferramentas: [
      ["Microsoft", "Vistas en Fabric Warehouse", "Una vista es una consulta guardada que aparece como si fuera una tabla: muestra a un público solo las filas y columnas que necesita. Un informe de Power BI puede mostrar ese recorte.", "Dar a Marketing una vista con campañas y pedidos por canal, con los campos útiles para el equipo.", "El recorte organizado es el mart. El gráfico es solo una forma de visualizar sus datos.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "Vistas autorizadas en BigQuery", "Muestran a un público el resultado de una consulta sin abrirle la tabla original.", "Mostrar a Finanzas los totales por medio de pago y limitar la exposición de otros detalles.", "Define los permisos de la vista y elige los campos que el público realmente necesita.", "https://docs.cloud.google.com/bigquery/docs/authorized-views"],
      ["AWS", "Vistas en Amazon Redshift", "Una vista presenta el resultado de una consulta guardada. Puede ofrecer un conjunto específico de filas y columnas.", "Dar al equipo de Ventas una vitrina con los pedidos confirmados por producto.", "Revisa los permisos de la vista y las definiciones de los números que muestra.", "https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html"]
    ]
  },
  {
    id: "bairros", icon: "people", color: "violet", termo: "Data Mesh", titulo: "Los barrios", lugar: "Barrios",
    guia: "Todavía falta algo: ¿quién garantiza que el reembolso del #205 llegue a todos? Antes, todo problema de datos iba a la fila del ayuntamiento y tardaba semanas. Ahora cada barrio cuida sus propios datos. Envía cada solicitud al barrio que cuida ese dato.",
    explicacao: "En el Data Mesh, cada área de negocio cuida los datos que mejor conoce y los entrega como un producto: con dueño, descripción, actualización acordada y una forma fácil de pedir acceso. La ciudad mantiene reglas comunes, como usar el mismo id_pedido en todos los barrios.",
    macete: "MESH significa malla: una red de barrios. Quien conoce el dato es su dueño y lo entrega como producto, con descripción y contacto.", pergunta: "¿Quién es el dueño de este dato?",
    fundo: "Barrio es una forma de decir dominio de negocio, como Finanzas. Tratar los datos como producto significa tener responsable, público, documentación y compromiso de actualización. Una plataforma de autoservicio y acuerdos comunes ayudan a los equipos a trabajar juntos.",
    x: 82, y: 62, ferramentas: [
      ["Microsoft", "Dominios en Microsoft Fabric", "Agrupan el trabajo con datos por área de negocio (Ventas, Finanzas…) y dejan que cada área gestione parte de sus propias reglas.", "Organizar las áreas de Finanzas, Ventas y Marketing e identificar quién responde por cada producto de datos.", "El dominio en el software apoya la organización. El equipo sigue siendo responsable de la calidad y la atención.", "https://learn.microsoft.com/en-us/fabric/governance/domains"],
      ["Google Cloud", "Productos de datos en Knowledge Catalog", "Ayuda a cada equipo a publicar sus datos como producto, con descripción y reglas de uso. Antes se llamaba Dataplex Universal Catalog.", "Finanzas publica los pagos con responsable, frecuencia de actualización y una forma de pedir acceso.", "Acuerda responsabilidades y estándares entre los equipos antes de compartir los productos.", "https://docs.cloud.google.com/knowledge-catalog/docs/build-a-data-mesh-quickstart"],
      ["AWS", "Productos de datos en SageMaker Unified Studio", "Cada equipo puede reunir sus conjuntos de datos, describirlos y publicarlos en el catálogo para que otras áreas los encuentren.", "El barrio de Ventas publica sus pedidos confirmados con descripción, contacto y solicitud de acceso.", "La calidad, la actualización y la definición de pedido confirmado siguen siendo responsabilidad del equipo.", "https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-products.html"]
    ]
  },
  {
    id: "estradas", icon: "route", color: "rose", termo: "Data Fabric", titulo: "Las carreteras inteligentes", lugar: "Carreteras inteligentes",
    guia: "¡Última pista! Necesitamos unir los pedidos de Ventas con los pagos de Finanzas, sin copiar todo a un solo lugar. Las carreteras inteligentes tienen letreros para encontrar los datos, barreras que revisan quién puede pasar y cruces donde los datos se encuentran. ¿Vamos?",
    explicacao: "Data Fabric es una forma de conectar datos repartidos por la empresa. Las carreteras son las conexiones entre los sistemas. El catálogo funciona como los letreros: dice dónde está cada dato, quién lo cuida y cuándo se actualizó. Los permisos son las barreras. Y, en los cruces, datos de lugares distintos se encuentran sin necesidad de copias.",
    macete: "FABRIC significa tejido: las carreteras cosen la ciudad. Los letreros (catálogo) muestran dónde está el dato, las barreras (permisos) revisan quién pasa y, en los cruces, los datos se encuentran sin moverse de su lugar.", pergunta: "¿Cómo encuentro y accedo a este dato sin hacer otra copia?",
    fundo: "Los metadatos son la información de los letreros, como ubicación, dueño y última actualización. El linaje es el mapa de dónde vino el dato y por dónde pasó. El catálogo, los permisos y las conexiones pueden apoyar un Data Mesh en la misma empresa: los barrios cuidan, las carreteras conectan. Atención: Microsoft Fabric es el nombre de un producto de Microsoft, no el concepto Data Fabric.",
    x: 62, y: 51, ferramentas: [
      ["Microsoft", "OneLake Catalog y accesos directos", "El catálogo es el letrero: ayuda a encontrar los datos y ver quién los cuida. Los accesos directos (shortcuts) funcionan como un enlace: apuntan a datos que siguen donde están.", "Encontrar la tabla de la feria en el catálogo y usar un acceso directo a un archivo alojado en un lugar compatible.", "La referencia indica el camino. El acceso depende de las credenciales y permisos configurados.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts"],
      ["Google Cloud", "Knowledge Catalog", "Reúne la descripción, el dueño y las reglas de cada conjunto de datos, para encontrar y entender el dato antes de usarlo.", "Buscar “pagos confirmados”, ubicar la tabla en BigQuery y revisar la descripción y el responsable.", "El catálogo orienta la búsqueda. La consulta y los controles de acceso usan los servicios conectados.", "https://docs.cloud.google.com/knowledge-catalog/docs"],
      ["AWS", "AWS Glue Data Catalog + Lake Formation", "El Glue Data Catalog es el letrero: registra dónde está cada tabla. Lake Formation es la barrera: decide quién puede ver qué, incluso en las consultas de Athena.", "La guía ubica los pagos en el catálogo y accede con Athena a las tablas autorizadas para su rol.", "El catálogo, la herramienta de consulta y la autorización resuelven partes distintas del recorrido.", "https://docs.aws.amazon.com/lake-formation/latest/dg/service-integrations.html"]
    ]
  },
  {
    id: "resumo", icon: "check", color: "mint", titulo: "Hora del veredicto", lugar: "Resumen del viaje",
    guia: "Tienes las pistas en tus manos. Ahora te toca a ti: explícale a Doña Lu por qué el panel decía 12 pedidos y Finanzas decía 9.",
    explicacao: "El lago guardó todo tal como llegó. El supermercado trató y contó. El edificio mantuvo originales y números listos lado a lado. Las tiendas mostraron a cada área su parte, los barrios dieron un dueño a cada dato y las carreteras conectaron todo con seguridad.",
    macete: "El lago guarda. El Warehouse revisa. El Lakehouse une los dos. El Mart recorta. El Mesh da dueño. El Fabric conecta.", pergunta: "¿Cuál es mi problema: guardar, revisar, recortar, dar dueño o conectar?",
    fundo: "Esta ciudad ilustra seis ideas que pueden convivir. Una organización puede publicar un mart a partir de un Lakehouse, dar a Ventas la responsabilidad sobre él y usar prácticas de Data Fabric para que otras áreas lo encuentren con el acceso correcto."
  }
];


// Cada escenario: id fijo (usado en la URL y en el progreso), problema real, flujo (cajas del diagrama),
// flechas (lo que viaja de una caja a la siguiente), lugares (el papel de cada caja en la ciudad:
// chuva = origen, esteira = tratamiento, uso = quien usa la respuesta, o un concepto), ciudad
// (cómo aparece cada concepto en el caso) y fora (lo que este caso no necesita).
const cenarios = [
  { id: "chamados", titulo: "Solicitudes de mantenimiento", icon: "people", cor: "violet", tema: "Operación", tags: ["Power Apps", "Dataverse", "Power BI"],
    problema: "El administrador del condominio no sabe qué edificios tardan más en tener las reparaciones resueltas.",
    fluxo: [["Vecino", "abre la solicitud en Power Apps", "people"], ["Dataverse", "guarda solicitud, edificio y técnico", "table"], ["Rutina de preparación", "estandariza y calcula plazos", "filter"], ["Power BI", "muestra el tiempo medio por edificio", "chart"]],
    setas: ["descripción + foto", "registros vinculados", "tabla lista"],
    lugares: [["chuva","donde nace la solicitud"],["chuva","sistema que registra"],["esteira","trata antes de la estantería"],["lojas","vitrina del administrador"]],
    cidade: [["mercado","La rutina de preparación es la cinta del supermercado: reúne el historial, estandariza las categorías y calcula el plazo de cada solicitud. El resultado es una tabla revisada, lista para consultar."],["lojas","El panel del administrador es una vitrina: muestra solo el tiempo medio por edificio, sin descripción, foto ni nombre del vecino."]],
    fora: "El Data Lake solo entraría si hubiera que guardar las fotos originales de las solicitudes para revisarlas.",
    percurso: [
    ["Registrar", "El vecino abre una solicitud en Power Apps y envía una descripción y una foto. Dataverse guarda la solicitud y vincula el registro al edificio y al técnico."],
    ["Preparar", "Una rutina reúne el historial, estandariza las categorías y calcula el intervalo entre apertura y cierre. Los originales pueden conservarse en un lago si hay motivo para consultarlos."],
    ["Usar", "Power BI presenta el tiempo medio de atención por edificio. Operaciones corrige el estado de una solicitud en el sistema de origen."]
  ], macete: "Power Apps es el mostrador, Dataverse es el fichero y Power BI es la vitrina del administrador. Entre el fichero y la vitrina, la cinta calcula los plazos.", url: "https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/dataverse-canvas-app" },
  { id: "reservas", titulo: "Reserva del salón del condominio", icon: "table", cor: "mint", tema: "Operación", tags: ["Microsoft Lists", "SharePoint", "Power Apps"],
    problema: "Las reservas repetidas y las cancelaciones olvidadas generan peleas por el salón de fiestas.",
    fluxo: [["Vecino", "elige salón y fecha en el formulario", "people"], ["Power Apps", "revisa conflictos de horario", "check"], ["Lista de SharePoint", "una fila por reserva", "table"], ["Administración", "ve la ocupación por día", "chart"]],
    setas: ["pedido de reserva", "reserva válida", "filas confirmadas"],
    lugares: [["chuva","donde nace el pedido"],["esteira","regla en la entrada"],["mercado","estantería simple"],["uso","planifica el salón"]],
    cidade: [["mercado","La idea del supermercado aparece en miniatura: la reserva solo entra en la lista después de revisada (sin conflicto de horario) y cada fila tiene un identificador. Para medir la ocupación, las cancelaciones salen de la cuenta, como el reembolso de la feria."]],
    fora: "Lago, Lakehouse, Mesh y Fabric: es un caso pequeño, de una sola área. Una lista bien revisada lo resuelve. No todo problema necesita la ciudad entera.",
    percurso: [
    ["Registrar", "La recepción usa una lista de SharePoint con una fila por reserva. Power Apps puede ofrecer un formulario para elegir el salón y la fecha."],
    ["Preparar", "Usa un identificador por reserva. Revisa los conflictos de horario y ten en cuenta las cancelaciones antes de calcular la ocupación."],
    ["Usar", "La administración consulta la ocupación por día y las franjas más solicitadas. En un caso simple, una lista puede bastar para el control diario."]
  ], macete: "Revisar en la puerta evita peleas en la fiesta: la reserva solo entra en la lista si el horario está libre.", url: "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/sharepoint-list-integration-overview" },
  { id: "estoque", titulo: "Inventario en las planillas de SharePoint", icon: "table", cor: "gold", tema: "Archivos", tags: ["XLSX", "CSV", "SharePoint", "Power Query"],
    problema: "Cada proveedor envía planillas en un formato distinto y la panadería compra harina de más o de menos.",
    fluxo: [["Archivos", "inventario.xlsx y entregas.csv", "table"], ["Carpeta de SharePoint", "guarda los archivos recibidos", "lake"], ["Power Query", "estandariza códigos, fechas y unidades", "filter"], ["Lista de reposición", "qué comprar mañana", "check"]],
    setas: ["carga diaria", "archivos en bruto", "tabla estandarizada"],
    lugares: [["chuva","cada proveedor en su formato"],["lago","originales, sin tocar"],["esteira","pone todo en la misma regla"],["uso","decide la compra"]],
    cidade: [["lago","La carpeta de SharePoint cumple el papel de un pequeño lago: guarda inventario.xlsx y entregas.csv tal como llegaron, con nombre y fecha. Si una cuenta sale mal, el original está ahí."],["esteira","Power Query es la cinta: convierte códigos, fechas y unidades a la misma regla. Solo después se puede comparar la tabla estandarizada."]],
    fora: "Data Marts: solo la panadería usa esta lista. Si Compras y Finanzas quisieran recortes distintos, cada uno tendría su vitrina.",
    percurso: [
    ["Recibir", "La panadería publica inventario.xlsx en una biblioteca de SharePoint. El proveedor deja entregas.csv en la carpeta de entrada."],
    ["Preparar", "Power Query puede leer los archivos. Estandariza los códigos de producto, las fechas y las unidades. Separa cajas de kilos y conserva los ceros a la izquierda de los códigos."],
    ["Usar", "Una tabla organizada cruza el saldo con las entregas previstas para indicar qué insumos necesitan reposición."]
  ], macete: "El archivo en bruto queda en el lago; la cuenta de compra solo sale después de la cinta. Cajas y kilos no se suman.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder" },
  { id: "entregas", titulo: "Seguimiento de las entregas", icon: "route", cor: "blue", tema: "Integración", tags: ["API REST", "JSON", "Data Factory"],
    problema: "Los clientes llaman preguntando por la entrega y la tienda no sabe dónde está el paquete.",
    fluxo: [["API de la transportista", "responde en JSON", "route"], ["Data Factory", "busca todas las páginas y registra fallas", "truck"], ["Lake", "guarda la respuesta original", "lake"], ["Panel de Logística", "muestra retrasos y última actualización", "chart"]],
    setas: ["respuestas JSON", "copia original", "eventos tratados"],
    lugares: [["chuva","fuente externa"],["esteira","trae los datos de la fuente"],["lago","prueba de lo que dijo la API"],["lojas","vitrina de Logística"]],
    cidade: [["lago","El Lake guarda cada respuesta de la transportista tal como llegó. Si un cliente reclama, se puede revisar lo que dijo la API en ese momento."],["esteira","Data Factory es la cinta: busca todas las páginas, anota las fallas y, después, los estados se estandarizan antes de llegar al panel."],["lojas","El panel de Logística es la vitrina del equipo: retrasos y última actualización, sin el JSON entero."]],
    fora: "Data Fabric: aquí la respuesta se copia al Lake. Si el panel consultara la API en el momento, sin guardar copia, sería la forma de las carreteras.",
    percurso: [
    ["Recibir", "La tienda consulta la API externa de la transportista. Cada respuesta JSON puede traer el código de seguimiento, la hora y el estado de la entrega."],
    ["Preparar", "La integración lee todas las páginas de la respuesta de la API, anota las fallas, estandariza los estados (como “ENTREGADO” y “entregado”) y vincula cada evento al pedido por el código de seguimiento."],
    ["Usar", "El equipo de Logística identifica retrasos y muestra la última actualización. La respuesta original puede quedar en un Lake para revisión."]
  ], macete: "La API es la ventanilla y el JSON es la ficha que devuelve. Guarda la ficha original en el lago antes de resumir.", url: "https://learn.microsoft.com/en-us/azure/data-factory/connector-rest" },
  { id: "cafeteria", titulo: "La caja de una cafetería", icon: "receipt", cor: "peach", tema: "Operación", tags: ["SQL Server", "Base de datos", "Warehouse"],
    problema: "El gerente quiere comparar turnos, pero las consultas pesadas en la caja vuelven lento el sistema en la hora pico.",
    fluxo: [["Caja", "registra cada venta (SQL Server)", "receipt"], ["Carga nocturna", "copia, revisa y ajusta fechas", "truck"], ["Warehouse", "historial listo para comparar", "warehouse"], ["Gerente", "ingresos por turno", "chart"]],
    setas: ["ventas del día", "datos revisados", "consultas"],
    lugares: [["chuva","donde nace la venta"],["esteira","trata fuera de la hora pico"],["mercado","estantería del historial"],["uso","compara turnos"]],
    cidade: [["mercado","Es el supermercado completo: la carga nocturna es la cinta (copia, revisa fechas y devoluciones) y el Warehouse es la estantería. El gerente compara meses de ventas sin trabar la caja."]],
    fora: "Data Lake: la caja ya entrega tablas organizadas. Si hubiera que guardar los tickets originales para auditoría, ahí entraría el lago.",
    percurso: [
    ["Registrar", "El sistema de la caja graba la venta y sus artículos en tablas de una base de datos operativa, como SQL Server."],
    ["Preparar", "Una rutina lleva las ventas al entorno de análisis, ajusta las fechas y tiene en cuenta las devoluciones sin mezclar ventas y artículos."],
    ["Usar", "El gerente consulta en el Warehouse el historial de ingresos por turno. La caja sigue registrando las compras del día."]
  ], macete: "La caja anota, el almacén compara. La pregunta pesada va a la estantería, nunca a la caja en la hora pico.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sql-server" },
  { id: "biblioteca", titulo: "Encuesta de satisfacción de la biblioteca", icon: "chat", cor: "violet", tema: "Privacidad", tags: ["Microsoft Forms", "Power Automate", "Listas"],
    problema: "La biblioteca recibe valoraciones, pero no sabe en qué turno empeora la atención, y algunos comentarios traen datos personales.",
    fluxo: [["Visitante", "responde en Microsoft Forms", "people"], ["Power Automate", "lleva cada respuesta adelante", "route"], ["Lista", "una fila por respuesta, con ID", "table"], ["Panel de Atención", "nota por turno, sin datos personales", "chart"]],
    setas: ["respuesta enviada", "campos necesarios", "notas agregadas"],
    lugares: [["chuva","donde nace la respuesta"],["esteira","lleva solo los campos útiles"],["mercado","estantería simple"],["lojas","vitrina de Atención"]],
    cidade: [["mercado","Power Automate es la cinta y la lista es la estantería: cada respuesta se convierte en una fila con ID, y el equipo acuerda cómo contar a quien respondió dos veces."],["lojas","El panel de Atención es la vitrina: nota por turno, sin nombres ni comentarios que identifiquen a nadie."],["estradas","La barrera de las carreteras: los comentarios con datos personales solo se abren para el equipo autorizado."]],
    percurso: [
    ["Recibir", "Los visitantes valoran la atención en un formulario. Power Automate puede recuperar las respuestas después de cada envío."],
    ["Preparar", "El flujo graba los campos necesarios en una lista con el identificador de la respuesta. El equipo define cómo contar nuevos envíos de la misma persona."],
    ["Usar", "Un recorte de Atención muestra la nota por turno. Los comentarios que identifican a visitantes quedan disponibles solo para el equipo autorizado."]
  ], macete: "Forms recoge, Automate conduce, la lista guarda y el panel muestra. Un comentario con nombre pasa por la barrera.", url: "https://learn.microsoft.com/en-us/power-automate/forms/overview" },
  { id: "prazos", titulo: "Panel de plazos del servicio técnico", icon: "chart", cor: "mint", tema: "Análisis", tags: ["Power BI", "Modelo semántico", "Data Mart"],
    problema: "Cada informe calculaba “entregado a tiempo” a su manera y nadie confiaba en los números.",
    fluxo: [["Órdenes de servicio", "fechas prometidas y entregas", "receipt"], ["Data Mart", "tablas del equipo de Atención", "shop"], ["Modelo semántico", "una regla única de “a tiempo”", "filter"], ["Informes", "talleres atrasados por región", "chart"]],
    setas: ["tablas preparadas", "datos del recorte", "medida común"],
    lugares: [["mercado","estantería: tablas preparadas"],["lojas","vitrina de Atención"],["bairros","regla con dueño"],["uso","actúa sobre los talleres atrasados"]],
    cidade: [["mercado","Las órdenes de servicio llegan de tablas ya preparadas y revisadas: la estantería del supermercado."],["lojas","El Data Mart es la vitrina de Atención: solo órdenes, plazos y talleres, el recorte que usa este equipo."],["bairros","Atención es el barrio dueño de la regla “entregado a tiempo”. Con un dueño y una sola definición, todo informe cuenta de la misma forma."]],
    percurso: [
    ["Recibir", "Las órdenes de servicio y los plazos vienen de tablas preparadas y reunidas para el equipo de Atención."],
    ["Preparar", "En el modelo semántico de Power BI, el equipo define qué es “entregado a tiempo” y aplica la misma definición a los informes."],
    ["Usar", "El informe muestra qué talleres se atrasaron más en el mes. El gerente filtra por región y consulta la fecha de actualización."]
  ], macete: "Una sola regla para todos: el dueño de la regla define “a tiempo” una vez y todos los informes usan la misma.", url: "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-reports-overview" },
  { id: "paes", titulo: "¿Cuánto pan hornear mañana?", icon: "bread", cor: "gold", tema: "Análisis", tags: ["SAS Viya", "SAS Visual Forecasting", "Historial de ventas"],
    problema: "Sobra pan por la mañana y falta por la tarde. La panadería quiere producir la cantidad justa.",
    fluxo: [["Historial", "ventas por hora, feriados y faltantes", "table"], ["SAS Viya", "entrena y prueba el pronóstico", "chart"], ["Pronóstico", "panes estimados por día", "bulb"], ["Producción", "ajusta el horno y mide el error", "bread"]],
    setas: ["datos organizados", "modelo probado", "cantidad sugerida"],
    lugares: [["mercado","estantería del historial"],["uso","análisis que mira hacia adelante"],["uso","la respuesta para la producción"],["chuva","el resultado se vuelve dato nuevo"]],
    cidade: [["mercado","El pronóstico solo es bueno si la estantería es buena: ventas por hora, feriados y días de faltante ya revisados en el historial. Cada horneada genera datos nuevos, que vuelven como lluvia y mejoran el siguiente pronóstico."]],
    fora: "Data Marts: solo producción usa el pronóstico. Si Compras también lo quisiera, tendría su propia vitrina.",
    percurso: [
    ["Recibir", "La panadería tiene ventas por hora, días feriados y registros de días sin pan. El historial ya está organizado."],
    ["Preparar", "En SAS Viya, con funciones de pronóstico como SAS Visual Forecasting, el equipo puede estimar la demanda y probar el pronóstico con datos que el modelo todavía no vio."],
    ["Usar", "El gerente compara el pronóstico con la realidad y ajusta la producción. También registra cuándo se acabó el stock, porque ese día puede esconder demanda."]
  ], macete: "El informe mira hacia atrás, el pronóstico mira hacia adelante. El día en que se acabó el pan esconde ventas que no ocurrieron.", url: "https://support.sas.com/en/software/sas-viya-advanced.html" },
  { id: "sap", titulo: "Pedidos y facturas en SAP", icon: "receipt", cor: "peach", tema: "Operación", tags: ["SAP S/4HANA", "ERP", "Data Mart"],
    problema: "En la reunión, Ventas y Finanzas presentan números distintos para el mismo mes.",
    fluxo: [["SAP S/4HANA", "pedido, entrega y factura", "receipt"], ["Preparación", "vincula pedido y artículo, alinea monedas", "filter"], ["Mart de Ventas", "monto vendido", "tag"], ["Mart de Finanzas", "monto facturado", "chart"]],
    setas: ["eventos del ERP", "vista de pedidos", "vista de facturación"],
    lugares: [["chuva","donde se registra la compra"],["esteira","trata antes de las vitrinas"],["lojas","vitrina de Ventas"],["lojas","vitrina de Finanzas"]],
    cidade: [["esteira","La preparación es la cinta: vincula pedido y artículo por el identificador y alinea las monedas antes de abastecer las vitrinas."],["lojas","Cada área tiene su vitrina: Ventas ve lo vendido, Finanzas ve lo facturado. Los números son distintos y los dos están bien."],["bairros","Cada barrio es dueño de su definición y publica lo que significa. Igual que en la feria de Doña Lu: el panel contaba fichas, Finanzas contaba pagos."]],
    percurso: [
    ["Registrar", "En SAP S/4HANA, un ERP que apoya los procesos de negocio, la empresa registra pedidos, entregas y eventos financieros."],
    ["Preparar", "El análisis cruza datos usando identificadores de pedido y artículo, diferencia el pedido de la facturación y mantiene coherentes monedas y unidades."],
    ["Usar", "Finanzas sigue lo facturado. Ventas sigue lo vendido. Cada área recibe las medidas y los datos adecuados para sus preguntas."]
  ], macete: "Vendido no es facturado, y facturado no es pagado. Antes de pelear por el número, pregunta: ¿qué momento de la compra estás contando?", url: "https://www.sap.com/products/erp/s4hana.html" },
  { id: "orcamento", titulo: "Presupuesto frente a gasto real", icon: "route", cor: "rose", tema: "Integración", tags: ["SAP Datasphere", "SAP", "SharePoint", "XLSX"],
    problema: "El presupuesto está en una planilla y el gasto real está en SAP. Nadie confía en la comparación.",
    fluxo: [["SAP", "asientos del gasto real", "receipt"], ["Planilla en SharePoint", "presupuesto planificado", "table"], ["SAP Datasphere", "integra y alinea mes, centro de costo y moneda", "route"], ["Finanzas", "presupuestado × real", "chart"]],
    setas: ["gasto real", "presupuesto", "comparativo"],
    lugares: [["chuva","origen: lo que se gastó"],["chuva","origen: lo que se planificó"],["estradas","conecta las dos fuentes"],["uso","compara y decide"]],
    cidade: [["estradas","SAP Datasphere cumple el papel de las carreteras: conecta SAP y la planilla y deja que ambos se encuentren por mes y centro de costo."],["esteira","Antes de comparar viene la revisión de la cinta: mismo mes, misma moneda y mismo centro de costo. Sin eso, la comparación engaña."]],
    percurso: [
    ["Recibir", "Los asientos vienen de SAP y el presupuesto viene de una planilla que el equipo mantiene en SharePoint."],
    ["Preparar", "Una herramienta como SAP Datasphere conecta las dos fuentes. Después hay que alinear el mes, el centro de costo y la moneda de ambos lados."],
    ["Usar", "Finanzas compara presupuesto y gasto real en el mismo recorte, con las reglas y los orígenes documentados."]
  ], macete: "Compara solo con la misma regla: mismo mes, misma moneda y mismo centro de costo.", url: "https://www.sap.com/products/technology-platform/datasphere.html" },
  { id: "parque", titulo: "Conteo de visitantes en el parque", icon: "lake", cor: "blue", tema: "Archivos", tags: ["Sensores", "Amazon S3", "Amazon Athena"],
    problema: "El parque no sabe cuántos recepcionistas programar en las horas pico.",
    fluxo: [["Sensores", "un evento por cada entrada", "people"], ["Amazon S3", "guarda los archivos originales", "lake"], ["Tratamiento", "quita reenvíos y marca fallas", "filter"], ["Amazon Athena", "consulta los picos por horario", "chart"]],
    setas: ["eventos", "archivos en bruto", "eventos tratados"],
    lugares: [["chuva","donde nace el conteo"],["lago","sótano (bronce)"],["predio","planta baja (plata)"],["predio","último piso (oro)"]],
    cidade: [["lago","Amazon S3 guarda los archivos de los sensores tal como llegaron, reenvíos incluidos, como la caja de Doña Lu cuando se cayó internet. Es el sótano del edificio."],["predio","El tratamiento y la consulta ocurren donde ya están los archivos: los eventos limpios forman la planta baja y Athena consulta los picos sin llevar nada a otro sistema. Esa es la idea del Lakehouse."]],
    fora: "Un Data Warehouse aparte: en el Lakehouse no hace falta copiar los eventos a otro sistema solo para consultarlos.",
    percurso: [
    ["Recibir", "Los sensores envían eventos de entrada a lo largo del día. Los archivos originales pueden guardarse en Amazon S3."],
    ["Preparar", "Vincula cada sensor a su entrada, quita los reenvíos y marca los períodos en que el sensor falló. Athena puede consultar los archivos directamente en S3."],
    ["Usar", "El parque compara las horas pico para planificar la recepción. La ausencia de eventos durante una falla aparece como un hueco."]
  ], macete: "Cero visitantes y sensor apagado cuentan historias distintas. Y un reenvío no es gente nueva: quita la copia antes de contar.", url: "https://docs.aws.amazon.com/athena/latest/ug/what-is.html" },
  { id: "oficinas", titulo: "Agenda de una red de talleres", icon: "shop", cor: "violet", tema: "Análisis", tags: ["BigQuery", "Cloud Storage", "Data Mesh"],
    problema: "Cada taller cuenta la “visita atendida” a su manera y la comparación entre ciudades no cierra.",
    fluxo: [["Talleres", "archivos y eventos de agenda", "shop"], ["Cloud Storage", "guarda los originales", "lake"], ["BigQuery", "datos organizados por Operaciones", "warehouse"], ["Catálogo", "producto de datos para otras áreas", "route"]],
    setas: ["envíos diarios", "datos tratados", "conjunto publicado"],
    lugares: [["chuva","donde nace la visita"],["lago","originales de cada taller"],["mercado","estantería de Operaciones"],["bairros","producto con dueño"]],
    cidade: [["lago","Cloud Storage guarda los archivos de cada taller tal como llegaron."],["mercado","En BigQuery, los datos se convierten en tablas revisadas, con sede, horario y estado."],["bairros","Operaciones es el barrio dueño de la definición de “visita atendida” y publica el conjunto como producto de datos, con descripción y responsable."],["estradas","El catálogo es el letrero de las carreteras: otras áreas encuentran el producto y piden acceso sin depender de favores."]],
    percurso: [
    ["Recibir", "Cada taller envía archivos y eventos de agenda. Cloud Storage puede guardar los originales."],
    ["Preparar", "Operaciones define qué es una visita atendida. Los datos organizados en BigQuery registran la sede, el horario y el estado."],
    ["Usar", "La coordinación compara la asistencia por ciudad y el equipo responsable mantiene el conjunto documentado y disponible para otras áreas autorizadas."]
  ], macete: "Reservó, vino y fue atendido son tres conteos distintos. Quien es dueño de la definición dice cuál de ellos es la “visita atendida”.", url: "https://docs.cloud.google.com/bigquery/docs/introduction" },
  { id: "pix", titulo: "Conciliación de Pix en la tienda online", icon: "receipt", cor: "mint", tema: "Integración", tags: ["Pix", "Extracto bancario", "Conciliación"],
    problema: "La tienda recibe cientos de pagos con Pix al día (Pix es el sistema de pagos instantáneos de Brasil) y no sabe con seguridad qué pedidos ya se pagaron.",
    fluxo: [["Pedido", "genera un cobro con código QR e identificador", "tag"], ["Banco", "extracto de los Pix recibidos", "receipt"], ["Conciliación", "empareja Pix y pedido por el identificador", "filter"], ["Finanzas y despacho", "pagados, pendientes y por revisar", "check"]],
    setas: ["el cliente paga", "extracto (archivo o API)", "pedidos conciliados"],
    lugares: [["chuva","origen: el cobro"],["chuva","origen: el pago"],["esteira","revisa antes de liberar"],["lojas","una vitrina por área"]],
    cidade: [["lago","El extracto original queda guardado para auditoría, como los archivos de la caja de Doña Lu en el lago."],["esteira","La conciliación es la cinta: empareja cada Pix con su pedido por el identificador, manda las dudas a revisión y trata la devolución como monto negativo, igual que el reembolso del #205."],["lojas","Cada área ve su vitrina: Finanzas ve pagados, pendientes y Pix sin pedido; despacho ve solo lo que puede salir."]],
    percurso: [
    ["Recibir", "El banco ofrece el extracto, en archivo o por API, con monto, fecha, hora y el identificador de cada transacción. La tienda tiene sus pedidos en el sistema de ventas."],
    ["Preparar", "La conciliación empareja cada Pix con un pedido por el identificador generado en el cobro. Cuando falta, compara monto y horario y manda el caso a revisión humana. Las devoluciones entran como montos negativos."],
    ["Usar", "Finanzas ve pedidos pagados, pendientes y Pix sin pedido. Despacho solo libera lo que se concilió. El extracto original queda guardado para auditoría."]
  ], macete: "El mismo monto no prueba nada: dos clientes pueden pagar R$ 18. Lo que prueba es el identificador, como el id_pedido de la feria.", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" },
  { id: "clinica", titulo: "Ausencias en la clínica y la LGPD", icon: "lock", cor: "rose", tema: "Privacidad", tags: ["LGPD", "Datos sensibles", "Control de acceso"],
    problema: "La clínica quiere saber qué especialidades tienen más ausencias sin exponer datos de salud de los pacientes.",
    fluxo: [["Recepción", "agenda completa del paciente", "people"], ["Sistema de la clínica", "datos personales y de salud", "lock"], ["Preparación", "quita nombre y CPF, usa un código", "filter"], ["Panel de gestión", "ausencias por especialidad y turno", "chart"]],
    setas: ["consultas", "solo lo necesario", "totales agregados"],
    lugares: [["chuva","donde nace la consulta"],["chuva","origen protegido"],["esteira","lleva solo lo necesario"],["lojas","vitrina de la gestión"]],
    cidade: [["estradas","La ficha completa queda detrás de la barrera: solo la recepción autorizada la abre, y cada acceso queda registrado."],["esteira","La preparación es la cinta: lleva solo especialidad, día, horario y asistencia, y cambia el nombre y el CPF por un código."],["lojas","El panel de gestión es la vitrina: ausencias por especialidad y turno, sin datos de salud de nadie identificado."]],
    percurso: [
    ["Registrar", "La recepción registra las consultas en el sistema de la clínica: paciente, especialidad, horario y si la persona asistió. Según la LGPD (la ley de protección de datos de Brasil, parecida al RGPD europeo), los datos de salud son datos personales sensibles."],
    ["Preparar", "Para el análisis, el equipo usa solo lo necesario: especialidad, día, horario y asistencia. El nombre y el CPF (el número de identificación fiscal de Brasil) quedan fuera o se cambian por un código (seudonimización). Un dato seudonimizado sigue siendo un dato personal."],
    ["Usar", "La gestión ve la tasa de ausencias por especialidad y turno. Solo la recepción autorizada abre la ficha completa y los accesos quedan registrados."]
  ], macete: "Antes de llevar un dato a la vitrina, pregunta: ¿de verdad lo necesito para esta finalidad? Si no lo necesitas, se queda en el origen.", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" }
];
