// Mapa mental da engenharia de dados, seguindo a trilha do roadmap.sh/data-engineer.
// Cada nó: r (rótulo), t (texto próprio, opcional), g (id do glossário, opcional),
// ms (como aparece no mundo Microsoft, opcional) e f (filhos).
// Os nós com "g" mostram a definição, a analogia e o cenário Microsoft do glossário.

const MM_KEY = "cidade-dos-dados-mapa-v1";
const coresRamos = ["#2f6fb0", "#c2643f", "#2f8a6a", "#a87a12", "#7a5bb5", "#b54a6b", "#1f7f8c", "#8a6a2f", "#3d7a3a", "#a0463f", "#4b6fa8", "#6b5a9e", "#2f7d6d", "#9c5a2a"];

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

// ---------- Índice da árvore ----------
const mmNos = new Map();
(function indexar(no, pai, nivel, ramo) {
  const slug = normalizar(no.r).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  no.id = pai ? `${pai.id}/${slug}` : "raiz";
  no.pai = pai;
  no.nivel = nivel;
  no.ramo = ramo;
  no.cor = ramo >= 0 ? coresRamos[ramo % coresRamos.length] : "#163c32";
  no.f = no.f || [];
  mmNos.set(no.id, no);
  no.f.forEach((filho, i) => indexar(filho, no, nivel + 1, nivel === 0 ? i : ramo));
})(mapaMental, null, 0, -1);

const mmFolhasTotal = [...mmNos.values()].filter((n) => n.nivel > 0).length;
const mm = {
  abertos: new Set(["raiz"]), sel: "raiz", atual: new Map(), alvo: new Map(), saindo: new Set(),
  vis: { tx: 0, ty: 0, s: 1 }, visAlvo: null, raf: 0, ignorarClique: false, lista: false,
  aprendidos: new Set(JSON.parse(localStorage.getItem(MM_KEY) || "[]"))
};
const MM_H = 46;
const mmLargura = (n) => (n.nivel === 0 ? 230 : n.nivel === 1 ? 214 : 196);
const MM_X = [0, 280, 530, 770, 1000];

function termoDoNo(n) {
  return n.g ? glossario.find((g) => g.id === n.g) : null;
}

function descendentes(n) {
  return n.f.flatMap((f) => [f, ...descendentes(f)]);
}

// ---------- Página ----------
function renderMapaMental() {
  return `<section class="mm">
    <div class="section-lead mm-lead"><div class="eyebrow">${icon("mind")} Mapa mental</div>
      <h1 tabindex="-1">A trilha da engenharia de dados<span class="title-dot">.</span></h1>
      <p>Do básico ao avançado, em 14 ramos e mais de ${mmFolhasTotal - 14} tópicos, na ordem sugerida pelo roadmap.sh. Toque num ramo para abri-lo e ver a explicação. Marque o que já entendeu para acompanhar seu progresso.</p></div>
    <div class="mm-barra">
      <label class="mm-busca">${icon("filter")}<span class="sr-only">Buscar tópico</span><input type="search" id="mm-busca" placeholder="Buscar tópico… (ex.: Spark, CI/CD)" autocomplete="off"></label>
      <div class="mm-botoes" role="group" aria-label="Controles do mapa">
        <button type="button" class="button quiet" data-mm-acao="expandir">Abrir tudo</button>
        <button type="button" class="button quiet" data-mm-acao="recolher">Fechar tudo</button>
        <button type="button" class="button quiet" data-mm-acao="centralizar">Centralizar</button>
        <button type="button" class="button quiet mm-zoom" data-mm-acao="menos" aria-label="Afastar">−</button>
        <button type="button" class="button quiet mm-zoom" data-mm-acao="mais" aria-label="Aproximar">+</button>
        <button type="button" class="button quiet" data-mm-acao="lista" aria-pressed="false">Ver como lista</button>
      </div>
      <div class="mm-progresso"><span id="mm-progresso-texto"></span><progress id="mm-progresso" max="${mmFolhasTotal}" value="0"></progress></div>
    </div>
    <div class="mm-layout">
      <div class="mm-palco" id="mm-palco">
        <div class="mm-mundo" id="mm-mundo"><svg class="mm-ligacoes" id="mm-ligacoes" aria-hidden="true"></svg><div class="mm-nos" id="mm-nos"></div></div>
        <p class="mm-dica">Arraste para mover · role ou use dois dedos para aproximar</p>
      </div>
      <aside class="mm-detalhe" id="mm-detalhe" aria-live="polite"></aside>
    </div>
    <div class="mm-lista" id="mm-lista" hidden>${listaMapa(mapaMental)}</div>
    <p class="mm-fonte">Trilha inspirada no <a href="https://roadmap.sh/data-engineer" target="_blank" rel="noopener noreferrer">Data Engineer Roadmap (roadmap.sh)</a>, adaptada ao ambiente Microsoft e à Cidade dos Dados.</p>
  </section>`;
}

