// Misiones de Marina: datos de la historia y textos de cada misión (español).
// Los ids y las marcas (certo, estorno, reenvio, seloOk) los usa la lógica del juego: no los traduzcas.

// ---------- Datos de la historia ----------

const gotasChuva = [
  { id: "clique", pedido: "205", icone: "cursor", cor: "gold", texto: "Clic: pan de queso en el carrito", hora: "09:52", ordem: 0 },
  { id: "pagamento", pedido: "205", icone: "receipt", cor: "mint", texto: "Pago aprobado: R$ 18", hora: "09:55", ordem: 1, cedo: "Antes de pagar, el cliente tuvo que elegir el pan en el sitio." },
  { id: "mensagem", pedido: "205", icone: "chat", cor: "violet", texto: "Mensaje: “pedí mal, quiero cancelar”", hora: "10:20", ordem: 2, cedo: "Solo se puede cancelar algo que ya se pidió y se pagó." },
  { id: "estorno", pedido: "205", icone: "back", cor: "rose", texto: "Reembolso: R$ 18 devueltos", hora: "10:41", ordem: 3, cedo: "El reembolso devuelve el dinero. Solo ocurre después de que el cliente pide la cancelación." },
  { id: "foto", pedido: null, icone: "photo", cor: "peach", texto: "Foto del puesto armado", porque: "Esta foto es de las 8:00, antes de cualquier pedido. No dice nada del #205." },
  { id: "p210", pedido: "210", icone: "receipt", cor: "mint", texto: "Pago aprobado: R$ 24", porque: "Este pago es del #210, un pedido sin misterio. Busca el número #205." },
  { id: "c203", pedido: "203", icone: "cursor", cor: "gold", texto: "Clic: baguette en el carrito", porque: "Este clic es del #203. Mira el número en lo alto de la gota." },
  { id: "av201", pedido: "201", icone: "chat", cor: "violet", texto: "Reseña: “¡pan delicioso!”", porque: "Elogio del cliente del #201. Bueno saberlo, pero no es nuestro caso." }
];

const arquivosLago = [
  { id: "a", nome: "lote_a.csv", icone: "table", fonte: "Caja de la feria", quando: "Este domingo, 10:00", conteudo: "Fichas #201 a #205", certo: true },
  { id: "b", nome: "lote_b.csv", icone: "table", fonte: "Caja de la feria", quando: "Este domingo, 11:00", conteudo: "Fichas #206 a #210", certo: true },
  { id: "b1", nome: "lote_b (1).csv", icone: "table", fonte: "Caja de la feria", quando: "Este domingo, 11:05", conteudo: "Reenvío: fichas #202 y #207", certo: true },
  { id: "c", nome: "lote_c.csv", icone: "table", fonte: "Caja de la feria", quando: "El domingo pasado, 11:00", conteudo: "Fichas de otra feria", porque: "El lote_c.csv es de la caja, pero la etiqueta muestra que llegó el domingo pasado." },
  { id: "img", nome: "IMG_4471.jpg", icone: "photo", fonte: "Celular de Doña Lu", quando: "Este domingo, 08:10", conteudo: "Foto del puesto armado", porque: "La foto vino del celular de Doña Lu, no de la caja." },
  { id: "json", nome: "eventos.json", icone: "cursor", fonte: "Sitio de la feria", quando: "Este domingo, todo el día", conteudo: "Clics en el carrito", porque: "Los clics vienen del sitio de la feria, no de la caja." },
  { id: "audio", nome: "audio_0412.ogg", icone: "chat", fonte: "WhatsApp del puesto", quando: "Este domingo, 10:20", conteudo: "Cliente pidiendo la cancelación", porque: "El audio vino de WhatsApp: es el mensaje del #205, no una entrega de la caja." },
  { id: "ofx", nome: "extracto.ofx", icone: "receipt", fonte: "Banco", quando: "Este domingo, 18:00", conteudo: "Pagos y reembolsos", porque: "El extracto viene del banco. Será útil más adelante, pero no es de la caja." },
  { id: "xlsx", nome: "campana_v2_final.xlsx", icone: "chart", fonte: "Marketing", quando: "Sábado, 16:00", conteudo: "Plan de la campaña", porque: "Esta planilla es de Marketing y se hizo el sábado." }
];

