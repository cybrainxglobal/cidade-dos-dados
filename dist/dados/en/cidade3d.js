// 3D City: place names and the text of each stop on the routes (English).
// The order and number must match cidade3d.js: only translate the texts.

const textos3D = {
  lugares: {
    feira: ["Dona Lu's stall", ""],
    nuvem: ["Rain of data", "events and files"],
    lago: ["Lake", "Data Lake"],
    esteira: ["Conveyor belt", "ETL"],
    mercado: ["Supermarket", "Data Warehouse"],
    predio: ["Building", "Lakehouse"],
    lojas: ["Shops", "Data Marts"],
    bairros: ["Neighborhoods", "Data Mesh"],
    estradas: ["Roads", "Data Fabric"],
    antena: ["Antenna", "website and app"]
  },
  detalhes: [
    "Gold · ready",
    "Silver · clean",
    "Bronze · original",
    "Marketing",
    "Sales",
    "Finance",
    "Sales neighborhood",
    "Finance neighborhood",
    "Marketing neighborhood",
    "Signpost · catalog",
    "Gate · permission"
  ],
  // Text shown above the stall, before and after solving the mystery.
  painelFeira: ["dashboard: 12 orders?", "dashboard: 9 orders ✓"],
  rotas: {
    lote: {
      nome: "Register batch",
      sub: "Classic ETL: the register's file goes to the lake, through the conveyor belt, up to the shelf and on to the shop windows.",
      etapas: [
        { titulo: "The register sends the batch", onde: "Dona Lu's stall",
          texto: "At the end of the morning, the market's register sends a file with Sunday's 12 tickets. Some came in twice: the internet dropped and the register resent them.",
          ms: "A Copy data activity, in a Data Factory pipeline, fetches the file." },
        { titulo: "The original is kept", onde: "Lake · Data Lake",
          texto: "The file lands in the lake just as it arrived, labeled with source and date. Nobody fixes the original: it's the evidence.",
          ms: "OneLake or Azure Data Lake Storage, in the bronze layer folder." },
        { titulo: "The conveyor belt checks ticket by ticket", onde: "Conveyor belt · ETL",
          texto: "The tickets pass one by one through the inspection arch. The 2 copies from the resend (#202 and #207) and the refunded order (#205) drop into the red box: they're left out of the count.",
          ms: "A Dataflow Gen2 or a notebook inside the Data Factory pipeline." },
        { titulo: "9 orders on the shelf", onde: "Supermarket · Data Warehouse",
          texto: "Only what went through the conveyor belt goes up on the shelf: one row per confirmed order, with the rule applied.",
          ms: "A fact_orders table in Fabric Warehouse, loaded with T-SQL." },
        { titulo: "Each area sees its own slice", onde: "Finance's shop window · Data Mart",
          texto: "Finance gets only payments and refunds, without the customers' phone numbers.",
          ms: "SQL views and a semantic model with only what Finance uses." },
        { titulo: "The dashboard now shows 9", onde: "Dona Lu's dashboard · Power BI",
          texto: "The dashboard now reads the shelf, not the raw tickets. Mystery solved: Finance was right, there were 9 orders.",
          ms: "A Power BI report, refreshed by the pipeline's last activity." }
      ]
    },
    clique: {
      nome: "Real-time click",
      sub: "Streaming in the Lakehouse: each click flies to the building and climbs from bronze to gold.",
      etapas: [
        { titulo: "Each click becomes an event", onde: "Antenna · website and app",
          texto: "Visitors to the online store generate events all the time: viewed the bread, added it to the cart, paid. They fly straight in, without waiting to gather a batch.",
          ms: "Fabric Eventstream (or Azure Event Hubs) receiving the stream." },
        { titulo: "Bronze: the event as it arrived", onde: "Bronze basement · Lakehouse",
          texto: "The event is saved raw, in a bronze layer table. If the rule changes, everything can be recalculated from here.",
          ms: "A Delta table in a Fabric Lakehouse, stored in OneLake." },
        { titulo: "Silver: clean and with no repeats", onde: "Silver ground floor · Lakehouse",
          texto: "A notebook removes repeated events, converts the time from UTC to Brasília time and links each click to the customer.",
          ms: "A Spark notebook (PySpark) scheduled in a pipeline." },
        { titulo: "Gold: ready-made numbers", onde: "Gold top floor · Lakehouse",
          texto: "The top floor holds the summaries: sales per hour, conversion funnel and most viewed products.",
          ms: "Aggregated Delta tables, ready for Power BI." },
        { titulo: "Sales follows along live", onde: "Sales neighborhood",
          texto: "The Sales team opens the dashboard and sees the last hour's activity, read straight from the top floor, with no copy.",
          ms: "Power BI in Direct Lake mode reading the gold layer." }
      ]
    },
    produto: {
      nome: "Data product",
      sub: "Mesh + Fabric: the owner publishes, the signpost shows, the gate lets through and the intersection joins, with no copy.",
      etapas: [
        { titulo: "The owner publishes the product", onde: "Finance neighborhood · Data Mesh",
          texto: "The Finance neighborhood owns the payments. It publishes the table with a description, a contact and a certified badge.",
          ms: "The Finance domain workspace, with the “Certified” badge in the OneLake catalog." },
        { titulo: "The signpost shows where it is", onde: "Signpost · catalog",
          texto: "Marina searches for “payments” in the catalog and finds out where the table lives, who looks after it and when it was refreshed.",
          ms: "OneLake catalog or Microsoft Purview." },
        { titulo: "The gate checks access", onde: "Gate · permission",
          texto: "The gate only opens because the owner approved Marina's access. Without approval, the data doesn't get through.",
          ms: "Workspace and OneLake permissions, with sign-in through Microsoft Entra ID." },
        { titulo: "Orders and payments meet", onde: "Intersection · Data Fabric",
          texto: "At the intersection, the orders (orange, coming from the supermarket) and the payments (green) are joined by order_id, without anyone copying the tables.",
          ms: "OneLake shortcuts and a query on the SQL endpoint." },
        { titulo: "A reliable answer: 9 sales", onde: "Sales shop window",
          texto: "The result reaches the Sales shop window: 9 confirmed sales, with lineage showing where each number came from.",
          ms: "A Power BI report, with lineage visible in Fabric." }
      ]
    }
  }
};
