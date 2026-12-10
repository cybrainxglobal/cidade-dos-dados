// Glossário da Marina: palavras de dados explicadas sem complicação.
// formas: jeitos de a palavra aparecer nos textos (minúsculas). A primeira vez que uma delas
// aparece numa explicação, ela vira um botão que abre a definição.
// Campos: id, termo, grupo, formas, simples (o que é), cidade (analogia, opcional), exemplo (opcional).

const gruposGlossario = ["Os lugares da cidade", "O caminho dos dados", "Formatos e ferramentas", "Qualidade e regras", "Acesso e privacidade"];

const glossario = [
  // ---------- Os lugares da cidade ----------
  { id: "data-lake", termo: "Data Lake", grupo: 0, formas: ["data lake", "lago de dados"],
    simples: "Um grande depósito que guarda dados de todo tipo (planilhas, fotos, áudios, arquivos de sistemas) do jeito que chegaram, sem mexer.",
    cidade: "O lago, para onde a chuva de dados escorre.",
    exemplo: "Guardar o arquivo do caixa exatamente como ele foi enviado, inclusive com o reenvio." },
  { id: "data-warehouse", termo: "Data Warehouse", grupo: 0, formas: ["data warehouse", "armazém de dados"],
    simples: "Um armazém de dados já conferidos e organizados em tabelas, prontos para relatórios e comparações.",
    cidade: "O supermercado: só vai para a prateleira o que passou pela esteira.",
    exemplo: "A tabela com os 9 pedidos confirmados do domingo." },
  { id: "lakehouse", termo: "Lakehouse", grupo: 0, formas: ["lakehouse"],
    simples: "Lago e armazém na mesma base: os arquivos originais e as tabelas tratadas convivem, em camadas.",
    cidade: "O prédio: subsolo (bronze) com os originais, térreo (prata) com os dados limpos e cobertura (ouro) com os números prontos.",
    exemplo: "Recalcular as vendas com uma regra nova sem pedir os arquivos de novo." },
  { id: "camadas", termo: "Bronze, prata e ouro", grupo: 0, formas: ["bronze, prata e ouro", "camada ouro", "camada prata", "camada bronze"],
    simples: "Um jeito comum de dividir os dados por grau de tratamento: bronze é o original, prata é o dado limpo e ouro é o número pronto para decidir.",
    cidade: "Os três andares do prédio do Lakehouse." },
  { id: "data-mart", termo: "Data Mart", grupo: 0, formas: ["data marts", "data mart", "marts", "mart"],
    simples: "Um recorte dos dados feito para uma área ou público, com só o que ele precisa.",
    cidade: "As lojas especializadas: cada vitrine atende um público.",
    exemplo: "A vitrine do Financeiro, com pagamentos e estornos, sem o telefone do cliente." },
  { id: "data-mesh", termo: "Data Mesh", grupo: 0, formas: ["data mesh", "mesh"],
    simples: "Um jeito de organizar a empresa em que cada área cuida dos dados que conhece melhor e os entrega para as outras como um produto.",
    cidade: "Os bairros: cada um é dono dos seus dados e segue as regras comuns da cidade.",
    exemplo: "O Financeiro é dono dos pagamentos e responde quando um estorno some." },
  { id: "data-fabric", termo: "Data Fabric", grupo: 0, formas: ["data fabric"],
    simples: "Uma camada que conecta dados espalhados pela empresa: ajuda a achar (catálogo), a liberar o acesso (permissões) e a cruzar os dados sem copiar tudo para um lugar só.",
    cidade: "As estradas inteligentes, com placas, cancelas e cruzamentos.",
    exemplo: "Achar a tabela de pagamentos no catálogo e cruzá-la com os pedidos, com acesso autorizado." },
  { id: "microsoft-fabric", termo: "Microsoft Fabric", grupo: 0, formas: ["microsoft fabric"],
    simples: "O nome de uma plataforma de dados da Microsoft. Apesar do nome, não é a mesma coisa que o conceito Data Fabric.",
    exemplo: "OneLake, Fabric Warehouse e Fabric Lakehouse fazem parte dela." },

  // ---------- O caminho dos dados ----------
  { id: "ingestao", termo: "Ingestão", grupo: 1, formas: ["ingestão", "ingerir"],
    simples: "Trazer os dados das fontes (site, caixa, banco) para dentro da plataforma de dados.",
    cidade: "A chuva caindo e escorrendo para o lago." },
  { id: "etl", termo: "ETL", grupo: 1, formas: ["etl"],
    simples: "Extrair, Transformar e Carregar: tirar os dados da fonte, tratar (tirar cópias, aplicar regras) e guardar no destino.",
    cidade: "A esteira do supermercado.",
    exemplo: "Tirar as 2 cópias e o estorno antes de pôr os pedidos na prateleira." },
  { id: "elt", termo: "ELT", grupo: 1, formas: ["elt"],
    simples: "A mesma ideia do ETL em outra ordem: primeiro os dados são carregados no destino e depois tratados lá dentro." },
  { id: "lote", termo: "Lote", grupo: 1, formas: ["lotes", "lote"],
    simples: "Um pacote de dados enviado de uma vez, como todas as vendas da manhã num arquivo só.",
    exemplo: "Os arquivos lote_a.csv e lote_b.csv que o caixa da feira mandou." },
  { id: "tempo-real", termo: "Tempo real", grupo: 1, formas: ["tempo real"],
    simples: "Quando os dados chegam quase no mesmo instante em que acontecem, sem esperar juntar um lote." },
  { id: "metadados", termo: "Metadados", grupo: 1, formas: ["metadados", "metadado"],
    simples: "Dados sobre o dado: de onde veio, quando chegou, o que contém e quem cuida.",
    cidade: "As etiquetas do lago e as placas das estradas.",
    exemplo: "Fonte: Caixa da feira · Chegou: domingo, 11h05 · Conteúdo: fichas #202 e #207." },
  { id: "catalogo", termo: "Catálogo de dados", grupo: 1, formas: ["catálogo de dados", "catálogo"],
    simples: "Uma lista pesquisável dos dados da empresa, com descrição, dono, data de atualização e o caminho para pedir acesso.",
    cidade: "As placas das estradas inteligentes." },
  { id: "linhagem", termo: "Linhagem", grupo: 1, formas: ["linhagem"],
    simples: "O mapa de onde um dado veio e por quais etapas passou até chegar ao relatório.",
    cidade: "O caminho Caixa → Lago → Prateleira → Vitrine.",
    exemplo: "Descobrir que o painel da Dona Lu lia as fichas cruas do lago." },
  { id: "produto-de-dados", termo: "Produto de dados", grupo: 1, formas: ["produtos de dados", "produto de dados"],
    simples: "Um conjunto de dados entregue com cuidado de produto: tem dono, descrição, atualização combinada e um jeito de pedir acesso.",
    cidade: "O selo que o bairro do Financeiro carimba nos pagamentos." },
  { id: "dominio", termo: "Domínio", grupo: 1, formas: ["domínios", "domínio"],
    simples: "Uma área de negócio que conhece bem um assunto, como Vendas ou Financeiro.",
    cidade: "Um bairro da cidade." },
  { id: "governanca-federada", termo: "Governança federada", grupo: 1, formas: ["governança federada"],
    simples: "Regras comuns para todos, com cada área cuidando dos próprios dados.",
    cidade: "As leis valem para a cidade inteira, mas cada bairro cuida das suas ruas." },
  { id: "governanca", termo: "Governança de dados", grupo: 1, formas: ["governança"],
    simples: "O conjunto de regras e de responsáveis que garante que os dados sejam confiáveis, seguros e bem usados." },
  { id: "autosservico", termo: "Autosserviço", grupo: 1, formas: ["autosserviço", "autoatendimento"],
    simples: "Ferramentas que deixam cada área achar e usar os dados sozinha, sem pedir tudo a uma equipe central." },

  // ---------- Formatos e ferramentas ----------
  { id: "api", termo: "API", grupo: 2, formas: ["apis", "api"],
    simples: "Um guichê combinado entre sistemas: um sistema pede uma informação e o outro responde num formato conhecido.",
    exemplo: "A loja pergunta à transportadora onde está o pacote e recebe a resposta." },
  { id: "json", termo: "JSON", grupo: 2, formas: ["json"],
    simples: "Um formato de texto que organiza os dados em pares de nome e valor. É muito usado nas respostas de APIs.",
    exemplo: "rastreio: BR123 · situação: Entregue." },
  { id: "csv", termo: "CSV", grupo: 2, formas: ["csv"],
    simples: "Uma tabela gravada como texto simples: uma linha por registro e as colunas separadas por vírgula ou ponto e vírgula." },
  { id: "xlsx", termo: "XLSX", grupo: 2, formas: ["xlsx"],
    simples: "O arquivo do Excel. Pode ter várias abas, fórmulas e formatação." },
  { id: "sql", termo: "SQL", grupo: 2, formas: ["sql"],
    simples: "A linguagem usada para fazer perguntas às tabelas, como “quanto vendemos por dia?”." },
  { id: "banco-operacional", termo: "Banco de dados operacional", grupo: 2, formas: ["banco operacional", "banco de dados operacional"],
    simples: "O banco que registra o dia a dia, uma operação por vez, como o sistema do caixa. É feito para atender rápido, não para análises pesadas." },
  { id: "erp", termo: "ERP", grupo: 2, formas: ["erp"],
    simples: "O sistema que registra a operação da empresa inteira: vendas, compras, estoque, notas fiscais e finanças.",
    exemplo: "SAP S/4HANA." },
  { id: "bucket", termo: "Bucket", grupo: 2, formas: ["buckets", "bucket"],
    simples: "Nome que a AWS e o Google dão a uma grande “pasta” na nuvem onde os arquivos ficam guardados." },
  { id: "delta-iceberg", termo: "Delta e Iceberg", grupo: 2, formas: ["delta", "iceberg"],
    simples: "Formatos que guardam, junto com os arquivos, um índice dizendo quais arquivos formam a tabela. Assim, várias ferramentas leem os arquivos como se fossem uma tabela só." },
  { id: "colunar", termo: "Formato colunar (Parquet)", grupo: 2, formas: ["formato colunar", "colunar", "parquet"],
    simples: "Um formato que guarda os dados coluna por coluna. Se a pergunta usa só duas colunas, a ferramenta lê só essas duas: fica mais rápido e mais barato." },
  { id: "particao", termo: "Partição", grupo: 2, formas: ["particionar", "partições", "partição"],
    simples: "Dividir os arquivos em pastas, por exemplo uma por dia, para que a consulta pule o que não interessa." },
  { id: "mecanismo-consulta", termo: "Ferramenta de consulta", grupo: 2, formas: ["mecanismo de consulta", "ferramenta de consulta"],
    simples: "A ferramenta que recebe a pergunta (em SQL, por exemplo), lê os dados e devolve a resposta.",
    exemplo: "Amazon Athena e BigQuery." },
  { id: "modelo-semantico", termo: "Modelo semântico", grupo: 2, formas: ["modelo semântico"],
    simples: "No Power BI, a parte que guarda as regras de cálculo (as medidas) e as ligações entre as tabelas. Vários relatórios podem usar o mesmo modelo.",
    cidade: "A régua comum: todo relatório mede do mesmo jeito." },
  { id: "visao", termo: "Visão", grupo: 2, formas: ["visão sql", "visão autorizada", "visões autorizadas"],
    simples: "Uma consulta salva que aparece como se fosse uma tabela. Mostra só as linhas e colunas de que um público precisa.",
    cidade: "Uma vitrine montada sem tirar os produtos do estoque." },
  { id: "conector", termo: "Conector", grupo: 2, formas: ["conectores", "conector"],
    simples: "Uma peça pronta que ensina uma ferramenta a conversar com outro sistema: uma API, um banco ou uma planilha." },
  { id: "atalho", termo: "Atalho", grupo: 2, formas: ["atalhos", "atalho"],
    simples: "Um apontamento para dados que continuam em outro lugar, como um atalho no computador: dá para usar sem copiar." },

  // ---------- Qualidade e regras ----------
  { id: "duplicata", termo: "Duplicata", grupo: 3, formas: ["duplicatas", "duplicata", "deduplicar", "duplicação"],
    simples: "O registro repetido de um mesmo acontecimento. Deduplicar é reconhecer e tirar essas repetições.",
    cidade: "As cópias do reenvio do caixa: #202 e #207." },
  { id: "identificador", termo: "Identificador (chave)", grupo: 3, formas: ["identificadores", "identificador", "chave comum"],
    simples: "Um código único que aponta para uma coisa só, como o número do pedido. É a chave para ligar uma tabela à outra.",
    exemplo: "id_pedido #205." },
  { id: "cruzamento", termo: "Cruzar tabelas", grupo: 3, formas: ["cruzamento", "cruzar", "junção", "junções"],
    simples: "Juntar duas tabelas usando uma coluna em comum, como ligar cada pedido ao seu pagamento pelo id_pedido.",
    cidade: "O cruzamento das estradas, onde dados de bairros diferentes se encontram." },
  { id: "metrica", termo: "Métrica", grupo: 3, formas: ["métricas", "métrica"],
    simples: "Um número definido com uma regra clara, como “pedidos confirmados por dia”." },
  { id: "indicador", termo: "Indicador", grupo: 3, formas: ["indicadores", "indicador"],
    simples: "Uma métrica usada para acompanhar se as coisas vão bem, como “% de entregas no prazo”." },
  { id: "agregado", termo: "Agregado", grupo: 3, formas: ["agregados", "agregado", "agregação", "agregar"],
    simples: "Um resumo que junta vários registros num número só: total por dia, média por turno." },
  { id: "estorno", termo: "Estorno", grupo: 3, formas: ["estornos", "estorno", "estornado"],
    simples: "A devolução do dinheiro de um pagamento. Pedido estornado não conta como venda.",
    cidade: "O pedido #205 da Dona Lu." },
  { id: "conciliacao", termo: "Conciliação", grupo: 3, formas: ["conciliação", "conciliar"],
    simples: "Conferir duas fontes independentes, como o extrato do banco e a lista de pedidos, para ver se contam a mesma história." },
  { id: "reprocessar", termo: "Reprocessar", grupo: 3, formas: ["reprocessar", "reprocessamento"],
    simples: "Refazer o tratamento a partir dos dados originais, por exemplo quando uma regra muda." },
  { id: "utc", termo: "UTC e fuso horário", grupo: 3, formas: ["utc", "fuso"],
    simples: "UTC é a hora de referência mundial. Brasília fica 3 horas atrás: 14h em UTC são 11h em Brasília." },
  { id: "amostra", termo: "Amostra", grupo: 3, formas: ["amostra"],
    simples: "A quantidade de casos usada num cálculo. Uma média feita com poucas respostas pode enganar." },
  { id: "contrato-de-dados", termo: "Contrato de dados", grupo: 3, formas: ["contrato de dados"],
    simples: "Um acordo entre quem produz e quem usa um dado: quais campos vêm, com que qualidade e como as mudanças serão avisadas." },

  // ---------- Acesso e privacidade ----------
  { id: "permissao", termo: "Permissão de acesso", grupo: 4, formas: ["permissões", "permissão", "controle de acesso"],
    simples: "A regra que diz quem pode ver ou mudar cada dado.",
    cidade: "A cancela das estradas inteligentes." },
  { id: "menor-privilegio", termo: "Menor privilégio", grupo: 4, formas: ["menor privilégio"],
    simples: "Cada pessoa recebe só o acesso de que precisa para o seu trabalho, nada a mais." },
  { id: "auditoria", termo: "Auditoria", grupo: 4, formas: ["auditoria", "auditar"],
    simples: "O registro de quem acessou ou mudou o quê, e quando. Serve para investigar e para provar o que aconteceu." },
  { id: "lgpd", termo: "LGPD", grupo: 4, formas: ["lgpd"],
    simples: "A Lei Geral de Proteção de Dados: a lei brasileira que diz como empresas podem coletar e usar dados pessoais." },
  { id: "dado-sensivel", termo: "Dado pessoal sensível", grupo: 4, formas: ["dados pessoais sensíveis", "dados sensíveis", "dado sensível"],
    simples: "Dados pessoais que pedem cuidado extra pela LGPD, como saúde, religião e biometria." },
  { id: "pseudonimizacao", termo: "Pseudonimização", grupo: 4, formas: ["pseudonimização", "pseudonimizar", "pseudonimizado"],
    simples: "Trocar nome e documento por um código. Continua sendo dado pessoal, porque quem tem a tabela de códigos consegue voltar à pessoa." },
  { id: "anonimizacao", termo: "Anonimização", grupo: 4, formas: ["anonimização", "anonimizados", "anonimizar", "anônimo"],
    simples: "Tirar qualquer jeito razoável de descobrir quem é a pessoa. Um dado anonimizado deixa de ser dado pessoal." },
  { id: "retencao", termo: "Prazo de guarda (retenção)", grupo: 4, formas: ["retenção", "prazo de guarda"],
    simples: "Por quanto tempo um dado pode ficar guardado antes de ser apagado." }
];