const destinoLago = [
  { texto: "Lo guarda tal como llegó. Quitar repeticiones es trabajo de la siguiente etapa.", certo: true },
  { texto: "Borra el reenvío, para no duplicar fichas.", porque: "Si lo borras, perdemos la prueba de que la caja reenvió. El lago guarda el original; quitar repeticiones es tarea del tratamiento." },
  { texto: "Corrige el archivo, juntando los dos lotes en uno solo.", porque: "Tocar el original borra la historia de cómo llegaron los datos. Se corrige una copia, en la etapa de tratamiento." }
];

const fichasFeira = [
  { k: 1, id: "201", status: "Pagado", origem: "lote_a.csv" },
  { k: 2, id: "202", status: "Pagado", origem: "lote_a.csv" },
  { k: 3, id: "203", status: "Pagado", origem: "lote_a.csv" },
  { k: 4, id: "204", status: "Pagado", origem: "lote_a.csv" },
  { k: 5, id: "205", status: "Reembolsado", origem: "lote_a.csv + extracto", estorno: true },
  { k: 6, id: "206", status: "Pagado", origem: "lote_b.csv" },
  { k: 7, id: "207", status: "Pagado", origem: "lote_b.csv" },
  { k: 8, id: "208", status: "Pagado", origem: "lote_b.csv" },
  { k: 9, id: "209", status: "Pagado", origem: "lote_b.csv" },
  { k: 10, id: "210", status: "Pagado", origem: "lote_b.csv" },
  { k: 11, id: "202", status: "Pagado", origem: "lote_b (1).csv · reenvío", reenvio: true },
  { k: 12, id: "207", status: "Pagado", origem: "lote_b (1).csv · reenvío", reenvio: true }
];

const andaresPredio = [
  { nome: "Sótano · Bronce", detalhe: "Originales, tal como llegaron", cor: "blue", icone: "lake" },
  { nome: "Planta baja · Plata", detalhe: "Datos limpios, un pedido por fila", cor: "mint", icone: "filter" },
  { nome: "Último piso · Oro", detalhe: "Números listos para decidir", cor: "gold", icone: "chart" }
];

const pedidosPredio = [
  { quem: "🥖 Doña Lu", pede: "¿Cuántos pedidos vendí el domingo? Solo quiero el número.", andar: 2,
    explica: "¡Último piso! El total listo, ya revisado, está en el piso de oro.",
    errado: { 0: "En el sótano están las fichas crudas, con copia y reembolso. Contar ahí daría 12 otra vez.", 1: "En la planta baja está la lista limpia, pero Doña Lu solo quiere el número. El total listo vive más arriba." } },
  { quem: "💰 Nina, de Finanzas", pede: "Quiero escuchar el audio original en que el cliente del #205 pidió la cancelación.", andar: 0,
    explica: "¡Sótano! El audio original sigue guardado en el piso de bronce, tal como llegó.",
    errado: { 1: "La planta baja tiene tablas limpias. Un audio original no se vuelve fila de tabla: queda guardado abajo.", 2: "El último piso solo tiene números resumidos. El audio original está en el piso de los archivos crudos." } },
  { quem: "🔎 Theo, analista", pede: "Necesito la lista de pedidos sin repeticiones, una fila por pedido, para cruzarla con el banco.", andar: 1,
    explica: "¡Planta baja! El piso de plata tiene los pedidos limpios, uno por fila: perfecto para cruzar.",
    errado: { 0: "En el sótano todavía hay copias del reenvío. Theo tendría que limpiar todo solo.", 2: "En el último piso solo hay totales. Theo necesita la lista, pedido por pedido." } },
  { quem: "🕵️ Auditoría", pede: "Muestre el archivo exactamente como la caja lo envió a las 11:00, con copia y todo.", andar: 0,
    explica: "¡Sótano! La auditoría quiere la prueba original, sin ningún tratamiento.",
    errado: { 1: "En la planta baja ya se quitaron las copias. La auditoría quiere el archivo intacto.", 2: "El último piso solo tiene números listos, nada de archivos originales." } },
  { quem: "📣 Bia, de Marketing", pede: "¿Cuál fue el total de ventas por hora? Es para el gráfico del cartel.", andar: 2,
    explica: "¡Último piso! Ventas por hora es un indicador listo, del piso de oro.",
    errado: { 0: "En el sótano Bia tendría que limpiar y sumar todo desde cero.", 1: "La planta baja tiene pedido por pedido. La suma por hora ya espera lista allá arriba." } },
  { quem: "🤖 Iara, científica de datos", pede: "Quiero los pedidos tratados, con fecha y producto, para entrenar un pronóstico de ventas.", andar: 1,
    explica: "¡Planta baja! Para entrenar un modelo, lo mejor es el detalle limpio del piso de plata.",
    errado: { 0: "Con datos crudos y repetidos, el pronóstico aprendería mal.", 2: "En el último piso los datos ya están resumidos: el modelo necesita el detalle." } }
];

