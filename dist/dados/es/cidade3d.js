// Ciudad en 3D: nombres de los lugares y textos de cada parada de los recorridos (español).
// El orden y la cantidad deben ser iguales a los de cidade3d.js: solo traduce los textos.

const textos3D = {
  lugares: {
    feira: ["Puesto de Doña Lu", ""],
    nuvem: ["Lluvia de datos", "eventos y archivos"],
    lago: ["Lago", "Data Lake"],
    esteira: ["Cinta", "ETL"],
    mercado: ["Supermercado", "Data Warehouse"],
    predio: ["Edificio", "Lakehouse"],
    lojas: ["Tiendas", "Data Marts"],
    bairros: ["Barrios", "Data Mesh"],
    estradas: ["Carreteras", "Data Fabric"],
    antena: ["Antena", "sitio y app"]
  },
  detalhes: [
    "Oro · listo",
    "Plata · limpio",
    "Bronce · original",
    "Marketing",
    "Ventas",
    "Finanzas",
    "Barrio de Ventas",
    "Barrio de Finanzas",
    "Barrio de Marketing",
    "Letrero · catálogo",
    "Barrera · permiso"
  ],
  // Texto que aparece sobre el puesto, antes y después de resolver el misterio.
  painelFeira: ["panel: ¿12 pedidos?", "panel: 9 pedidos ✓"],
  rotas: {
    lote: {
      nome: "Lote de la caja",
      sub: "ETL clásico: el archivo de la caja va al lago, pasa por la cinta, sube a la estantería y llega a las vitrinas.",
      etapas: [
        { titulo: "La caja envía el lote", onde: "Puesto de Doña Lu",
          texto: "Al final de la mañana, la caja de la feria envía un archivo con las 12 fichas del domingo. Algunas llegaron repetidas: se cayó internet y la caja las reenvió.",
          ms: "Una actividad Copy data, en un pipeline de Data Factory, busca el archivo." },
        { titulo: "El original queda guardado", onde: "Lago · Data Lake",
          texto: "El archivo cae en el lago tal como llegó, con etiqueta de origen y fecha. Nadie corrige el original: es la prueba.",
          ms: "OneLake o Azure Data Lake Storage, en la carpeta de la capa bronce." },
        { titulo: "La cinta revisa ficha por ficha", onde: "Cinta · ETL",
          texto: "Las fichas pasan una a una por el arco de inspección. Las 2 copias del reenvío (#202 y #207) y el pedido reembolsado (#205) caen en la caja roja: quedan fuera de la cuenta.",
          ms: "Un Dataflow Gen2 o un notebook dentro del pipeline de Data Factory." },
        { titulo: "9 pedidos en la estantería", onde: "Supermercado · Data Warehouse",
          texto: "Solo sube a la estantería lo que pasó por la cinta: una fila por pedido confirmado, con la regla aplicada.",
          ms: "Tabla fact_pedidos en Fabric Warehouse, cargada con T-SQL." },
        { titulo: "Cada área ve su recorte", onde: "Vitrina de Finanzas · Data Mart",
          texto: "Finanzas recibe solo pagos y reembolsos, sin el teléfono de los clientes.",
          ms: "Vistas SQL y un modelo semántico con solo lo que Finanzas usa." },
        { titulo: "El panel ahora muestra 9", onde: "Panel de Doña Lu · Power BI",
          texto: "El panel pasa a leer la estantería, no las fichas crudas. Misterio resuelto: Finanzas tenía razón, fueron 9 pedidos.",
          ms: "Informe de Power BI, actualizado por la última actividad del pipeline." }
      ]
    },
    clique: {
      nome: "Clic en tiempo real",
      sub: "Streaming en el Lakehouse: cada clic vuela hasta el edificio y sube del bronce al oro.",
      etapas: [
        { titulo: "Cada clic se vuelve un evento", onde: "Antena · sitio y app",
          texto: "Quien visita la tienda en línea genera eventos todo el tiempo: vio el pan, lo puso en el carrito, pagó. Vuelan directo, sin esperar a juntar un lote.",
          ms: "Eventstream de Fabric (o Azure Event Hubs) recibiendo el flujo." },
        { titulo: "Bronce: el evento tal como llegó", onde: "Sótano bronce · Lakehouse",
          texto: "El evento se graba en bruto, en una tabla de la capa bronce. Si la regla cambia, se puede recalcular todo desde aquí.",
          ms: "Tabla Delta en un Lakehouse de Fabric, guardada en OneLake." },
        { titulo: "Plata: limpio y sin repeticiones", onde: "Planta baja plata · Lakehouse",
          texto: "Un notebook quita los eventos repetidos, convierte la hora de UTC a la de Brasilia y vincula cada clic con el cliente.",
          ms: "Notebook de Spark (PySpark) programado en un pipeline." },
        { titulo: "Oro: números listos", onde: "Último piso oro · Lakehouse",
          texto: "En el último piso quedan los resúmenes: ventas por hora, embudo de conversión y productos más vistos.",
          ms: "Tablas Delta agregadas, listas para Power BI." },
        { titulo: "Ventas lo sigue en vivo", onde: "Barrio de Ventas",
          texto: "El equipo de Ventas abre el panel y ve el movimiento de la última hora, leído directamente del último piso, sin copia.",
          ms: "Power BI en modo Direct Lake leyendo la capa oro." }
      ]
    },
    produto: {
      nome: "Producto de datos",
      sub: "Mesh + Fabric: el dueño publica, el letrero muestra, la barrera deja pasar y el cruce une, sin copia.",
      etapas: [
        { titulo: "El dueño publica el producto", onde: "Barrio de Finanzas · Data Mesh",
          texto: "El barrio de Finanzas es dueño de los pagos. Publica la tabla con descripción, contacto y sello de certificado.",
          ms: "Workspace del dominio de Finanzas, con el sello “Certificado” en el catálogo de OneLake." },
        { titulo: "El letrero muestra dónde está", onde: "Letrero · catálogo",
          texto: "Marina busca “pagos” en el catálogo y descubre dónde vive la tabla, quién la cuida y cuándo se actualizó.",
          ms: "Catálogo de OneLake o Microsoft Purview." },
        { titulo: "La barrera revisa el acceso", onde: "Barrera · permiso",
          texto: "La barrera solo se abre porque el dueño aprobó el acceso de Marina. Sin aprobación, el dato no pasa.",
          ms: "Permisos del workspace y de OneLake, con inicio de sesión mediante Microsoft Entra ID." },
        { titulo: "Pedidos y pagos se encuentran", onde: "Cruce · Data Fabric",
          texto: "En el cruce, los pedidos (naranja, que vienen del supermercado) y los pagos (verde) se unen por el id_pedido, sin que nadie copie las tablas.",
          ms: "Accesos directos de OneLake y una consulta en el endpoint SQL." },
        { titulo: "Respuesta confiable: 9 ventas", onde: "Vitrina de Ventas",
          texto: "El resultado llega a la vitrina de Ventas: 9 ventas confirmadas, con el linaje mostrando de dónde vino cada número.",
          ms: "Informe de Power BI, con el linaje visible en Fabric." }
      ]
    }
  }
};
