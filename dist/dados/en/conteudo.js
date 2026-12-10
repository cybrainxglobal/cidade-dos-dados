// Tour stops and real-world scenarios (English). Same structure and ids as dados/pt/conteudo.js.
const paradas = [
  {
    id: "chuva", icon: "rain", color: "blue", titulo: "It rains data every day", lugar: "The data rain",
    guia: "Remember the mystery? Dona Lu's dashboard counted 12 orders and Finance only 9. It all starts here: every click, payment or message at the market becomes a drop of data. Our first suspect is order #205. Catch only the drops that talk about it.",
    explicacao: "A single order leaves traces in different places: the website records the click, the bank records the payment and WhatsApp keeps the customer's message. Each trace tells a piece of the story. Together, they show what really happened.",
    macete: "Everything that happens leaves a drop. A single order wets several places: the website, the bank and WhatsApp.", pergunta: "Where did this event leave a trace?",
    fundo: "Volume is the amount of data. Variety is the mix of formats, like text, photos and tables. Velocity is the pace at which data arrives. A single order can show up in several systems, and each trace tells part of the story."
  },
  {
    id: "lago", icon: "lake", color: "blue", termo: "Data Lake", titulo: "The lake", lugar: "Lake",
    guia: "All this rain flows into the lake. Here, files stay exactly as they arrived, including the ones Dona Lu's cash register sent. The catch is that they're mixed up with lots of other stuff. Can you help me find this Sunday's cash register files?",
    explicacao: "A Data Lake stores data of every kind (spreadsheets, photos, audio, system files) without changing anything. That's great for investigating later. But without labels like source and date (the metadata), finding the right file becomes a treasure hunt.",
    macete: "The LAKE is an evidence archive: everything goes in as it arrived, labeled with source and date. Nobody fixes the original.", pergunta: "Will I need the original to double-check later?",
    fundo: "Keeping the original helps you investigate mismatches and redo analyses when a rule changes. A lake can have organized areas, a catalog describing the files, and permissions. Without that care, finding and making sense of the data gets hard.",
    x: 19, y: 36, ferramentas: [
      ["Microsoft", "OneLake", "It's the single lake of Microsoft Fabric: one place to store the company's files and tables, organized by team.", "Store the market's original photos and files to look at later.", "Organize files by source and date. Control who has access.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview/"],
      ["Google Cloud", "Cloud Storage", "Stores files of any kind in big cloud “folders” called buckets.", "Keep the market's spreadsheets and photos in areas labeled by source.", "Storage keeps the files. The rule for finding confirmed orders comes in the processing step.", "https://docs.cloud.google.com/storage/docs/introduction"],
      ["AWS", "Amazon S3", "Stores files of any kind in buckets (big cloud folders). It's the foundation of many data lakes.", "Receive payment files, click logs and photos in their original formats.", "Combine storage with access rules, descriptive names and a catalog when you need to find the data.", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"]
    ]
  },
  {
    id: "mercado", icon: "warehouse", color: "peach", termo: "Data Warehouse", titulo: "The supermarket", lugar: "Supermarket",
    guia: "The cash register tickets have reached the supermarket. Here, nothing goes on the shelf without being checked. They'll go down the conveyor belt one by one and you decide what counts. Remember the clues about #205 and the resend!",
    explicacao: "In a Data Warehouse, data is processed before it goes on the shelf: we remove duplicate copies, apply rules (like “a refund is not a sale”) and organize everything into tables ready for reports. This path is called ETL: extract, transform and load.",
    macete: "The WAREHOUSE is a checked shelf: only what went through the conveyor belt goes up, with no copies and the rule applied.", pergunta: "Has this number already been checked against a rule that applies to everyone?",
    fundo: "Preparation can happen before the data is loaded (ETL) or after it lands on the platform (ELT). Either way, the city needs to define what “confirmed” means, check the data and record how it got to the total.",
    x: 50, y: 24, ferramentas: [
      ["Microsoft", "Fabric Warehouse", "Organizes data into tables for queries and reports. Data Factory in Fabric can move and prepare the data.", "Bring orders and payments together in tables to calculate sales per day.", "Agree on a common confirmation rule and remember that Data Factory is the processing conveyor belt.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "BigQuery", "It's a cloud data warehouse: it answers questions about huge tables without the team having to manage servers.", "Match payments with orders and calculate the daily total with a question in SQL, a language for querying tables.", "Document the difference between an order placed, paid and confirmed.", "https://docs.cloud.google.com/bigquery/docs/introduction"],
      ["AWS", "Amazon Redshift", "It's AWS's data warehouse: it stores organized tables and answers questions written in SQL, the query language.", "Group sales by week, product and store from organized tables.", "Keep identifiers and dates consistent so you can join tables with confidence.", "https://docs.aws.amazon.com/redshift/latest/dg/welcome.html"]
    ]
  },
  {
    id: "predio", icon: "building", color: "mint", termo: "Lakehouse", titulo: "The same building", lugar: "Same building",
    guia: "In this building, the lake and the supermarket live together. The originals are in the basement, the clean data on the ground floor and the ready-made numbers on the top floor. Each person at the market needs a different floor: take the elevator there.",
    explicacao: "A Lakehouse combines the flexibility of the lake with the organization of the warehouse on a single foundation. Many teams split the building into three layers: bronze (original), silver (clean) and gold (ready for decisions). Since the original stays in the basement, you can recalculate everything when a rule changes.",
    macete: "LAKE + HOUSE: the lake in the basement and the supermarket upstairs, in the same building. Bronze keeps, silver cleans, gold answers.", pergunta: "Do I need the original and the ready-made number in the same place?",
    fundo: "The building stands for a single technical foundation used by everyone. Original files live alongside tables in formats like Delta or Iceberg, which work like an index: they say which files make up each table, so several tools can read and update the data. Preparation and permissions still exist.",
    x: 81, y: 17, ferramentas: [
      ["Microsoft", "Fabric Lakehouse", "Stores files and tables side by side in OneLake (the tables use the Delta format), with tools to process and query the data.", "Keep the original tickets and provide a table of confirmed orders in the same environment.", "The team still has to set up the processing and decide who can open each layer.", "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview"],
      ["Google Cloud", "Lakehouse + BigQuery", "Google's Lakehouse stores tables in an open format, Apache Iceberg, which many tools can read, BigQuery included.", "Keep files and open tables on an integrated foundation, with BigQuery querying the prepared orders.", "Iceberg works like an index: it says which files make up the table, so tools can read everything as a single table.", "https://docs.cloud.google.com/lakehouse/docs/introduction"],
      ["AWS", "Amazon SageMaker Lakehouse", "Brings the lake (Amazon S3) and the warehouse (Amazon Redshift) together on one foundation. Query tools like Athena read the tables right there.", "Keep the market's files in S3 and query the organized orders in Iceberg tables.", "A catalog and permissions help connect the query tool to the right data.", "https://docs.aws.amazon.com/sagemaker-lakehouse-architecture/latest/userguide/lakehouse-s3-tables-integration.html"]
    ]
  },
  {
    id: "lojas", icon: "shop", color: "gold", termo: "Data Marts", titulo: "The specialty shops", lugar: "Specialty shops",
    guia: "The shelf is all set, with 9 orders. But each area of the market only wants to see its own part. That's what the specialty shops are for. There's a line at the counter: send each person to the shop window that answers their question.",
    explicacao: "A Data Mart is a shop window with the slice of data an audience needs: Marketing sees campaigns, Sales sees products and Finance sees payments. A good shop window shows only the useful fields and leaves out sensitive data, like phone or card numbers.",
    macete: "A MART is one area's shop window: it shows only what that audience uses and keeps sensitive data in the stockroom.", pergunta: "Who is this slice for?",
    fundo: "A mart can be a set of tables or views, which are saved queries presented as tables. Its slice can come from a Warehouse or a Lakehouse. Sharing the definitions of the numbers helps keep the shop windows consistent.",
    x: 38, y: 65, ferramentas: [
      ["Microsoft", "Views in Fabric Warehouse", "A view is a saved query that looks like a table: it shows an audience only the rows and columns it needs. A Power BI report can display that slice.", "Give Marketing a view with campaigns and orders by channel, with the fields the team finds useful.", "The organized slice is the mart. The chart is just a way to visualize its data.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "Authorized views in BigQuery", "Show an audience the result of a query without opening the original table to them.", "Show Finance the totals by payment method and limit exposure of other details.", "Set the view's permissions and pick the fields the audience really needs.", "https://docs.cloud.google.com/bigquery/docs/authorized-views"],
      ["AWS", "Views in Amazon Redshift", "A view presents the result of a saved query. It can offer a specific set of rows and columns.", "Give the Sales team a shop window with confirmed orders by product.", "Review the view's permissions and the definitions of the numbers it shows.", "https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html"]
    ]
  },
  {
    id: "bairros", icon: "people", color: "violet", termo: "Data Mesh", titulo: "The neighborhoods", lugar: "Neighborhoods",
    guia: "One thing is still missing: who makes sure the #205 refund reaches everyone? Before, every data problem went into City Hall's queue and took weeks. Now each neighborhood takes care of its own data. Send each ticket to the neighborhood that looks after that data.",
    explicacao: "In a Data Mesh, each business area looks after the data it knows best and delivers it as a product: with an owner, a description, an agreed update schedule and an easy way to request access. The city keeps common rules, like using the same order_id in every neighborhood.",
    macete: "MESH means a net: a network of neighborhoods. Whoever knows the data owns it and delivers it as a product, with a description and a contact.", pergunta: "Who owns this data?",
    fundo: "Neighborhood is a way of saying business domain, like Finance. Treating data as a product means having someone responsible, an audience, documentation and a commitment to keep it updated. A self-service platform and shared agreements help the teams work together.",
    x: 82, y: 62, ferramentas: [
      ["Microsoft", "Domains in Microsoft Fabric", "Group data work by business area (Sales, Finance…) and let each area manage part of its own rules.", "Organize the Finance, Sales and Marketing areas and identify who answers for each data product.", "The domain in the software supports the organization. The team still owns quality and support.", "https://learn.microsoft.com/en-us/fabric/governance/domains"],
      ["Google Cloud", "Data products in Knowledge Catalog", "Helps each team publish its data as a product, with a description and usage rules. It used to be called Dataplex Universal Catalog.", "Finance publishes the payments with an owner, an update frequency and a way to request access.", "Agree on responsibilities and standards between teams before sharing the products.", "https://docs.cloud.google.com/knowledge-catalog/docs/build-a-data-mesh-quickstart"],
      ["AWS", "Data products in SageMaker Unified Studio", "Each team can bundle its datasets, describe them and publish them in the catalog for other areas to find.", "The Sales neighborhood publishes its confirmed orders with a description, a contact and an access request.", "Quality, updates and the definition of a confirmed order remain the team's responsibility.", "https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-products.html"]
    ]
  },
  {
    id: "estradas", icon: "route", color: "rose", termo: "Data Fabric", titulo: "The smart roads", lugar: "Smart roads",
    guia: "Last clue! We need to bring Sales' orders together with Finance's payments, without copying everything into one place. The smart roads have signposts to find the data, gates that check who can pass and crossroads where the data meets. Shall we?",
    explicacao: "Data Fabric is a way to connect data scattered across the company. The roads are the connections between systems. The catalog works like the signposts: it tells you where each piece of data is, who looks after it and when it was updated. Permissions are the gates. And at the crossroads, data from different places meets without needing copies.",
    macete: "FABRIC means woven cloth: the roads stitch the city together. Signposts (catalog) show where the data is, gates (permissions) check who gets through and, at the crossroads, data meets without leaving its place.", pergunta: "How do I find and access this data without making another copy?",
    fundo: "Metadata is the information on the signposts, like location, owner and last update. Lineage is the map of where the data came from and where it went. A catalog, permissions and connections can support a Data Mesh in the same company: the neighborhoods look after the data, the roads connect it. Heads up: Microsoft Fabric is the name of a Microsoft product, not the Data Fabric concept.",
    x: 62, y: 51, ferramentas: [
      ["Microsoft", "OneLake Catalog and shortcuts", "The catalog is the signpost: it helps you find data and see who looks after it. Shortcuts work like a link: they point to data that stays where it is.", "Find the market's table in the catalog and use a shortcut to a file hosted in a compatible location.", "The reference points the way. Access depends on the configured credentials and permissions.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts"],
      ["Google Cloud", "Knowledge Catalog", "Brings together the description, owner and rules of each dataset, so you can find and understand the data before using it.", "Search for “confirmed payments”, locate the table in BigQuery and check its description and owner.", "The catalog guides the search. Querying and access control use the connected services.", "https://docs.cloud.google.com/knowledge-catalog/docs"],
      ["AWS", "AWS Glue Data Catalog + Lake Formation", "The Glue Data Catalog is the signpost: it records where each table lives. Lake Formation is the gate: it decides who can see what, including in Athena queries.", "The guide finds the payments in the catalog and uses Athena to access the tables authorized for her role.", "The catalog, the query tool and authorization each solve a different part of the journey.", "https://docs.aws.amazon.com/lake-formation/latest/dg/service-integrations.html"]
    ]
  },
  {
    id: "resumo", icon: "check", color: "mint", titulo: "Verdict time", lugar: "Trip summary",
    guia: "You have the clues in your hands. Now it's up to you: explain to Dona Lu why the dashboard said 12 orders and Finance said 9.",
    explicacao: "The lake kept everything as it arrived. The supermarket processed and counted. The building kept originals and ready-made numbers side by side. The shops showed each area its own part, the neighborhoods gave each piece of data an owner and the roads connected everything securely.",
    macete: "Lake keeps. Warehouse checks. Lakehouse joins the two. Mart slices. Mesh gives an owner. Fabric connects.", pergunta: "What's my problem: keeping, checking, slicing, giving an owner or connecting?",
    fundo: "This city illustrates six ideas that can coexist. An organization can publish a mart from a Lakehouse, make Sales responsible for it and use Data Fabric practices so other areas can find it with the right access."
  }
];


// Each scenario: fixed id (used in the URL and progress), real problem, flow (diagram boxes),
// arrows (what travels from one box to the next), places (each box's role in the city:
// chuva = source, esteira = processing, uso = who uses the answer, or a concept), city
// (how each concept shows up in the case) and fora (what this case doesn't need).
const cenarios = [
  { id: "chamados", titulo: "Maintenance tickets", icon: "people", cor: "violet", tema: "Operations", tags: ["Power Apps", "Dataverse", "Power BI"],
    problema: "The building manager doesn't know which buildings take longest to get repairs done.",
    fluxo: [["Resident", "opens the ticket in Power Apps", "people"], ["Dataverse", "stores ticket, building and technician", "table"], ["Prep routine", "standardizes and calculates turnaround times", "filter"], ["Power BI", "shows the average time per building", "chart"]],
    setas: ["description + photo", "linked records", "ready table"],
    lugares: [["chuva","where the ticket is born"],["chuva","system that records it"],["esteira","processes before the shelf"],["lojas","the manager's shop window"]],
    cidade: [["mercado","The prep routine is the supermarket's conveyor belt: it gathers the history, standardizes the categories and calculates each ticket's turnaround time. The result is a checked table, ready to query."],["lojas","The manager's dashboard is a shop window: it shows only the average time per building, with no description, photo or resident name."]],
    fora: "A Data Lake would only come in if the original ticket photos had to be kept for checking.",
    percurso: [
    ["Record", "The resident opens a ticket in Power Apps and sends a description and a photo. Dataverse stores the ticket and links the record to the building and the technician."],
    ["Prepare", "A routine gathers the history, standardizes the categories and calculates the time between opening and closing. The originals can be kept in a lake if there's a reason to look at them."],
    ["Use", "Power BI shows the average service time per building. Operations fixes a ticket's status in the source system."]
  ], macete: "Power Apps is the counter, Dataverse is the filing cabinet and Power BI is the manager's shop window. Between the cabinet and the window, the conveyor belt calculates the turnaround times.", url: "https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/dataverse-canvas-app" },
  { id: "reservas", titulo: "Booking the building's party room", icon: "table", cor: "mint", tema: "Operations", tags: ["Microsoft Lists", "SharePoint", "Power Apps"],
    problema: "Double bookings and forgotten cancellations cause fights over the party room.",
    fluxo: [["Resident", "picks room and date on the form", "people"], ["Power Apps", "checks for time conflicts", "check"], ["SharePoint list", "one row per booking", "table"], ["Management", "sees occupancy by day", "chart"]],
    setas: ["booking request", "valid booking", "confirmed rows"],
    lugares: [["chuva","where the request is born"],["esteira","rule at the entrance"],["mercado","simple shelf"],["uso","plans the room"]],
    cidade: [["mercado","The supermarket idea shows up in miniature: a booking only goes into the list after it's checked (no time conflict) and each row has an identifier. To measure occupancy, cancellations are left out, like the refund at the market."]],
    fora: "Lake, Lakehouse, Mesh and Fabric: it's a small, single-area case. A well-checked list does the job. Not every problem needs the whole city.",
    percurso: [
    ["Record", "The front desk uses a SharePoint list with one row per booking. Power Apps can provide a form to pick the room and the date."],
    ["Prepare", "Use one identifier per booking. Check for time conflicts and take cancellations into account before calculating occupancy."],
    ["Use", "Management checks occupancy by day and the busiest time slots. For a simple case, a list can be enough for day-to-day control."]
  ], macete: "Checking at the door prevents fights at the party: a booking only goes on the list if the time slot is free.", url: "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/sharepoint-list-integration-overview" },
  { id: "estoque", titulo: "Inventory in SharePoint spreadsheets", icon: "table", cor: "gold", tema: "Files", tags: ["XLSX", "CSV", "SharePoint", "Power Query"],
    problema: "Each supplier sends spreadsheets in a different format, and the bakery buys too much or too little flour.",
    fluxo: [["Files", "inventory.xlsx and deliveries.csv", "table"], ["SharePoint folder", "stores the files received", "lake"], ["Power Query", "standardizes codes, dates and units", "filter"], ["Restock list", "what to buy tomorrow", "check"]],
    setas: ["daily upload", "raw files", "standardized table"],
    lugares: [["chuva","each supplier in its own format"],["lago","originals, untouched"],["esteira","puts everything on the same scale"],["uso","decides what to buy"]],
    cidade: [["lago","The SharePoint folder plays the role of a small lake: it keeps inventory.xlsx and deliveries.csv exactly as they arrived, with name and date. If a calculation goes wrong, the original is there."],["esteira","Power Query is the conveyor belt: it converts codes, dates and units to the same scale. Only then can the standardized table be compared."]],
    fora: "Data Marts: only the bakery uses this list. If Purchasing and Finance wanted different slices, each would get its own shop window.",
    percurso: [
    ["Receive", "The bakery publishes inventory.xlsx to a SharePoint library. The supplier drops deliveries.csv into the inbox folder."],
    ["Prepare", "Power Query can read the files. Standardize product codes, dates and units. Keep boxes separate from kilos and preserve leading zeros in the codes."],
    ["Use", "An organized table matches stock levels with expected deliveries to show which supplies need restocking."]
  ], macete: "Raw files stay in the lake; the shopping list only comes out after the conveyor belt. Boxes and kilos don't add up.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder" },
  { id: "entregas", titulo: "Delivery tracking", icon: "route", cor: "blue", tema: "Integration", tags: ["REST API", "JSON", "Data Factory"],
    problema: "Customers call asking about their delivery and the store doesn't know where the package is.",
    fluxo: [["Carrier API", "responds in JSON", "route"], ["Data Factory", "fetches every page and logs failures", "truck"], ["Lake", "keeps the original response", "lake"], ["Logistics dashboard", "shows delays and the latest update", "chart"]],
    setas: ["JSON responses", "original copy", "processed events"],
    lugares: [["chuva","external source"],["esteira","brings the data from the source"],["lago","proof of what the API said"],["lojas","Logistics' shop window"]],
    cidade: [["lago","The Lake keeps each response from the carrier as it arrived. If a customer complains, you can check what the API said at that moment."],["esteira","Data Factory is the conveyor belt: it fetches every page, logs the failures and, afterwards, the statuses are standardized before reaching the dashboard."],["lojas","The Logistics dashboard is the team's shop window: delays and the latest update, without the whole JSON."]],
    fora: "Data Fabric: here the response is copied into the Lake. If the dashboard queried the API on the spot, without keeping a copy, that would be the roads' way.",
    percurso: [
    ["Receive", "The store queries the carrier's external API. Each JSON response can carry the tracking code, time and delivery status."],
    ["Prepare", "The integration reads every page of the API response, logs failures, standardizes statuses (like “DELIVERED” and “delivered”) and links each event to the order through the tracking code."],
    ["Use", "The Logistics team spots delays and shows the latest update. The original response can stay in a Lake for checking."]
  ], macete: "The API is the service window and JSON is the slip it hands back. Keep the original slip in the lake before summarizing.", url: "https://learn.microsoft.com/en-us/azure/data-factory/connector-rest" },
  { id: "cafeteria", titulo: "A coffee shop's cash register", icon: "receipt", cor: "peach", tema: "Operations", tags: ["SQL Server", "Database", "Warehouse"],
    problema: "The manager wants to compare shifts, but heavy queries on the register slow the system down at rush hour.",
    fluxo: [["Register", "records every sale (SQL Server)", "receipt"], ["Nightly load", "copies, checks and fixes dates", "truck"], ["Warehouse", "history ready to compare", "warehouse"], ["Manager", "revenue per shift", "chart"]],
    setas: ["the day's sales", "checked data", "queries"],
    lugares: [["chuva","where the sale is born"],["esteira","processes outside rush hour"],["mercado","the history shelf"],["uso","compares shifts"]],
    cidade: [["mercado","It's the full supermarket: the nightly load is the conveyor belt (it copies and checks dates and returns) and the Warehouse is the shelf. The manager compares months of sales without freezing the register."]],
    fora: "Data Lake: the register already delivers organized tables. If the original receipts had to be kept for auditing, that's when the lake would come in.",
    percurso: [
    ["Record", "The register system writes each sale and its items to tables in an operational database, like SQL Server."],
    ["Prepare", "A routine moves the sales to the analytics environment, fixes the dates and accounts for returns without mixing up sales and items."],
    ["Use", "The manager checks revenue history per shift in the Warehouse. The register keeps recording the day's purchases."]
  ], macete: "The register writes it down, the warehouse compares. Heavy questions go to the shelf, never to the register at rush hour.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sql-server" },
  { id: "biblioteca", titulo: "The library's satisfaction survey", icon: "chat", cor: "violet", tema: "Privacy", tags: ["Microsoft Forms", "Power Automate", "Lists"],
    problema: "The library gets ratings but doesn't know which shift has worse service — and some comments include personal data.",
    fluxo: [["Visitor", "answers in Microsoft Forms", "people"], ["Power Automate", "passes each response along", "route"], ["List", "one row per response, with an ID", "table"], ["Service dashboard", "rating per shift, no personal data", "chart"]],
    setas: ["response submitted", "required fields", "aggregated ratings"],
    lugares: [["chuva","where the response is born"],["esteira","carries only the useful fields"],["mercado","simple shelf"],["lojas","Service team's shop window"]],
    cidade: [["mercado","Power Automate is the conveyor belt and the list is the shelf: each response becomes a row with an ID, and the team agrees on how to count people who answered twice."],["lojas","The Service dashboard is the shop window: rating per shift, with no names and no comments that identify anyone."],["estradas","The roads' gate: comments with personal data only open for the authorized team."]],
    percurso: [
    ["Receive", "Visitors rate the service on a form. Power Automate can pick up the responses after each submission."],
    ["Prepare", "The flow writes the required fields to a list along with the response ID. The team decides how to count repeat submissions from the same person."],
    ["Use", "A Service slice shows the rating per shift. Comments that identify visitors are available only to the authorized team."]
  ], macete: "Forms collects, Automate carries, the list keeps and the dashboard shows. A comment with a name goes through the gate.", url: "https://learn.microsoft.com/en-us/power-automate/forms/overview" },
  { id: "prazos", titulo: "Repair shop deadline dashboard", icon: "chart", cor: "mint", tema: "Analytics", tags: ["Power BI", "Semantic model", "Data Mart"],
    problema: "Each report calculated “delivered on time” its own way and nobody trusted the numbers.",
    fluxo: [["Work orders", "promised dates and deliveries", "receipt"], ["Data Mart", "the Service team's tables", "shop"], ["Semantic model", "a single “on time” rule", "filter"], ["Reports", "late repair shops by region", "chart"]],
    setas: ["prepared tables", "slice data", "shared measure"],
    lugares: [["mercado","shelf: prepared tables"],["lojas","Service team's shop window"],["bairros","rule with an owner"],["uso","acts on late repair shops"]],
    cidade: [["mercado","Work orders come from tables that are already prepared and checked: the supermarket shelf."],["lojas","The Data Mart is the Service team's shop window: only orders, deadlines and repair shops, the slice this team uses."],["bairros","Service is the neighborhood that owns the “delivered on time” rule. With one owner and one definition, every report counts the same way."]],
    percurso: [
    ["Receive", "Work orders and deadlines come from tables prepared and gathered for the Service team."],
    ["Prepare", "In the Power BI semantic model, the team defines what “delivered on time” means and applies the same definition to every report."],
    ["Use", "The report shows which repair shops were most late this month. The manager filters by region and checks the refresh date."]
  ], macete: "One ruler for everyone: the rule's owner defines “on time” once and every report uses the same one.", url: "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-reports-overview" },
  { id: "paes", titulo: "How much bread to bake tomorrow?", icon: "bread", cor: "gold", tema: "Analytics", tags: ["SAS Viya", "SAS Visual Forecasting", "Sales history"],
    problema: "There's leftover bread in the morning and not enough in the afternoon. The bakery wants to bake the right amount.",
    fluxo: [["History", "sales by hour, holidays and sell-outs", "table"], ["SAS Viya", "trains and tests the forecast", "chart"], ["Forecast", "estimated loaves per day", "bulb"], ["Production", "adjusts the oven and measures the error", "bread"]],
    setas: ["organized data", "tested model", "suggested quantity"],
    lugares: [["mercado","the history shelf"],["uso","analysis that looks ahead"],["uso","the answer for production"],["chuva","the result becomes new data"]],
    cidade: [["mercado","A forecast is only as good as the shelf: sales by hour, holidays and sell-out days already checked in the history. Every batch generates new data, which comes back as rain and improves the next forecast."]],
    fora: "Data Marts: only production uses the forecast. If Purchasing wanted it too, it would get its own shop window.",
    percurso: [
    ["Receive", "The bakery has sales by hour, holidays and records of days the bread ran out. The history is already organized."],
    ["Prepare", "In SAS Viya, with forecasting features like SAS Visual Forecasting, the team can estimate demand and test the forecast against data the model hasn't seen yet."],
    ["Use", "The manager compares the forecast with reality and adjusts production. They also record when stock ran out, since that day can hide demand."]
  ], macete: "A report looks back, a forecast looks ahead. A day when the bread ran out hides sales that never happened.", url: "https://support.sas.com/en/software/sas-viya-advanced.html" },
  { id: "sap", titulo: "Orders and invoices in SAP", icon: "receipt", cor: "peach", tema: "Operations", tags: ["SAP S/4HANA", "ERP", "Data Mart"],
    problema: "At the meeting, Sales and Finance present different numbers for the same month.",
    fluxo: [["SAP S/4HANA", "order, delivery and invoice", "receipt"], ["Preparation", "links order and item, aligns currencies", "filter"], ["Sales mart", "amount sold", "tag"], ["Finance mart", "amount invoiced", "chart"]],
    setas: ["ERP events", "orders view", "billing view"],
    lugares: [["chuva","where the purchase is recorded"],["esteira","processes before the shop windows"],["lojas","Sales' shop window"],["lojas","Finance's shop window"]],
    cidade: [["esteira","Preparation is the conveyor belt: it links order and item by their identifier and aligns currencies before stocking the shop windows."],["lojas","Each area gets its own shop window: Sales sees what was sold, Finance sees what was invoiced. The numbers are different and both are right."],["bairros","Each neighborhood owns its definition and publishes what it means. Just like Dona Lu's market: the dashboard counted tickets, Finance counted payments."]],
    percurso: [
    ["Record", "In SAP S/4HANA, an ERP that supports business processes, the company records orders, deliveries and financial events."],
    ["Prepare", "The analysis matches data using order and item identifiers, separates orders from billing and keeps currencies and units consistent."],
    ["Use", "Finance tracks what was invoiced. Sales tracks what was sold. Each area gets the measures and data suited to its questions."]
  ], macete: "Sold isn't invoiced, and invoiced isn't paid. Before arguing over the number, ask: which moment of the purchase are you counting?", url: "https://www.sap.com/products/erp/s4hana.html" },
  { id: "orcamento", titulo: "Budget versus actual spending", icon: "route", cor: "rose", tema: "Integration", tags: ["SAP Datasphere", "SAP", "SharePoint", "XLSX"],
    problema: "The budget is in a spreadsheet and actual spending is in SAP. Nobody trusts the comparison.",
    fluxo: [["SAP", "actual spending entries", "receipt"], ["SharePoint spreadsheet", "planned budget", "table"], ["SAP Datasphere", "integrates and aligns month, cost center and currency", "route"], ["Finance", "budget vs. actual", "chart"]],
    setas: ["actual spending", "budget", "comparison"],
    lugares: [["chuva","source: what was spent"],["chuva","source: what was planned"],["estradas","connects the two sources"],["uso","compares and decides"]],
    cidade: [["estradas","SAP Datasphere plays the role of the roads: it connects SAP and the spreadsheet and lets the two meet by month and cost center."],["esteira","Before comparing comes the conveyor belt check: same month, same currency and same cost center. Without that, the comparison misleads."]],
    percurso: [
    ["Receive", "The entries come from SAP and the budget comes from a spreadsheet the team keeps in SharePoint."],
    ["Prepare", "A tool like SAP Datasphere connects the two sources. Then the month, cost center and currency need to be aligned on both sides."],
    ["Use", "Finance compares budget and actual spending in the same slice, with the rules and sources documented."]
  ], macete: "Only compare with the same ruler: same month, same currency and same cost center.", url: "https://www.sap.com/products/technology-platform/datasphere.html" },
  { id: "parque", titulo: "Counting visitors at the park", icon: "lake", cor: "blue", tema: "Files", tags: ["Sensors", "Amazon S3", "Amazon Athena"],
    problema: "The park doesn't know how many greeters to schedule at peak times.",
    fluxo: [["Sensors", "one event per entry", "people"], ["Amazon S3", "keeps the original files", "lake"], ["Processing", "removes resends and flags failures", "filter"], ["Amazon Athena", "queries the peaks by hour", "chart"]],
    setas: ["events", "raw files", "processed events"],
    lugares: [["chuva","where the count is born"],["lago","basement (bronze)"],["predio","ground floor (silver)"],["predio","top floor (gold)"]],
    cidade: [["lago","Amazon S3 keeps the sensor files as they arrived, resends included, just like Dona Lu's register when the internet went down. It's the building's basement."],["predio","Processing and querying happen where the files already are: the clean events form the ground floor and Athena queries the peaks without moving anything to another system. That's the Lakehouse idea."]],
    fora: "A separate Data Warehouse: in a Lakehouse there's no need to copy the events to another system just to query them.",
    percurso: [
    ["Receive", "Sensors send entry events throughout the day. The original files can be kept in Amazon S3."],
    ["Prepare", "Link each sensor to its entrance, remove the resends and flag the periods when the sensor failed. Athena can query the files directly in S3."],
    ["Use", "The park compares peak times to plan the front desk. Missing events during a failure show up as a gap."]
  ], macete: "Zero visitors and a sensor that was off tell different stories. And a resend isn't a new person: remove the copy before counting.", url: "https://docs.aws.amazon.com/athena/latest/ug/what-is.html" },
  { id: "oficinas", titulo: "Scheduling for a chain of repair shops", icon: "shop", cor: "violet", tema: "Analytics", tags: ["BigQuery", "Cloud Storage", "Data Mesh"],
    problema: "Each shop counts a “completed visit” its own way and the comparison between cities doesn't add up.",
    fluxo: [["Repair shops", "scheduling files and events", "shop"], ["Cloud Storage", "keeps the originals", "lake"], ["BigQuery", "data organized by Operations", "warehouse"], ["Catalog", "data product for other areas", "route"]],
    setas: ["daily uploads", "processed data", "published dataset"],
    lugares: [["chuva","where the visit is born"],["lago","each shop's originals"],["mercado","Operations' shelf"],["bairros","product with an owner"]],
    cidade: [["lago","Cloud Storage keeps each shop's files as they arrived."],["mercado","In BigQuery, the data becomes checked tables, with location, time and status."],["bairros","Operations is the neighborhood that owns the definition of a “completed visit” and publishes the dataset as a data product, with a description and an owner."],["estradas","The catalog is the roads' signpost: other areas find the product and request access without relying on favors."]],
    percurso: [
    ["Receive", "Each shop sends scheduling files and events. Cloud Storage can keep the originals."],
    ["Prepare", "Operations defines what a completed visit is. The data organized in BigQuery records the location, time and status."],
    ["Use", "Management compares attendance by city, and the responsible team keeps the dataset documented and available to other authorized areas."]
  ], macete: "Booked, showed up and was served are three different counts. Whoever owns the definition says which one is the “completed visit”.", url: "https://docs.cloud.google.com/bigquery/docs/introduction" },
  { id: "pix", titulo: "Reconciling Pix payments in an online store", icon: "receipt", cor: "mint", tema: "Integration", tags: ["Pix", "Bank statement", "Reconciliation"],
    problema: "The store receives hundreds of Pix payments a day (Pix is Brazil's instant payment system) and can't tell for sure which orders have been paid.",
    fluxo: [["Order", "creates a charge with a QR code and an identifier", "tag"], ["Bank", "statement of Pix payments received", "receipt"], ["Reconciliation", "matches Pix and order by the identifier", "filter"], ["Finance and shipping", "paid, pending and to review", "check"]],
    setas: ["customer pays", "statement (file or API)", "reconciled orders"],
    lugares: [["chuva","source: the charge"],["chuva","source: the payment"],["esteira","checks before releasing"],["lojas","one shop window per area"]],
    cidade: [["lago","The original statement is kept for auditing, like Dona Lu's register files in the lake."],["esteira","Reconciliation is the conveyor belt: it matches each Pix to its order by the identifier, sends doubtful cases for review and treats a refund as a negative amount, just like the #205 refund."],["lojas","Each area sees its own shop window: Finance sees paid, pending and Pix payments with no order; shipping sees only what can go out."]],
    percurso: [
    ["Receive", "The bank provides the statement, as a file or through an API, with the amount, date, time and identifier of each transaction. The store has its orders in the sales system."],
    ["Prepare", "Reconciliation matches each Pix to an order by the identifier created with the charge. When it's missing, it compares amount and time and sends the case for human review. Refunds come in as negative amounts."],
    ["Use", "Finance sees paid orders, pending orders and Pix payments with no order. Shipping only releases what has been reconciled. The original statement is kept for auditing."]
  ], macete: "The same amount proves nothing: two customers can both pay R$ 18. The identifier is the proof, like the order_id at the market.", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" },
  { id: "clinica", titulo: "Missed appointments at the clinic and the LGPD", icon: "lock", cor: "rose", tema: "Privacy", tags: ["LGPD", "Sensitive data", "Access control"],
    problema: "The clinic wants to know which specialties have the most no-shows without exposing patients' health data.",
    fluxo: [["Front desk", "the patient's full schedule", "people"], ["Clinic system", "personal and health data", "lock"], ["Preparation", "removes name and ID number, uses a code", "filter"], ["Management dashboard", "no-shows by specialty and shift", "chart"]],
    setas: ["appointments", "only what's needed", "aggregated totals"],
    lugares: [["chuva","where the appointment is born"],["chuva","protected source"],["esteira","carries only what's needed"],["lojas","management's shop window"]],
    cidade: [["estradas","The full record stays behind the gate: only the authorized front desk opens it, and every access is logged."],["esteira","Preparation is the conveyor belt: it carries only specialty, day, time and attendance, and swaps name and ID number for a code."],["lojas","The management dashboard is the shop window: no-shows by specialty and shift, with no health data about any identified person."]],
    percurso: [
    ["Record", "The front desk records appointments in the clinic system: patient, specialty, time and whether the person showed up. Under the LGPD (Brazil's data protection law, similar to the GDPR), health data is sensitive personal data."],
    ["Prepare", "For the analysis, the team uses only what's needed: specialty, day, time and attendance. Name and ID number (the CPF, Brazil's taxpayer number) are left out or replaced by a code (pseudonymization). Pseudonymized data is still personal data."],
    ["Use", "Management sees the no-show rate by specialty and shift. Only the authorized front desk opens the full record, and every access is logged."]
  ], macete: "Before taking a piece of data to the shop window, ask: do I really need it for this purpose? If not, it stays at the source.", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" }
];