function listaMapa(n) {
  const termo = termoDoNo(n);
  const texto = n.t || termo?.simples || "";
  if (n.nivel === 0) return `<ol class="mm-lista-raiz">${n.f.map(listaMapa).join("")}</ol>`;
  const cabeca = `<strong>${n.nivel === 1 ? `${n.pai.f.indexOf(n) + 1}. ` : ""}${n.r}</strong>${texto ? ` <span>${texto}</span>` : ""}`;
  if (!n.f.length) return `<li>${cabeca}</li>`;
  return `<li><details><summary>${cabeca}</summary><ul>${n.f.map(listaMapa).join("")}</ul></details></li>`;
}

// ---------- Layout: raiz no centro, ramos 1–7 à direita e 8–14 à esquerda ----------
function alturaNo(n) {
  if (!mm.abertos.has(n.id) || !n.f.length) return MM_H;
  const gap = n.nivel === 0 ? 18 : 8;
  return Math.max(MM_H, n.f.reduce((soma, f) => soma + alturaNo(f), 0) + gap * (n.f.length - 1));
}

function mmEstreito() {
  return window.innerWidth < 700;
}

function calcularLayout() {
  const alvo = new Map();
  alvo.set("raiz", { x: 0, y: 0 });
  if (!mm.abertos.has("raiz")) return alvo;
  // Em tela estreita (celular) todos os ramos saem para a direita, para caber na largura.
  const metade = mmEstreito() ? mapaMental.f.length : Math.ceil(mapaMental.f.length / 2);
  const lados = [[mapaMental.f.slice(0, metade), 1], [mapaMental.f.slice(metade), -1]];
  const colocar = (n, lado, topo) => {
    const h = alturaNo(n);
    alvo.set(n.id, { x: lado * MM_X[Math.min(n.nivel, MM_X.length - 1)], y: topo + h / 2 });
    if (mm.abertos.has(n.id) && n.f.length) {
      const soma = n.f.reduce((s, f) => s + alturaNo(f), 0) + 8 * (n.f.length - 1);
      let y = topo + (h - soma) / 2;
      n.f.forEach((f) => { colocar(f, lado, y); y += alturaNo(f) + 8; });
    }
  };
  lados.forEach(([ramos, lado]) => {
    const total = ramos.reduce((s, r) => s + alturaNo(r), 0) + 18 * (ramos.length - 1);
    let y = -total / 2;
    ramos.forEach((r) => { colocar(r, lado, y); y += alturaNo(r) + 18; });
  });
  return alvo;
}

function htmlNo(n) {
  const termo = termoDoNo(n);
  const total = n.nivel === 1 ? descendentes(n).length + 1 : 0;
  const feitos = n.nivel === 1 ? [n, ...descendentes(n)].filter((d) => mm.aprendidos.has(d.id)).length : 0;
  const num = n.nivel === 1 ? `<b class="mm-num">${n.pai.f.indexOf(n) + 1}</b>` : "";
  const extra = n.nivel === 1 ? `<small>${feitos}/${total}</small>` : n.nivel > 0 && n.f.length ? `<i class="mm-mais" aria-hidden="true">${mm.abertos.has(n.id) ? "−" : "+" + n.f.length}</i>` : "";
  return `${num}<span class="mm-rotulo">${n.r}</span>${extra}${termo?.cenario ? `<em class="mm-ms-tag" title="Tem cenário Microsoft">MS</em>` : ""}`;
}

