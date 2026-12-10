// Marina's missions: story data and the text of each mission (English).
// The ids and the flags (certo, estorno, reenvio, seloOk) are used by the game logic: don't translate them.

// ---------- Story data ----------

const gotasChuva = [
  { id: "clique", pedido: "205", icone: "cursor", cor: "gold", texto: "Click: cheese bread in the cart", hora: "09:52", ordem: 0 },
  { id: "pagamento", pedido: "205", icone: "receipt", cor: "mint", texto: "Payment approved: R$ 18", hora: "09:55", ordem: 1, cedo: "Before paying, the customer had to choose the bread on the website." },
  { id: "mensagem", pedido: "205", icone: "chat", cor: "violet", texto: "Message: “wrong order, I want to cancel”", hora: "10:20", ordem: 2, cedo: "You can only cancel something that has already been ordered and paid for." },
  { id: "estorno", pedido: "205", icone: "back", cor: "rose", texto: "Refund: R$ 18 returned", hora: "10:41", ordem: 3, cedo: "The refund gives the money back. It only happens after the customer asks to cancel." },
  { id: "foto", pedido: null, icone: "photo", cor: "peach", texto: "Photo of the stall set up", porque: "This photo is from 8 am, before any order. It doesn't say anything about #205." },
  { id: "p210", pedido: "210", icone: "receipt", cor: "mint", texto: "Payment approved: R$ 24", porque: "This payment is for #210, an order with no mystery. Look for number #205." },
  { id: "c203", pedido: "203", icone: "cursor", cor: "gold", texto: "Click: baguette in the cart", porque: "This click is from #203. Look at the number at the top of the drop." },
  { id: "av201", pedido: "201", icone: "chat", cor: "violet", texto: "Review: “delicious bread!”", porque: "Praise from the #201 customer. Good to know, but not our case." }
];

const arquivosLago = [
  { id: "a", nome: "batch_a.csv", icone: "table", fonte: "Market register", quando: "This Sunday, 10:00 am", conteudo: "Tickets #201 to #205", certo: true },
  { id: "b", nome: "batch_b.csv", icone: "table", fonte: "Market register", quando: "This Sunday, 11:00 am", conteudo: "Tickets #206 to #210", certo: true },
  { id: "b1", nome: "batch_b (1).csv", icone: "table", fonte: "Market register", quando: "This Sunday, 11:05 am", conteudo: "Resend: tickets #202 and #207", certo: true },
  { id: "c", nome: "batch_c.csv", icone: "table", fonte: "Market register", quando: "Last Sunday, 11:00 am", conteudo: "Tickets from another market day", porque: "batch_c.csv is from the register, but its label shows it arrived last Sunday." },
  { id: "img", nome: "IMG_4471.jpg", icone: "photo", fonte: "Dona Lu's phone", quando: "This Sunday, 8:10 am", conteudo: "Photo of the stall set up", porque: "The photo came from Dona Lu's phone, not from the register." },
  { id: "json", nome: "events.json", icone: "cursor", fonte: "Market website", quando: "This Sunday, all day", conteudo: "Cart clicks", porque: "The clicks come from the market's website, not from the register." },
  { id: "audio", nome: "audio_0412.ogg", icone: "chat", fonte: "The stall's WhatsApp", quando: "This Sunday, 10:20 am", conteudo: "Customer asking to cancel", porque: "The audio came from WhatsApp: it's the #205 message, not a delivery from the register." },
  { id: "ofx", nome: "statement.ofx", icone: "receipt", fonte: "Bank", quando: "This Sunday, 6:00 pm", conteudo: "Payments and refunds", porque: "The statement comes from the bank. It'll be useful later, but it's not from the register." },
  { id: "xlsx", nome: "campaign_v2_final.xlsx", icone: "chart", fonte: "Marketing", quando: "Saturday, 4:00 pm", conteudo: "Campaign plan", porque: "This spreadsheet is Marketing's and was made on Saturday." }
];