// Uma expressão só com todas as formas, das mais longas para as mais curtas,
// para "data mart" ganhar de "mart" e "governança federada" ganhar de "governança".
const termoPorForma = new Map(glossario.flatMap((g) => g.formas.map((forma) => [forma, g])));
const formasGlossario = [...termoPorForma.keys()].sort((a, b) => b.length - a.length)
  .map((forma) => forma.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const regexGlossario = new RegExp(`(?<![\\p{L}\\p{N}_])(${formasGlossario.join("|")})(?![\\p{L}\\p{N}_])`, "giu");

// Transforma em botão a primeira menção de cada termo. "usados" pode ser compartilhado entre
// vários trechos da mesma página, para a mesma palavra não ficar sublinhada em todo parágrafo.
// Só mexe no texto: o que está dentro de <tags> e de botões já existentes fica como está.
function comGlossario(texto, usados = new Set(), limite = 4) {
  let novos = 0;
  let dentroDeBotao = false;
  return String(texto).split(/(<[^>]+>)/).map((parte) => {
    if (parte.startsWith("<")) {
      if (/^<button\b/i.test(parte)) dentroDeBotao = true;
      if (/^<\/button>/i.test(parte)) dentroDeBotao = false;
      return parte;
    }
    if (dentroDeBotao) return parte;
    return parte.replace(regexGlossario, (achado) => {
      const termo = termoPorForma.get(achado.toLowerCase());
      if (!termo || usados.has(termo.id) || novos >= limite) return achado;
      usados.add(termo.id);
      novos += 1;
      return `<button type="button" class="termo" data-termo="${termo.id}" aria-label="${achado}: o que é ${termo.termo}?">${achado}</button>`;
    });
  }).join("");
}

function explicacaoTermo(termo) {
  return `<p>${termo.simples}</p>
    ${termo.cidade ? `<p class="termo-cidade"><strong>Na cidade:</strong> ${termo.cidade}</p>` : ""}
    ${termo.exemplo ? `<p class="termo-exemplo"><strong>Exemplo:</strong> ${termo.exemplo}</p>` : ""}`;
}

function renderGlossario() {
  return `<section class="glossario">
    <div class="section-lead"><div class="eyebrow">${icon("bulb")} Glossário da Marina</div>
      <h1 tabindex="-1">Palavras de dados, sem complicação<span class="title-dot">.</span></h1>
      <p>Encontrou uma palavra difícil? Ela está aqui, explicada em linguagem do dia a dia e ligada a um lugar da cidade. Nas explicações do site, as palavras sublinhadas também abrem a definição.</p></div>
    <label class="glossario-busca">${icon("filter")}<span class="sr-only">Buscar palavra</span><input type="search" id="glossario-busca" placeholder="Buscar palavra… (ex.: metadados)" autocomplete="off"></label>
    <p class="glossario-vazio" id="glossario-vazio" hidden>Nenhuma palavra encontrada. Tente outra grafia.</p>
    ${gruposGlossario.map((grupo, i) => `<section class="glossario-grupo" aria-labelledby="grupo-${i}">
      <h2 id="grupo-${i}">${grupo}</h2>
      <div class="glossario-grade">${glossario.filter((g) => g.grupo === i).map((g) => `<article class="termo-card" id="g-${g.id}" data-busca="${normalizar(`${g.termo} ${g.formas.join(" ")} ${g.simples} ${g.cidade || ""} ${g.exemplo || ""}`)}">
        <h3>${g.termo}</h3>${explicacaoTermo(g)}</article>`).join("")}</div>
    </section>`).join("")}
  </section>`;
}

function filtrarGlossario(valor) {
  const busca = normalizar(valor);
  let visiveis = 0;
  document.querySelectorAll(".termo-card").forEach((card) => {
    const mostra = !busca || card.dataset.busca.includes(busca);
    card.hidden = !mostra;
    if (mostra) visiveis += 1;
  });
  document.querySelectorAll(".glossario-grupo").forEach((grupo) => {
    grupo.hidden = !grupo.querySelector(".termo-card:not([hidden])");
  });
  document.getElementById("glossario-vazio").hidden = visiveis > 0;
}

document.addEventListener("input", (event) => {
  if (event.target.id === "glossario-busca") filtrarGlossario(event.target.value);
});