function sincronizarNos() {
  const camada = document.getElementById("mm-nos");
  if (!camada) return;
  const existentes = new Map([...camada.children].map((el) => [el.dataset.mm, el]));
  for (const [id, p] of mm.alvo) {
    const n = mmNos.get(id);
    let el = existentes.get(id);
    if (!el) {
      el = document.createElement("button");
      el.type = "button";
      el.dataset.mm = id;
      const inicio = mm.atual.get(n.pai?.id) || p;
      mm.atual.set(id, { ...inicio });
      camada.append(el);
      el.style.setProperty("--cor", n.cor);
      el.style.width = mmLargura(n) + "px";
      el.className = `mm-no nivel-${Math.min(n.nivel, 3)} entrando`;
      requestAnimationFrame(() => el.classList.remove("entrando"));
    }
    el.innerHTML = htmlNo(n);
    el.classList.toggle("selecionado", mm.sel === id);
    el.classList.toggle("aprendido", mm.aprendidos.has(id));
    el.classList.toggle("saindo", mm.saindo.has(id));
    if (n.f.length) el.setAttribute("aria-expanded", String(mm.abertos.has(id)));
    el.setAttribute("aria-label", `${n.nivel === 1 ? n.pai.f.indexOf(n) + 1 + ". " : ""}${n.r}${n.f.length ? `, ${n.f.length} tópicos` : ""}${mm.aprendidos.has(id) ? ", já entendido" : ""}`);
    posicionarNo(el, n, mm.atual.get(id));
  }
}

function posicionarNo(el, n, p) {
  el.style.transform = `translate(${p.x - mmLargura(n) / 2}px, ${p.y - (n.nivel === 0 ? 34 : MM_H / 2)}px)`;
}

function desenharLigacoes() {
  const svg = document.getElementById("mm-ligacoes");
  if (!svg) return;
  let caminhos = "";
  for (const [id, p] of mm.atual) {
    const n = mmNos.get(id);
    if (!n.pai || !mm.alvo.has(id)) continue;
    const q = mm.atual.get(n.pai.id);
    if (!q) continue;
    const lado = p.x >= q.x ? 1 : -1;
    const x1 = q.x + lado * mmLargura(n.pai) / 2;
    const x2 = p.x - lado * mmLargura(n) / 2;
    const meio = (x1 + x2) / 2;
    const largura = n.nivel === 1 ? 3.2 : n.nivel === 2 ? 2.2 : 1.6;
    caminhos += `<path d="M${x1} ${q.y}C${meio} ${q.y} ${meio} ${p.y} ${x2} ${p.y}" stroke="${n.cor}" stroke-width="${largura}" opacity="${mm.saindo.has(id) ? 0.15 : n.nivel === 1 ? 0.85 : 0.55}"/>`;
  }
  svg.innerHTML = caminhos;
}

function aplicarVis() {
  const mundo = document.getElementById("mm-mundo");
  if (mundo) mundo.style.transform = `translate(${mm.vis.tx}px, ${mm.vis.ty}px) scale(${mm.vis.s})`;
}

function relayout() {
  const novo = calcularLayout();
  // Um nó que estava saindo e foi reaberto volta a ficar.
  for (const id of [...mm.saindo]) if (novo.has(id)) mm.saindo.delete(id);
  // Quem sai do mapa encolhe em direção ao pai antes de sumir.
  for (const id of mm.alvo.keys()) {
    if (!novo.has(id)) {
      let pai = mmNos.get(id).pai;
      while (pai && !novo.has(pai.id)) pai = pai.pai;
      novo.set(id, { ...(novo.get(pai?.id) || { x: 0, y: 0 }) });
      mm.saindo.add(id);
    }
  }
  mm.alvo = novo;
  sincronizarNos();
  animarMapa();
}

