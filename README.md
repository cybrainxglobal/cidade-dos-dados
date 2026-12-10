# Cidade dos Dados

Um passeio interativo para quem nunca estudou dados. A guia Marina mostra seis conceitos (Data Lake, Data Warehouse, Lakehouse, Data Marts, Data Mesh e Data Fabric) como lugares de uma cidade e resolve o "mistério dos 12 pedidos".

- **Investigação com a Marina:** uma missão interativa em cada parada da cidade (pegar gotas no ar, achar arquivos pelos metadados, esteira de tratamento, elevador do Lakehouse, vitrines, chamados dos bairros, catálogo e cancela). Cada missão rende uma pista e até 3 estrelas; no fim, você resolve o mistério.
- **Cenários reais:** 14 casos (chamados, Pix, estoque, clínica…) com diagrama de fluxo, em que cada etapa mostra o seu lugar na cidade (chuva, lago, esteira, prateleira, vitrine…), e 126 exercícios em três níveis: arrastar e soltar, ordenar, associar, completar lacunas, verdadeiro ou falso e outros.
- **Quiz:** 300 perguntas com explicação em cada resposta.
- **Glossário da Marina:** 120 palavras de dados (metadados, ETL, pipeline, Spark, Databricks, CI/CD, Kafka, modelagem dimensional, LGPD…) explicadas em linguagem do dia a dia, cada uma com a analogia da cidade e um exemplo. Os lugares e as práticas principais trazem um cenário real no ambiente Microsoft (Fabric, Data Factory, OneLake, Databricks, Power BI, Purview, Azure DevOps), explicando a entrada, o processamento e a saída dos dados. Nas explicações do site, as palavras sublinhadas abrem a definição.
- **Mapa mental:** a trilha da engenharia de dados em 14 ramos e 150 tópicos, inspirada no [Data Engineer Roadmap do roadmap.sh](https://roadmap.sh/data-engineer). Dá para abrir os ramos, buscar, arrastar, aproximar, ver como lista e marcar o que já entendeu (o progresso fica salvo no navegador).
- **Três idiomas:** português, inglês e espanhol. As bandeirinhas no canto direito do cabeçalho trocam o idioma, que fica salvo no navegador. Também dá para abrir direto com `?lang=en` ou `?lang=es` no endereço.
- **Cidade em 3D:** uma maquete low-poly desenhada em `<canvas>` (sem bibliotecas) em que os pacotes de dados percorrem a cidade em três percursos guiados: o lote do caixa (ETL), os cliques em tempo real (Lakehouse com bronze, prata e ouro) e um produto de dados (Data Mesh e Data Fabric). Cada parada mostra a fase e o equivalente no ambiente Microsoft.

O site é estático (HTML, CSS e JavaScript, sem dependências) e fica na pasta `dist/`. Para abrir localmente, sirva essa pasta com qualquer servidor estático, por exemplo:

```bash
cd dist && python3 -m http.server 8000
```

## Idiomas

- `dist/textos.js` escolhe o idioma e traduz os textos curtos da interface; as traduções ficam em `dist/traducoes.js`.
- O conteúdo (paradas, cenários, exercícios, quiz, missões, glossário, mapa mental e textos do 3D) fica em `dist/dados/pt`, `dist/dados/en` e `dist/dados/es`, com os mesmos arquivos e a mesma estrutura. Os ids e os códigos usados pela lógica são iguais nos três idiomas; só os textos mudam (e os nomes das tabelas que aparecem no catálogo da missão das estradas).
- Nomes próprios da história (Dona Lu, Marina), valores em R$ e o Pix continuam os mesmos, com uma explicação curta onde é preciso.

A cada envio para a branch `main`, o GitHub Actions publica a pasta `dist/` no GitHub Pages.