const destinoLago = [
  { texto: "Keep it as it arrived. Removing repeats is the next stage's job.", certo: true },
  { texto: "Delete the resend, so tickets aren't duplicated.", porque: "If we delete it, we lose the evidence that the register resent. The lake keeps the original; removing repeats is the processing stage's task." },
  { texto: "Fix the file, merging the two batches into one.", porque: "Changing the original erases the story of how the data arrived. You fix a copy, in the processing stage." }
];

const fichasFeira = [
  { k: 1, id: "201", status: "Paid", origem: "batch_a.csv" },
  { k: 2, id: "202", status: "Paid", origem: "batch_a.csv" },
  { k: 3, id: "203", status: "Paid", origem: "batch_a.csv" },
  { k: 4, id: "204", status: "Paid", origem: "batch_a.csv" },
  { k: 5, id: "205", status: "Refunded", origem: "batch_a.csv + statement", estorno: true },
  { k: 6, id: "206", status: "Paid", origem: "batch_b.csv" },
  { k: 7, id: "207", status: "Paid", origem: "batch_b.csv" },
  { k: 8, id: "208", status: "Paid", origem: "batch_b.csv" },
  { k: 9, id: "209", status: "Paid", origem: "batch_b.csv" },
  { k: 10, id: "210", status: "Paid", origem: "batch_b.csv" },
  { k: 11, id: "202", status: "Paid", origem: "batch_b (1).csv · resend", reenvio: true },
  { k: 12, id: "207", status: "Paid", origem: "batch_b (1).csv · resend", reenvio: true }
];

const andaresPredio = [
  { nome: "Basement · Bronze", detalhe: "Originals, just as they arrived", cor: "blue", icone: "lake" },
  { nome: "Ground floor · Silver", detalhe: "Clean data, one order per row", cor: "mint", icone: "filter" },
  { nome: "Top floor · Gold", detalhe: "Numbers ready for decisions", cor: "gold", icone: "chart" }
];

const pedidosPredio = [
  { quem: "🥖 Dona Lu", pede: "How many orders did I sell on Sunday? I just want the number.", andar: 2,
    explica: "Top floor! The ready-made, already checked total lives on the gold floor.",
    errado: { 0: "The basement has the raw tickets, with the copy and the refund. Counting there would give 12 again.", 1: "The ground floor has the clean list, but Dona Lu just wants the number. The ready-made total lives further up." } },
  { quem: "💰 Nina, from Finance", pede: "I want to hear the original audio in which the #205 customer asked to cancel.", andar: 0,
    explica: "Basement! The original audio is still kept on the bronze floor, just as it arrived.",
    errado: { 1: "The ground floor has clean tables. An original audio doesn't become a table row: it's kept downstairs.", 2: "The top floor only has summary numbers. The original audio is on the raw files floor." } },
  { quem: "🔎 Theo, analyst", pede: "I need the list of orders with no repeats, one row per order, to cross-check with the bank.", andar: 1,
    explica: "Ground floor! The silver floor has the clean orders, one per row: perfect for cross-checking.",
    errado: { 0: "The basement still has the copies from the resend. Theo would have to clean everything himself.", 2: "The top floor only has totals. Theo needs the list, order by order." } },
  { quem: "🕵️ Audit", pede: "Show me the file exactly as the register sent it at 11 am, copies and all.", andar: 0,
    explica: "Basement! The audit wants the original evidence, with no processing at all.",
    errado: { 1: "On the ground floor the copies have already been removed. The audit wants the untouched file.", 2: "The top floor only has ready-made numbers, no original files." } },
  { quem: "📣 Bia, from Marketing", pede: "What were total sales per hour? It's for the chart on the poster.", andar: 2,
    explica: "Top floor! Sales per hour is a ready-made indicator, from the gold floor.",
    errado: { 0: "In the basement Bia would have to clean and add up everything from scratch.", 1: "The ground floor has order by order. The per-hour sum is waiting, ready, upstairs." } },
  { quem: "🤖 Iara, data scientist", pede: "I want the processed orders, with date and product, to train a sales forecast.", andar: 1,
    explica: "Ground floor! To train a model, the clean detail of the silver floor is best.",
    errado: { 0: "With raw, repeated data, the forecast would learn the wrong thing.", 2: "On the top floor the data is already summarized: the model needs the detail." } }
];