function animarMapa() {
  cancelAnimationFrame(mm.raf);
  const inicio = performance.now();
  const de = new Map([...mm.atual].map(([id, p]) => [id, { ...p }]));
  const visDe = { ...mm.vis };
  const dur = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 420;
  const passo = (agora) => {
    const k = Math.min(1, (agora - inicio) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    for (const [id, alvo] of mm.alvo) {
      const a = de.get(id) || alvo;
      const p = { x: a.x + (alvo.x - a.x) * e, y: a.y + (alvo.y - a.y) * e };
      mm.atual.set(id, p);
      const el = document.querySelector(`.mm-no[data-mm="${CSS.escape(id)}"]`);
      if (el) posicionarNo(el, mmNos.get(id), p);
    }
    if (mm.visAlvo) {
      mm.vis = { tx: visDe.tx + (mm.visAlvo.tx - visDe.tx) * e, ty: visDe.ty + (mm.visAlvo.ty - visDe.ty) * e, s: visDe.s + (mm.visAlvo.s - visDe.s) * e };
      aplicarVis();
    }
    desenharLigacoes();
    if (k < 1) mm.raf = requestAnimationFrame(passo);
    else {
      mm.visAlvo = null;
      for (const id of mm.saindo) {
        mm.alvo.delete(id);
        mm.atual.delete(id);
        document.querySelector(`.mm-no[data-mm="${CSS.escape(id)}"]`)?.remove();
      }
      mm.saindo.clear();
      desenharLigacoes();
    }
  };
  mm.raf = requestAnimationFrame(passo);
}

// ---------- Câmera ----------
function limites(ids) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const id of ids) {
    const p = mm.alvo.get(id);
    if (!p || mm.saindo.has(id)) continue;
    const w = mmLargura(mmNos.get(id)) / 2;
    x0 = Math.min(x0, p.x - w); x1 = Math.max(x1, p.x + w);
    y0 = Math.min(y0, p.y - MM_H / 2); y1 = Math.max(y1, p.y + MM_H / 2);
  }
  return { x0, x1, y0, y1 };
}

function enquadrar(ids = [...mm.alvo.keys()], animar = true) {
  const palco = document.getElementById("mm-palco");
  if (!palco) return;
  const { x0, x1, y0, y1 } = limites(ids);
  const W = palco.clientWidth, H = palco.clientHeight;
  const s = Math.max(mmEstreito() ? 0.62 : 0.3, Math.min(1.1, (W - 40) / (x1 - x0), (H - 50) / (y1 - y0)));
  // Se não couber tudo, começa pelo alto do mapa (no celular o resto aparece ao arrastar).
  const cabeAltura = (y1 - y0) * s <= H - 50;
  const alvo = { s, tx: W / 2 - ((x0 + x1) / 2) * s, ty: cabeAltura ? H / 2 - ((y0 + y1) / 2) * s : 24 - y0 * s };
  if (animar) { mm.visAlvo = alvo; animarMapa(); } else { mm.vis = alvo; aplicarVis(); }
}

// Depois de abrir um ramo, garante que ele aparece inteiro (ou centraliza o nó).
function mostrarRamo(n) {
  const palco = document.getElementById("mm-palco");
  const ids = [n.id, ...(mm.abertos.has(n.id) ? n.f.map((f) => f.id) : [])];
  const { x0, x1, y0, y1 } = limites(ids);
  const W = palco.clientWidth, H = palco.clientHeight, { s } = mm.vis;
  const cabe = (x1 - x0) * s < W - 40 && (y1 - y0) * s < H - 40;
  let { tx, ty } = mm.vis;
  if (cabe) {
    if (x0 * s + tx < 20) tx = 20 - x0 * s;
    if (x1 * s + tx > W - 20) tx = W - 20 - x1 * s;
    if (y0 * s + ty < 20) ty = 20 - y0 * s;
    if (y1 * s + ty > H - 30) ty = H - 30 - y1 * s;
  } else {
    const p = mm.alvo.get(n.id);
    tx = W / 2 - p.x * s;
    ty = H / 2 - p.y * s;
  }
  mm.visAlvo = { tx, ty, s };
}

function zoomEm(fator, cx, cy) {
  const s = Math.max(0.25, Math.min(2.4, mm.vis.s * fator));
  const k = s / mm.vis.s;
  mm.vis = { s, tx: cx - (cx - mm.vis.tx) * k, ty: cy - (cy - mm.vis.ty) * k };
  aplicarVis();
}

// ---------- Detalhe ----------
function caminhoDoNo(n) {
  const partes = [];
  for (let p = n.pai; p; p = p.pai) partes.unshift(p.nivel === 1 ? `${p.pai.f.indexOf(p) + 1}. ${p.r}` : p.r);
  return partes.join(" › ");
}