const regraMudou = {
  quem: "⚠️ Aviso del ayuntamiento", pede: "La regla cambió: los pedidos de empleados ya no cuentan. ¿Desde qué piso parte el equipo para recalcular todo desde el principio?", andar: 0,
  explica: "¡Sótano! Como los originales están guardados, se pueden rehacer la planta baja y el último piso con la regla nueva, sin pedir ningún archivo otra vez.",
  errado: { 1: "La planta baja ya se limpió con la regla antigua. Para rehacer todo, empieza por los originales.", 2: "El último piso tiene números calculados con la regla antigua. Hay que volver al origen." }
};

const lojasFeira = [
  { nome: "Vitrina de Marketing", icone: "cursor", cor: "gold", tema: "campañas, canales y clics" },
  { nome: "Vitrina de Ventas", icone: "tag", cor: "peach", tema: "productos, pedidos y horarios" },
  { nome: "Vitrina de Finanzas", icone: "receipt", cor: "mint", tema: "pagos, reembolsos y montos" }
];

const filaLojas = [
  { quem: "📣 Bia, de Marketing", pergunta: "¿Qué campaña trajo más clientes al puesto?", loja: 0 },
  { quem: "📱 Caio, de redes sociales", pergunta: "¿Cuántas personas llegaron por el enlace de Instagram?", loja: 0 },
  { quem: "📊 Gui, de Marketing", pergunta: "¿Cuánto costó cada clic de la campaña?", loja: 0 },
  { quem: "🥖 Doña Lu", pergunta: "¿Qué pan se vendió más el domingo?", loja: 1 },
  { quem: "🧺 Don Zé, del puesto de al lado", pergunta: "¿Cuántos pedidos confirmó cada puesto?", loja: 1 },
  { quem: "⏰ Rafa, gerente de la feria", pergunta: "¿A qué hora tuvo la feria más pedidos?", loja: 1 },
  { quem: "💰 Nina, de Finanzas", pergunta: "¿Cuánto entró de verdad después de los reembolsos?", loja: 2 },
  { quem: "🧾 Contador de la feria", pergunta: "¿Qué pagos se devolvieron a los clientes?", loja: 2 }
];