const regraMudou = {
  quem: "⚠️ Notice from City Hall", pede: "The rule changed: employee orders no longer count. Which floor does the team start from to recalculate everything from the beginning?", andar: 0,
  explica: "Basement! Since the originals are kept, you can redo the ground floor and the top floor with the new rule, without asking for any file again.",
  errado: { 1: "The ground floor was already cleaned with the old rule. To redo everything, start from the originals.", 2: "The top floor has numbers calculated with the old rule. You need to go back to the source." }
};

const lojasFeira = [
  { nome: "Marketing's shop window", icone: "cursor", cor: "gold", tema: "campaigns, channels and clicks" },
  { nome: "Sales' shop window", icone: "tag", cor: "peach", tema: "products, orders and times" },
  { nome: "Finance's shop window", icone: "receipt", cor: "mint", tema: "payments, refunds and amounts" }
];

const filaLojas = [
  { quem: "📣 Bia, from Marketing", pergunta: "Which campaign brought the most customers to the stall?", loja: 0 },
  { quem: "📱 Caio, from social media", pergunta: "How many people came through the Instagram link?", loja: 0 },
  { quem: "📊 Gui, from Marketing", pergunta: "How much did each campaign click cost?", loja: 0 },
  { quem: "🥖 Dona Lu", pergunta: "Which bread sold the most on Sunday?", loja: 1 },
  { quem: "🧺 Mr. Zé, from the stall next door", pergunta: "How many orders did each stall confirm?", loja: 1 },
  { quem: "⏰ Rafa, market manager", pergunta: "At what time did the market get the most orders?", loja: 1 },
  { quem: "💰 Nina, from Finance", pergunta: "How much actually came in after the refunds?", loja: 2 },
  { quem: "🧾 The market's accountant", pergunta: "Which payments were returned to customers?", loja: 2 }
];

const camposVitrine = [
  { nome: "order_id", certo: true, falta: "Without order_id, you can't link each payment to its order." },
  { nome: "amount paid", certo: true, falta: "Without the amount, you can't add up how much came in." },
  { nome: "payment status", certo: true, falta: "Without the status, the #205 refund would pass as paid." },
  { nome: "payment date", certo: true, falta: "Without the date, you can't separate Sunday from other days." },
  { nome: "photo of the stall", porque: "The photo of the stall doesn't help check payments." },
  { nome: "source campaign", porque: "Campaigns are a matter for Marketing's shop window." },
  { nome: "full card number", porque: "A full card number is sensitive data. Finance doesn't need it to check payments." },
  { nome: "customer's phone", porque: "The phone number is personal data and doesn't help check payments. Less exposure, less risk." }
];

const bairrosFeira = [
  { nome: "Marketing", icone: "cursor", cor: "gold", cuida: "campaigns and clicks" },
  { nome: "Sales", icone: "tag", cor: "peach", cuida: "orders and products" },
  { nome: "Finance", icone: "receipt", cor: "mint", cuida: "payments and refunds" },
  { nome: "City Hall", icone: "building", cor: "blue", cuida: "the central queue", central: true }
];

const chamadosBairros = [
  { texto: "The #205 refund doesn't show up in the payments table.", bairro: 2 },
  { texto: "The #203 payment amount came without the cents.", bairro: 2 },
  { texto: "Nobody knows what time the payments table is refreshed.", bairro: 2 },
  { texto: "Order #208 has 3 loaves, but the customer took 2.", bairro: 1 },
  { texto: "The “delivered” status disappeared from ten orders.", bairro: 1 },
  { texto: "The “Warm bread” campaign has no source channel.", bairro: 0 },
  { texto: "Instagram clicks are being counted twice.", bairro: 0 }
];