function renderDetalhe() {
  const caixa = document.getElementById("mm-detalhe");
  if (!caixa) return;
  const n = mmNos.get(mm.sel);
  const termo = termoDoNo(n);
  const usados = new Set(termo ? [termo.id] : []);
  const corpo = n.t
    ? `<p>${comGlossario(n.t, usados)}</p>${termo ? explicacaoTermo(termo) : ""}`
    : termo ? explicacaoTermo(termo) : "";
  const aprendido = mm.aprendidos.has(n.id);
  caixa.innerHTML = `
    ${n.nivel ? `<p class="mm-caminho">${caminhoDoNo(n)}</p>` : `<p class="mm-caminho">Ponto de partida</p>`}
    <h2 style="--cor:${n.cor}">${n.nivel === 1 ? `<b class="mm-num">${n.pai.f.indexOf(n) + 1}</b>` : ""}${n.r}</h2>
    ${corpo}
    ${n.ms ? `<p class="mm-ms"><strong>No mundo Microsoft:</strong> ${n.ms}</p>` : ""}
    ${n.f.length ? `<h3>${n.nivel === 0 ? "Os 14 ramos da trilha" : "Dentro deste tópico"}</h3><div class="mm-filhos">${n.f.map((f, i) => `<button type="button" data-mm-ir="${f.id}" class="${mm.aprendidos.has(f.id) ? "feito" : ""}" style="--cor:${f.cor}">${n.nivel === 0 ? `<b>${i + 1}</b>` : ""}${f.r}</button>`).join("")}</div>` : ""}
    <div class="mm-acoes">
      ${n.nivel ? `<button type="button" class="button ${aprendido ? "secondary" : "primary"}" data-mm-aprender="${n.id}" aria-pressed="${aprendido}">${icon("check")} ${aprendido ? "Já entendi (desmarcar)" : "Já entendi"}</button>` : ""}
      ${termo ? `<button type="button" class="text-button" data-go="glossario" data-ancora="g-${termo.id}">${icon("bulb")} Ver no glossário</button>` : ""}
    </div>`;
}

function atualizarProgresso() {
  const feitos = mm.aprendidos.size;
  const barra = document.getElementById("mm-progresso");
  if (barra) barra.value = feitos;
  const texto = document.getElementById("mm-progresso-texto");
  if (texto) texto.textContent = `Você já entendeu ${feitos} de ${mmFolhasTotal} tópicos`;
}

function selecionar(id, alternar = true) {
  const n = mmNos.get(id);
  for (let p = n.pai; p; p = p.pai) mm.abertos.add(p.id);
  if (alternar && n.f.length) {
    if (mm.sel === id && mm.abertos.has(id)) {
      mm.abertos.delete(id);
      descendentes(n).forEach((d) => mm.abertos.delete(d.id));
    } else mm.abertos.add(id);
  }
  mm.sel = id;
  relayout();
  mostrarRamo(n);
  renderDetalhe();
}

// ---------- Início (chamado pelo app depois de desenhar a página) ----------
function iniciarMapaMental() {
  const palco = document.getElementById("mm-palco");
  if (!palco) return;
  mm.atual = new Map();
  mm.alvo = new Map();
  mm.saindo.clear();
  mm.alvo = calcularLayout();
  sincronizarNos();
  for (const [id, p] of mm.alvo) mm.atual.set(id, { ...p });
  sincronizarNos();
  enquadrar([...mm.alvo.keys()], false);
  desenharLigacoes();
  renderDetalhe();
  atualizarProgresso();

  const ponteiros = new Map();
  let arrasto = null;
  let pinca = null;
  palco.addEventListener("pointerdown", (e) => {
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ponteiros.size === 1) arrasto = { x: e.clientX, y: e.clientY, tx: mm.vis.tx, ty: mm.vis.ty, moveu: false };
    if (ponteiros.size === 2) {
      const [a, b] = [...ponteiros.values()];
      pinca = { d: Math.hypot(a.x - b.x, a.y - b.y), s: mm.vis.s };
      if (arrasto) arrasto.moveu = true;
    }
  });
  palco.addEventListener("pointermove", (e) => {
    if (!ponteiros.has(e.pointerId)) return;
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ponteiros.size === 2 && pinca) {
      const [a, b] = [...ponteiros.values()];
      const r = palco.getBoundingClientRect();
      zoomEm((pinca.s * Math.hypot(a.x - b.x, a.y - b.y) / pinca.d) / mm.vis.s, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      return;
    }
    if (!arrasto) return;
    const dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y;
    if (!arrasto.moveu && Math.hypot(dx, dy) > 5) {
      arrasto.moveu = true;
      palco.setPointerCapture(e.pointerId);
      palco.classList.add("arrastando");
    }
    if (arrasto.moveu) {
      mm.vis.tx = arrasto.tx + dx;
      mm.vis.ty = arrasto.ty + dy;
      aplicarVis();
    }
  });
  const soltar = (e) => {
    ponteiros.delete(e.pointerId);
    if (ponteiros.size < 2) pinca = null;
    if (ponteiros.size === 0 && arrasto) {
      if (arrasto.moveu) {
        mm.ignorarClique = true;
        setTimeout(() => { mm.ignorarClique = false; }, 0);
      }
      arrasto = null;
      palco.classList.remove("arrastando");
    }
  };
  palco.addEventListener("pointerup", soltar);
  palco.addEventListener("pointercancel", soltar);
  palco.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = palco.getBoundingClientRect();
    zoomEm(Math.exp(-e.deltaY * 0.0016), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
}