const camposVitrine = [
  { nome: "id_pedido", certo: true, falta: "Sin el id_pedido, no se puede vincular cada pago con su pedido." },
  { nome: "monto pagado", certo: true, falta: "Sin el monto, no se puede sumar cuánto entró." },
  { nome: "estado del pago", certo: true, falta: "Sin el estado, el reembolso del #205 pasaría como pagado." },
  { nome: "fecha del pago", certo: true, falta: "Sin la fecha, no se puede separar el domingo de los otros días." },
  { nome: "foto del puesto", porque: "La foto del puesto no ayuda a revisar pagos." },
  { nome: "campaña de origen", porque: "Las campañas son asunto de la vitrina de Marketing." },
  { nome: "número completo de la tarjeta", porque: "El número completo de la tarjeta es un dato sensible. Finanzas no lo necesita para revisar." },
  { nome: "teléfono del cliente", porque: "El teléfono es un dato personal y no ayuda a revisar pagos. Menos exposición, menos riesgo." }
];

const bairrosFeira = [
  { nome: "Marketing", icone: "cursor", cor: "gold", cuida: "campañas y clics" },
  { nome: "Ventas", icone: "tag", cor: "peach", cuida: "pedidos y productos" },
  { nome: "Finanzas", icone: "receipt", cor: "mint", cuida: "pagos y reembolsos" },
  { nome: "Ayuntamiento", icone: "building", cor: "blue", cuida: "la fila central", central: true }
];

const chamadosBairros = [
  { texto: "El reembolso del #205 no aparece en la tabla de pagos.", bairro: 2 },
  { texto: "El monto del pago del #203 llegó sin los centavos.", bairro: 2 },
  { texto: "Nadie sabe a qué hora se actualiza la tabla de pagos.", bairro: 2 },
  { texto: "El pedido #208 tiene 3 panes, pero el cliente se llevó 2.", bairro: 1 },
  { texto: "El estado “entregado” desapareció de diez pedidos.", bairro: 1 },
  { texto: "La campaña “Pan calentito” no tiene canal de origen.", bairro: 0 },
  { texto: "Los clics de Instagram se están contando dos veces.", bairro: 0 }
];

const seloProduto = [
  { nome: "Dueño responsable", certo: true, falta: "Sin dueño, nadie responde cuando el reembolso desaparece." },
  { nome: "Descripción de cada campo", certo: true, falta: "Sin descripción, cada barrio entiende “estado” a su manera." },
  { nome: "Actualización acordada (todos los días a las 18:00)", certo: true, falta: "Sin actualización acordada, Ventas no sabe si el dato es de hoy." },
  { nome: "Clave común: id_pedido", certo: true, falta: "Sin la clave común, Ventas no logra cruzar pedidos con pagos." },
  { nome: "Camino para pedir acceso", certo: true, falta: "Sin un camino de acceso, quien necesita el dato se queda en la puerta." },
  { nome: "Logotipo colorido", porque: "Un logotipo bonito no hace que el dato sea más confiable." },
  { nome: "Copia enviada por correo cada semana", porque: "Las copias por correo se desactualizan y se esparcen sin control." },
  { nome: "Contraseña compartida en el grupo", porque: "Una contraseña compartida es una falla de seguridad, no un acceso acordado." }
];

const catalogoEstradas = [
  { id: "pagos_feria", dono: "Finanzas", atualizado: "hoy, 18:00", selo: "Certificado", seloOk: true, desc: "Pagos y reembolsos de la feria, uno por fila", certo: true },
  { id: "pagos_prueba", dono: "sin dueño", atualizado: "hace 3 meses", desc: "Datos inventados para probar el sistema", porque: "Son datos de prueba, sin dueño. Los números no son reales." },
  { id: "pagos_2023", dono: "Finanzas", atualizado: "hace 1 año", selo: "Descontinuado", desc: "Pagos del sistema antiguo", porque: "El letrero avisa: descontinuado y sin actualizar desde hace un año." },
  { id: "planilla_pgs_final.xlsx", dono: "sin dueño", atualizado: "desconocido", desc: "Copia hecha por alguien, sin descripción", porque: "Una copia sin dueño y sin fecha: nadie garantiza que esté bien." },
  { id: "pedidos_confirmados", dono: "Ventas", atualizado: "hoy, 18:00", selo: "Certificado", seloOk: true, desc: "Pedidos tratados de la estantería", porque: "Estos son los pedidos de Ventas, el otro lado del cruce. Buscamos los pagos." },
  { id: "campanas_feria", dono: "Marketing", atualizado: "ayer", desc: "Campañas y canales de difusión", porque: "Este letrero lleva a las campañas de Marketing." }
];