const seloProduto = [
  { nome: "Responsible owner", certo: true, falta: "Without an owner, nobody answers when the refund goes missing." },
  { nome: "Description of each field", certo: true, falta: "Without a description, each neighborhood understands “status” its own way." },
  { nome: "Agreed refresh (every day at 6 pm)", certo: true, falta: "Without an agreed refresh, Sales doesn't know whether the data is from today." },
  { nome: "Common key: order_id", certo: true, falta: "Without the common key, Sales can't join orders with payments." },
  { nome: "Way to request access", certo: true, falta: "Without a way to request access, whoever needs the data is stuck at the door." },
  { nome: "Colorful logo", porque: "A nice logo doesn't make the data more reliable." },
  { nome: "Copy sent by email every week", porque: "Email copies go out of date and spread without control." },
  { nome: "Password shared in the group chat", porque: "A shared password is a security flaw, not agreed access." }
];

const catalogoEstradas = [
  { id: "market_payments", dono: "Finance", atualizado: "today, 6 pm", selo: "Certified", seloOk: true, desc: "The market's payments and refunds, one per row", certo: true },
  { id: "payments_test", dono: "no owner", atualizado: "3 months ago", desc: "Made-up data to test the system", porque: "This is test data, with no owner. The numbers aren't real." },
  { id: "payments_2023", dono: "Finance", atualizado: "1 year ago", selo: "Discontinued", desc: "Payments from the old system", porque: "The signpost warns: discontinued and not refreshed for a year." },
  { id: "pymts_sheet_final.xlsx", dono: "no owner", atualizado: "unknown", desc: "A copy someone made, with no description", porque: "A copy with no owner and no date: nobody guarantees it's right." },
  { id: "confirmed_orders", dono: "Sales", atualizado: "today, 6 pm", selo: "Certified", seloOk: true, desc: "Processed orders from the shelf", porque: "These are Sales' orders, the other side of the join. We're looking for the payments." },
  { id: "market_campaigns", dono: "Marketing", atualizado: "yesterday", desc: "Campaigns and promotion channels", porque: "This signpost leads to Marketing's campaigns." }
];

const credenciais = [
  { id: "visitante", nome: "Market visitor", detalhe: "Not registered", porque: "Gate closed: a visitor can't see payments. The catalog signpost shows how to ask Finance for access." },
  { id: "robo", nome: "Marketing bot", detalhe: "Permission for campaigns only", porque: "Gate closed: the bot can see campaigns, not payments. Each one only gets through where it needs to." },
  { id: "marina", nome: "Marina, the guide", detalhe: "Access approved by Finance, owner of the payments", certo: true }
];

const chavesEncontro = [
  { nome: "order_id", certo: true },
  { nome: "customer name", porque: "Two orders are Ana's, and whoever pays isn't always whoever ordered: #203 was paid by Pedro." },
  { nome: "amount", porque: "#203 and #205 both cost R$ 18. By amount, the two would get mixed up." }
];

const feitosResumo = [
  { texto: "Kept the resend without deleting anything", parada: "lago" },
  { texto: "Took the copies and the refund out of the count", parada: "mercado" },
  { texto: "Made it possible to recalculate everything from the originals", parada: "predio" },
  { texto: "Showed Finance only the fields that matter", parada: "lojas" },
  { texto: "Gave the payment data an owner", parada: "bairros" },
  { texto: "Found the payments and unlocked the join safely", parada: "estradas" }
];