function pararMapaMental() {
  cancelAnimationFrame(mm.raf);
}

function salvarAprendidos() {
  localStorage.setItem(MM_KEY, JSON.stringify([...mm.aprendidos]));
}

document.addEventListener("click", (event) => {
  const botao = event.target.closest("button");
  if (!botao || !document.getElementById("mm-palco")) return;
  const d = botao.dataset;
  if (d.mm) {
    if (mm.ignorarClique) return;
    selecionar(d.mm);
  } else if (d.mmIr) {
    selecionar(d.mmIr);
    if (mm.lista) return;
    document.getElementById("mm-palco").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else if (d.mmAprender) {
    if (mm.aprendidos.has(d.mmAprender)) mm.aprendidos.delete(d.mmAprender);
    else mm.aprendidos.add(d.mmAprender);
    salvarAprendidos();
    sincronizarNos();
    renderDetalhe();
    atualizarProgresso();
  } else if (d.mmAcao) {
    const palco = document.getElementById("mm-palco");
    const acao = d.mmAcao;
    if (acao === "expandir") {
      mmNos.forEach((n) => { if (n.f.length) mm.abertos.add(n.id); });
      relayout();
      mm.visAlvo = null;
      enquadrar([...calcularLayout().keys()]);
    } else if (acao === "recolher") {
      mm.abertos = new Set(["raiz"]);
      mm.sel = "raiz";
      relayout();
      enquadrar([...calcularLayout().keys()]);
      renderDetalhe();
    } else if (acao === "centralizar") enquadrar([...calcularLayout().keys()]);
    else if (acao === "mais") zoomEm(1.25, palco.clientWidth / 2, palco.clientHeight / 2);
    else if (acao === "menos") zoomEm(0.8, palco.clientWidth / 2, palco.clientHeight / 2);
    else if (acao === "lista") {
      mm.lista = !mm.lista;
      botao.setAttribute("aria-pressed", String(mm.lista));
      botao.textContent = mm.lista ? "Ver como mapa" : "Ver como lista";
      document.getElementById("mm-lista").hidden = !mm.lista;
      document.querySelector(".mm-layout").hidden = mm.lista;
      if (!mm.lista) enquadrar([...mm.alvo.keys()], false);
    }
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "mm-busca") return;
  const busca = normalizar(event.target.value);
  document.querySelectorAll(".mm-no.achado").forEach((el) => el.classList.remove("achado"));
  if (busca.length < 2) return;
  const achados = [...mmNos.values()].filter((n) => n.nivel > 0 && normalizar(`${n.r} ${n.t || ""} ${termoDoNo(n)?.termo || ""}`).includes(busca));
  if (!achados.length) return;
  // Quem tem a palavra no nome vem antes de quem só a cita na explicação.
  achados.sort((a, b) => Number(normalizar(b.r).includes(busca)) - Number(normalizar(a.r).includes(busca)));
  mm.abertos = new Set(["raiz"]);
  achados.forEach((n) => { for (let p = n.pai; p; p = p.pai) mm.abertos.add(p.id); });
  mm.sel = achados[0].id;
  relayout();
  mm.visAlvo = null;
  const ids = achados.map((n) => n.id);
  enquadrar(ids.length > 1 ? ids : [ids[0], ...(achados[0].pai ? [achados[0].pai.id] : [])]);
  requestAnimationFrame(() => ids.forEach((id) => document.querySelector(`.mm-no[data-mm="${CSS.escape(id)}"]`)?.classList.add("achado")));
  renderDetalhe();
});

let mmEstavaEstreito = mmEstreito();
window.addEventListener("resize", () => {
  if (!document.getElementById("mm-palco") || mm.lista) return;
  if (mmEstreito() !== mmEstavaEstreito) {
    mmEstavaEstreito = mmEstreito();
    relayout();
  }
  enquadrar([...mm.alvo.keys()], false);
});