const credenciais = [
  { id: "visitante", nome: "Visitante de la feria", detalhe: "Sin registro", porque: "Barrera cerrada: un visitante no puede ver pagos. El letrero del catálogo muestra cómo pedir acceso a Finanzas." },
  { id: "robo", nome: "Robot de Marketing", detalhe: "Permiso solo para campañas", porque: "Barrera cerrada: el robot puede ver campañas, no pagos. Cada uno pasa solo por donde lo necesita." },
  { id: "marina", nome: "Marina, la guía", detalhe: "Acceso aprobado por Finanzas, dueño de los pagos", certo: true }
];

const chavesEncontro = [
  { nome: "id_pedido", certo: true },
  { nome: "nombre del cliente", porque: "Dos pedidos son de Ana, y quien paga no siempre es quien pidió: el #203 lo pagó Pedro." },
  { nome: "monto", porque: "El #203 y el #205 costaron R$ 18. Por el monto, los dos se confundirían." }
];

const feitosResumo = [
  { texto: "Guardó el reenvío sin borrar nada", parada: "lago" },
  { texto: "Sacó las copias y el reembolso de la cuenta", parada: "mercado" },
  { texto: "Permitió recalcular todo desde los originales", parada: "predio" },
  { texto: "Mostró a Finanzas solo los campos que importan", parada: "lojas" },
  { texto: "Le dio un dueño a los datos de pago", parada: "bairros" },
  { texto: "Encontró los pagos y habilitó el cruce con seguridad", parada: "estradas" }
];