const textosMissoes = {
  chuva: {
    titulo: "Catch the traces of #205",
    objetivo: "Tap only the drops from order #205. Then put the traces in the order they happened.",
    abertura: "The drops are falling! Read the number at the top of each one and catch only the ones from #205.",
    pista: "#205 was paid and then refunded: it shows up in the tickets, but it isn't a sale.",
    dicas: [
      "Each drop shows the order number at the top. Let the ones that aren't #205 go by.",
      "There are four drops from #205: a click, a payment, a message and a refund.",
      "To put them in order, think of real life: choose, pay, regret it and get the money back.",
      "Is the rain too fast? Use the “Pause the rain” button."
    ],
  },

  lago: {
    titulo: "Find the register's deliveries",
    objetivo: "Select the 3 files the market's register sent this Sunday.",
    abertura: "So many files! The names don't help much… How about turning on the labels?",
    pista: "The register resent #202 and #207 when the internet dropped: those tickets arrived twice.",
    dicas: [
      "Turn on the labels: they show where each file came from and when it arrived.",
      "Look for the source “Market register” and the date “This Sunday”.",
      "Watch out for batch_c.csv: it's from the register, but from another day.",
      "In the lake, nothing is deleted or fixed. Cleaning the data is the next stop's job."
    ],
  },

  mercado: {
    titulo: "The processing conveyor belt",
    objetivo: "The 12 tickets go by one at a time. Decide: shelf or out of the count?",
    abertura: "Conveyor belt on! Remember the clues: there was a refund and a resend.",
    pista: "The shelf rule: paid order, not refunded and counted once. Result: 9 orders.",
    dicas: [
      "Look at the ticket's status: refunded means the money went back.",
      "Before sending it to the shelf, check whether that number is already there.",
      "Tickets from the resend are copies of orders that may already be on the shelf."
    ],
  },

  predio: {
    titulo: "The Lakehouse elevator",
    objetivo: "Read each person's request and take the elevator to the right floor.",
    abertura: "First person at the front desk! Remember: the basement has the originals, the ground floor the clean data and the top floor the ready-made numbers. Which floor are they going to?",
    pista: "The originals are still in the basement: any number can be checked and recalculated without asking for anything again.",
    dicas: [
      "Whoever wants a ready-made number goes to the top floor (gold).",
      "Whoever needs a clean list, row by row, stays on the ground floor (silver).",
      "Whoever wants the original evidence, just as it arrived, goes down to the basement (bronze)."
    ],
  },

  lojas: {
    titulo: "The shop window counter",
    objetivo: "Send each person in line to the right shop window. Then set up Finance's shop window.",
    abertura: "There's a line at the counter! Read each person's question and choose the shop window that answers it.",
    pista: "Dona Lu's dashboard was reading the raw tickets, straight from the lake. The right shop window shows the already processed orders: 9.",
    dicas: [
      "Campaign, channel or click? Marketing's shop window.",
      "Product, order or time of sale? Sales' shop window.",
      "Money, payment or refund? Finance's shop window.",
      "Finance's shop window only gets what helps check payments. Sensitive data stays out."
    ],
  },

  bairros: {
    titulo: "Ticket center",
    objetivo: "Route each problem to the neighborhood that looks after that data. Then stamp Finance's data product.",
    abertura: "The first ticket is in! Who knows this data better than anyone?",
    pista: "The refund belongs to Finance: it looks after the payments and tells Sales through the same order_id.",
    dicas: [
      "Ask: which team produces this data day to day?",
      "City Hall is the old queue. In a Mesh, the ticket goes straight to whoever looks after it.",
      "A data product has an owner, a description, an agreed refresh, a common key and a way to request access."
    ],
  },

  estradas: {
    titulo: "Route to the payments",
    objetivo: "Find the payments in the catalog, get through the gate and choose the column that links orders and payments.",
    abertura: "First signpost: the catalog. Type what we're looking for or pick from the list.",
    pista: "With a catalog, authorized access and the order_id key, orders and payments meet: 9 confirmed sales.",
    dicas: [
      "Look for a signpost with an owner, a recent refresh and a certified badge.",
      "The gate only opens for whoever has permission to see payments.",
      "The join column needs to point to just one order, with no confusion."
    ],
  },

  resumo: {
    titulo: "The verdict",
    objetivo: "Build the calculation that explains the mystery. Then say which place in the city helped with each part.",
    abertura: "Here we go, detective! Use the clue notebook to build the calculation.",
    dicas: [
      "Copies: how many tickets arrived twice in the resend? Check the lake's clue.",
      "Refunds: how many orders had their money returned? Check the rain's clue.",
      "In the second part, remember the memory trick: the lake keeps, the Warehouse checks, the Lakehouse brings both together, the Mart slices, the Mesh gives an owner and the Fabric connects."
    ],
  }
};