const textosMissoes = {
  chuva: {
    titulo: "Atrapa los rastros del #205",
    objetivo: "Toca solo las gotas del pedido #205. Después, pon los rastros en el orden en que ocurrieron.",
    abertura: "¡Están cayendo las gotas! Lee el número en lo alto de cada una y atrapa solo las del #205.",
    pista: "El #205 se pagó y después se reembolsó: aparece en las fichas, pero no es una venta.",
    dicas: [
      "Cada gota muestra el número del pedido en lo alto. Deja pasar las que no son del #205.",
      "Son cuatro gotas del #205: un clic, un pago, un mensaje y un reembolso.",
      "Para ordenar, piensa en la vida real: elegir, pagar, arrepentirse y recibir el dinero de vuelta.",
      "¿La lluvia va muy rápido? Usa el botón “Pausar la lluvia”."
    ],
  },

  lago: {
    titulo: "Encuentra las entregas de la caja",
    objetivo: "Selecciona los 3 archivos que la caja de la feria envió este domingo.",
    abertura: "¡Cuántos archivos! Los nombres no ayudan mucho… ¿Qué tal encender las etiquetas?",
    pista: "La caja reenvió el #202 y el #207 cuando se cayó internet: esas fichas llegaron dos veces.",
    dicas: [
      "Enciende las etiquetas: muestran de dónde vino cada archivo y cuándo llegó.",
      "Busca la fuente “Caja de la feria” y la fecha “Este domingo”.",
      "Cuidado con el lote_c.csv: es de la caja, pero de otro día.",
      "En el lago, nada se borra ni se corrige. Limpiar los datos es trabajo de la siguiente parada."
    ],
  },

  mercado: {
    titulo: "La cinta de tratamiento",
    objetivo: "Las 12 fichas pasan una a una. Decide: ¿estantería o fuera de la cuenta?",
    abertura: "¡Cinta encendida! Recuerda las pistas: hubo un reembolso y un reenvío.",
    pista: "Regla de la estantería: pedido pagado, sin reembolso y contado una vez. Resultado: 9 pedidos.",
    dicas: [
      "Mira el estado de la ficha: reembolsado quiere decir que el dinero volvió.",
      "Antes de mandarla a la estantería, revisa si ese número ya está ahí.",
      "Las fichas que vinieron del reenvío son copias de pedidos que tal vez ya estén en la estantería."
    ],
  },

  predio: {
    titulo: "El ascensor del Lakehouse",
    objetivo: "Lee el pedido de cada persona y lleva el ascensor al piso correcto.",
    abertura: "¡Primera persona en la recepción! Recuerda: en el sótano están los originales, en la planta baja los datos limpios y en el último piso los números listos. ¿A qué piso va?",
    pista: "Los originales siguen en el sótano: cualquier número se puede revisar y recalcular sin pedir nada otra vez.",
    dicas: [
      "Quien quiere un número listo va al último piso (oro).",
      "Quien necesita una lista limpia, fila por fila, se queda en la planta baja (plata).",
      "Quien quiere la prueba original, tal como llegó, baja al sótano (bronce)."
    ],
  },

  lojas: {
    titulo: "Mostrador de las vitrinas",
    objetivo: "Manda a cada persona de la fila a la vitrina correcta. Después, arma la vitrina de Finanzas.",
    abertura: "¡Hay fila en el mostrador! Lee la pregunta de cada persona y elige la vitrina que la responde.",
    pista: "El panel de Doña Lu leía las fichas crudas, directo del lago. La vitrina correcta muestra los pedidos ya tratados: 9.",
    dicas: [
      "¿Campaña, canal o clic? Vitrina de Marketing.",
      "¿Producto, pedido u horario de venta? Vitrina de Ventas.",
      "¿Dinero, pago o reembolso? Vitrina de Finanzas.",
      "En la vitrina de Finanzas solo entra lo que ayuda a revisar pagos. Los datos sensibles quedan fuera."
    ],
  },

  bairros: {
    titulo: "Central de incidencias",
    objetivo: "Envía cada problema al barrio que cuida ese dato. Después, sella el producto de datos de Finanzas.",
    abertura: "¡Llegó la primera incidencia! ¿Quién conoce ese dato mejor que nadie?",
    pista: "El reembolso es de Finanzas: cuida los pagos y avisa a Ventas por el mismo id_pedido.",
    dicas: [
      "Pregunta: ¿qué equipo produce ese dato en el día a día?",
      "El ayuntamiento es la fila antigua. En el Mesh, la incidencia va directo a quien la cuida.",
      "Un producto de datos tiene dueño, descripción, actualización acordada, clave común y camino de acceso."
    ],
  },

  estradas: {
    titulo: "Ruta hasta los pagos",
    objetivo: "Encuentra los pagos en el catálogo, pasa la barrera y elige la columna que une pedidos y pagos.",
    abertura: "Primer letrero: el catálogo. Escribe lo que buscamos o elige de la lista.",
    pista: "Con catálogo, acceso autorizado y la clave id_pedido, pedidos y pagos se encuentran: 9 ventas confirmadas.",
    dicas: [
      "Busca un letrero con dueño, actualización reciente y sello de certificado.",
      "La barrera solo se abre para quien tiene permiso para ver pagos.",
      "La columna del cruce tiene que apuntar a un solo pedido, sin confusión."
    ],
  },

  resumo: {
    titulo: "El veredicto",
    objetivo: "Arma la cuenta que explica el misterio. Después, di qué lugar de la ciudad ayudó en cada parte.",
    abertura: "¡Vamos, detective! Usa el cuaderno de pistas para armar la cuenta.",
    dicas: [
      "Copias: ¿cuántas fichas llegaron dos veces en el reenvío? Mira la pista del lago.",
      "Reembolsos: ¿cuántos pedidos tuvieron el dinero devuelto? Mira la pista de la lluvia.",
      "En la segunda parte, recuerda el truco: el lago guarda, el Warehouse revisa, el Lakehouse junta los dos, el Mart recorta, el Mesh da dueño y el Fabric conecta."
    ],
  }
};
