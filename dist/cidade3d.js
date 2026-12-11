// Cidade dos Dados em 3D: uma maquete low-poly desenhada em <canvas> 2D, sem bibliotecas.
// Pacotes de dados percorrem a cidade em vários percursos: o lote do caixa (por dois caminhos:
// lago + supermercado ou Lakehouse), os cliques em tempo real, o Data Fabric,
// as lojas ou os bairros (Data Mart × Data Mesh, com as paradas lado a lado) e o espelhamento do banco.
// Alguns lugares podem ser vistos por dentro: as paredes da frente somem, como numa casa de bonecas.
// O grupo "Por dentro dos lugares" visita, estação por estação, o supermercado (Data Warehouse),
// o prédio (Lakehouse), a usina (Spark) e a oficina do código (CI/CD).
// Também há simulações de falha ("E se der errado?") e um jogo de perguntas ("Desafio na maquete").
// A cidade tem dia e noite (de dia, streaming; à noite, carga em lote), carros conforme o volume de dados,
// gente nas ruas e um minimapa que mostra para onde a câmera está olhando.

// ---------- Vetores e cores ----------
const V3 = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  lerp: (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
};
const rgb3 = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const LUZ3 = V3.norm([-0.45, 0.85, 0.5]);
const NEVOA3 = [236, 239, 226];
const PERTO3 = 0.6;
// Quem pediu menos movimento no sistema vê as mudanças de uma vez, sem animação
const REDUZIR3 = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function newell3(pts) {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    x += (a[1] - b[1]) * (a[2] + b[2]);
    y += (a[2] - b[2]) * (a[0] + b[0]);
    z += (a[0] - b[0]) * (a[1] + b[1]);
  }
  return V3.norm([x, y, z]);
}

function sombra3(cor, n, brilho = 0) {
  const d = Math.max(0, V3.dot(n, LUZ3));
  const k = 0.55 + 0.45 * d + 0.07 * n[1] + brilho;
  return [Math.min(255, cor[0] * k + 8 * d), Math.min(255, cor[1] * k + 4 * d), Math.min(255, cor[2] * k)];
}

// Uma face plana: pontos no sentido anti-horário vistos de fora (a normal aponta para fora).
function F3(pts, cor, op = {}) {
  const p = op.map ? pts.map(op.map) : pts;
  const n = newell3(p);
  const c = sombra3(typeof cor === "string" ? rgb3(cor) : cor, n, op.brilho || 0);
  // piso: chão de um interior; teto: some quando o lugar é visto por dentro; alfa: vidro.
  // luz: janela ou lâmpada que acende à noite; acesa: tela ou luz que brilha igual de dia e de noite.
  return { p, n, c, cs: `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`, cull: op.cull !== false, dec: null, piso: !!op.piso, teto: !!op.teto, alfa: op.alfa || 0,
    luz: !!op.luz, acesa: !!op.acesa || (op.brilho || 0) >= 0.2 };
}

// Face no chão sempre virada para cima.
function chao3(pts, cor, op = {}) {
  const f = F3(pts, cor, op);
  return f.n[1] < 0 ? F3([...pts].reverse(), cor, op) : f;
}

function semente3(s) {
  return () => {
    s |= 0; s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Peças da maquete ----------
// Caixa: devolve [topo, +z, -z, +x, -x] (e a base, se pedida).
function caixa3(x0, y0, z0, x1, y1, z1, cor, op = {}) {
  const fs = [
    F3([[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]], op.topo || cor, op),
    F3([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cor, op),
    F3([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], cor, op),
    F3([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], cor, op),
    F3([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], cor, op)
  ];
  if (op.base) fs.push(F3([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], cor, op));
  return fs;
}

function prisma3(cx, cz, y0, y1, r0, r1, lados, cor, op = {}) {
  const rot = op.rot || 0;
  const pt = (i, r, y) => { const a = rot + (i / lados) * Math.PI * 2; return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]; };
  const fs = [];
  for (let i = 0; i < lados; i++) {
    if (r1 > 0.001) fs.push(F3([pt(i + 1, r0, y0), pt(i, r0, y0), pt(i, r1, y1), pt(i + 1, r1, y1)], cor, op));
    else fs.push(F3([pt(i + 1, r0, y0), pt(i, r0, y0), [cx, y1, cz]], cor, op));
  }
  if (r1 > 0.001) fs.push(F3(Array.from({ length: lados }, (_, i) => pt(lados - 1 - i, r1, y1)), op.topo || cor, op));
  return fs;
}

function esfera3(cx, cy, cz, r, cor, op = {}) {
  const seg = op.seg || 7, an = op.aneis || 4, ach = op.achatar || 1;
  const v = (j, i) => {
    const th = (j / an) * Math.PI, ph = (i / seg) * Math.PI * 2 + (op.rot || 0);
    return [cx + Math.sin(th) * Math.cos(ph) * r, cy + Math.cos(th) * r * ach, cz + Math.sin(th) * Math.sin(ph) * r];
  };
  const fs = [];
  for (let j = 0; j < an; j++) {
    for (let i = 0; i < seg; i++) {
      if (j === 0) fs.push(F3([v(0, i), v(1, i + 1), v(1, i)], cor, op));
      else if (j === an - 1) fs.push(F3([v(j, i), v(j, i + 1), v(an, i)], cor, op));
      else fs.push(F3([v(j, i), v(j, i + 1), v(j + 1, i + 1), v(j + 1, i)], cor, op));
    }
  }
  return fs;
}

// Telhado de duas águas com a cumeeira no eixo X; "faixas" alterna cores (toldo listrado).
function telhado3(x0, z0, x1, z1, y0, h, cor, op = {}) {
  const zc = (z0 + z1) / 2, yr = y0 + h, faixas = op.faixas || 1, fs = [];
  for (let k = 0; k < faixas; k++) {
    const a = x0 + ((x1 - x0) * k) / faixas, b = x0 + ((x1 - x0) * (k + 1)) / faixas;
    const c = op.cores ? op.cores[k % op.cores.length] : cor;
    fs.push(F3([[a, y0, z1], [b, y0, z1], [b, yr, zc], [a, yr, zc]], c, op));
    fs.push(F3([[b, y0, z0], [a, y0, z0], [a, yr, zc], [b, yr, zc]], c, op));
  }
  fs.push(F3([[x1, y0, z1], [x1, y0, z0], [x1, yr, zc]], op.empena || cor, op));
  fs.push(F3([[x0, y0, z0], [x0, y0, z1], [x0, yr, zc]], op.empena || cor, op));
  return fs;
}

// Janelas desenhadas por cima de uma parede (pontos da parede: [base-esq, base-dir, topo-dir, topo-esq]).
function janelas3(face, op = {}) {
  const { cols = 3, linhas = 1, cor = "#33505a", mx = 0.14, my = 0.22, v0 = 0, v1 = 1 } = op;
  const [bl, br, , tl] = face.p, n = face.n;
  const P = (u, v) => [0, 1, 2].map((k) => bl[k] + (br[k] - bl[k]) * u + (tl[k] - bl[k]) * v + n[k] * 0.03);
  const cw = 1 / cols, lh = (v1 - v0) / linhas, ds = [];
  for (let c = 0; c < cols; c++) {
    for (let l = 0; l < linhas; l++) {
      const u0 = c * cw + cw * mx, u1 = (c + 1) * cw - cw * mx;
      const a = v0 + l * lh + lh * my, b = v0 + (l + 1) * lh - lh * my;
      // À noite, umas 7 em cada 10 janelas ficam acesas (sempre as mesmas)
      const acende = op.luz !== false && (c * 5 + l * 3 + Math.round(Math.abs(bl[0] * 7 + bl[2] * 3))) % 10 < 7;
      ds.push(F3([P(u0, a), P(u1, a), P(u1, b), P(u0, b)], cor, { cull: false, luz: acende, acesa: !!op.acesa }));
    }
  }
  face.dec = (face.dec || []).concat(ds);
}

function rotaY3(cx, cz, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  return (p) => [cx + p[0] * c - p[2] * s, p[1], cz + p[0] * s + p[2] * c];
}

// ---------- Lugares, rótulos e percursos ----------
const LUGARES3D = [
  { id: "feira", p: [-20.4, 3.6, 8], termo: "banco-operacional" },
  { id: "nuvem", p: [-15, 12.2, -3], termo: "ingestao" },
  { id: "lago", p: [-16.2, 1.4, -3.2], termo: "data-lake" },
  { id: "esteira", p: [-6.7, 2.8, -5.1], termo: "etl" },
  { id: "mercado", p: [0, 4.4, -8], termo: "data-warehouse" },
  { id: "predio", p: [15, 8.3, -11], termo: "lakehouse" },
  { id: "lojas", p: [-6, 3.6, 12.5], termo: "data-mart" },
  { id: "bairros", p: [15.8, 3.8, 12], termo: "data-mesh" },
  { id: "estradas", p: [6, 2.6, 5.5], termo: "data-fabric" },
  { id: "antena", p: [24, 9.6, -2], termo: "streaming" },
  { id: "torre", p: [-7, 10.4, 4.6], termo: "orquestracao" },
  { id: "banco", p: [-9, 5.4, -16], termo: "banco-operacional" },
  { id: "usina", p: [12.3, 6.4, -17.3], termo: "spark" },
  { id: "estacao", p: [19.8, 3.9, 0], termo: "mensageria" },
  { id: "oficina", p: [-1.25, 4.6, -17.25], termo: "ci-cd" }
];
// Etiquetas menores. "dentro" só aparece quando o lugar é visto por dentro (e "andar", só naquele andar).
const DETALHES3D = [
  { grupo: "predio", p: [12.4, 5.8, -9], termo: "camadas" },
  { grupo: "predio", p: [12.4, 3.45, -9], termo: "camadas" },
  { grupo: "predio", p: [12.4, 1.1, -9], termo: "camadas" },
  { grupo: "lojas", p: [-10, 2.8, 11], termo: "data-mart" },
  { grupo: "lojas", p: [-6, 2.8, 11], termo: "data-mart" },
  { grupo: "lojas", p: [-2, 2.8, 11], termo: "data-mart" },
  { grupo: "bairros", p: [11.4, 2.6, 11.2], termo: "dominio" },
  { grupo: "bairros", p: [19.4, 2.6, 9.4], termo: "dominio" },
  { grupo: "bairros", p: [16.3, 2.6, 15.4], termo: "dominio" },
  { grupo: "estradas", p: [11, 2.5, 5], termo: "catalogo" },
  { grupo: "estradas", p: [8.4, 1.7, 4.6], termo: "permissao" },
  // Por dentro do prédio do Lakehouse
  { dentro: "predio", andar: 0, p: [13.8, 1.7, -10], termo: "delta-iceberg" },
  { dentro: "predio", andar: 0, p: [16.3, 1.75, -12.2], termo: "delta-iceberg" },
  { dentro: "predio", andar: 2.35, p: [16.2, 3.9, -12.1], termo: "notebook" },
  { dentro: "predio", andar: 4.7, p: [14.4, 6.6, -12.8], termo: "agregado" },
  // Por dentro do supermercado: o esquema estrela
  { dentro: "mercado", p: [0, 0.75, -7.9], termo: "fato-dimensao" },
  { dentro: "mercado", p: [-0.85, 0.95, -8.45], termo: "fato-dimensao" },
  { dentro: "mercado", p: [0.85, 0.95, -8.45], termo: "fato-dimensao" },
  { dentro: "mercado", p: [-0.85, 0.95, -7.35], termo: "fato-dimensao" },
  { dentro: "mercado", p: [0.85, 0.95, -7.35], termo: "fato-dimensao" },
  // Usina, torre, banco e oficina
  { dentro: "usina", p: [12.3, 1.75, -16.2], termo: "spark" },
  { dentro: "usina", p: [12.3, 2.1, -18.1], termo: "spark" },
  { dentro: "torre", p: [-7, 7.45, 4.6], termo: "dag" },
  { dentro: "banco", p: [-9, 2.05, -16.6], termo: "oltp-olap" },
  { dentro: "banco", p: [-9.6, 1.45, -14.7], termo: "cdc" },
  { dentro: "oficina", p: [-3, 1.85, -17.7], termo: "git" },
  { dentro: "oficina", p: [-1.3, 1.75, -17.3], termo: "pull-request" },
  { dentro: "oficina", p: [0.6, 2.55, -17.3], termo: "testes" },
  { grupo: "oficina", p: [3.1, 2.3, -17.6], termo: "ambientes" },
  { grupo: "oficina", p: [5.3, 2.3, -17.6], termo: "ambientes" },
  { grupo: "estacao", p: [19.8, 1.3, -4.2], termo: "particao" },
  { grupo: "banco", p: [-11.55, 1.55, -10.05], termo: "mirroring" },
  { grupo: "estradas", p: [9.6, 2.45, 4.6], termo: "auditoria" },
  // Estações por dentro do supermercado e do prédio (só aparecem com a câmera perto, junto da estação)
  { dentro: "mercado", estacao: true, p: [-2.75, 0.8, -6.45], termo: "elt" },
  { dentro: "mercado", estacao: true, p: [-2.6, 1.8, -8.3], termo: "qualidade-dados" },
  { dentro: "mercado", estacao: true, p: [-1.6, 1.85, -9.9], termo: "sql" },
  { dentro: "mercado", estacao: true, p: [0, 1.95, -9.9], termo: "scd" },
  { dentro: "mercado", estacao: true, p: [1.9, 1.75, -9.85], termo: "colunar" },
  { dentro: "mercado", estacao: true, p: [2.6, 1, -8.65], termo: "rls" },
  { dentro: "mercado", estacao: true, p: [2.5, 1.35, -6.75], termo: "modelo-semantico" },
  { dentro: "predio", estacao: true, andar: 2.35, p: [14.9, 3.45, -9.9], termo: "delta-iceberg" },
  { dentro: "predio", estacao: true, andar: 4.7, p: [13.75, 6.05, -12], termo: "particao" },
  { dentro: "predio", estacao: true, andar: 4.7, p: [16.6, 5.75, -11.55], termo: "unity-catalog" },
  { dentro: "predio", estacao: true, andar: 4.7, p: [15, 6.05, -9.27], termo: "direct-lake" },
  { dentro: "predio", estacao: true, andar: 4.7, p: [15, 5.45, -11], termo: "fato-dimensao" },
  // Por dentro da usina (Spark)
  { dentro: "usina", estacao: true, p: [13.85, 1.5, -15.8], termo: "notebook" },
  { dentro: "usina", estacao: true, p: [10.95, 1.3, -16.2], termo: "particao" },
  { dentro: "usina", estacao: true, p: [12.3, 1.05, -17.47], termo: "agregado" },
  { dentro: "usina", estacao: true, p: [13.86, 1.35, -16.98], termo: "escala" },
  { dentro: "usina", estacao: true, p: [13.65, 1.95, -18.1], termo: "reprocessar" },
  { dentro: "predio", estacao: true, andar: 2.35, p: [14.6, 3.75, -11.9], termo: "delta-iceberg" },
  // Por dentro da oficina (CI/CD)
  { dentro: "oficina", estacao: true, p: [-1.4, 2, -19.3], termo: "git" },
  { dentro: "oficina", estacao: true, p: [1.13, 1.7, -15.95], termo: "iac" },
  // A vitrine do bairro do Financeiro (produto de dados)
  { grupo: "bairros", p: [18.7, 1.45, 9.65], termo: "produto-de-dados" }
];

function trajeto3(x, y, z) {
  const pts = [[x, y, z]], paradas = [0];
  const api = {
    ate(x, y, z) { pts.push([x, y, z]); return api; },
    arco(x, y, z, alt = 3) {
      const a = pts[pts.length - 1];
      for (let i = 1; i <= 20; i++) {
        const k = i / 20;
        pts.push([a[0] + (x - a[0]) * k, a[1] + (y - a[1]) * k + alt * 4 * k * (1 - k), a[2] + (z - a[2]) * k]);
      }
      return api;
    },
    parada() { paradas.push(pts.length - 1); return api; },
    fim() {
      const acc = [0];
      for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(...V3.sub(pts[i], pts[i - 1])));
      return { pts, acc, total: acc[acc.length - 1], paradasD: paradas.map((i) => acc[i]) };
    }
  };
  return api;
}

function pontoEm3(c, d) {
  const dd = Math.max(0, Math.min(c.total, d));
  let i = 1;
  while (i < c.acc.length - 1 && c.acc[i] < dd) i++;
  const k = (dd - c.acc[i - 1]) / ((c.acc[i] - c.acc[i - 1]) || 1);
  return V3.lerp(c.pts[i - 1], c.pts[i], k);
}

// Percursos. "familia" junta caminhos alternativos para os mesmos dados (as etapas se correspondem,
// uma a uma, para comparar); "grupo: mais" vai para "Mais caminhos"; "dentro" abre o lugar em corte;
// "piso" é a altura do andar onde a Marina fica; "cancela" abre a cancela naquela parada;
// "secundario" é um segundo pacote que encontra o principal na etapa "juntaEm".
const ROTAS3D = [
  { id: "lote", familia: "lote", cor: "#ef8a3c",
    caminho: trajeto3(-19.4, 0.6, 7.3).ate(-15, 0.55, 5.8).ate(-12, 0.55, 4).ate(-10.4, 0.55, 3.2).ate(-8.8, 0.6, 3.4).parada()
      .ate(-11.4, 0.6, 2.7).ate(-12.9, 0.6, 0.6).parada()
      .ate(-10.3, 1.05, -2.8).ate(-6.7, 1.05, -5.1).parada()
      .ate(-3.1, 1.05, -7.4).ate(-1.4, 1, -5.6).ate(0, 0.95, -5.3).parada()
      .ate(0, 1.05, -6.4).ate(0, 1.2, -8).parada()
      .ate(0, 1.05, -6.4).ate(0, 0.55, -4.9).ate(0, 0.55, -4.5).ate(-1, 0.55, 3).ate(-2, 0.55, 9.5).ate(-2, 0.6, 10.6).parada()
      .ate(-2, 0.55, 9.5).ate(-10, 0.55, 9.5).ate(-15, 0.55, 8.8).ate(-18.3, 0.6, 8.9).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "feira", anel: [-21.1, 7, 2.4], foco: [-19.5, 1.2, 7.4], dist: 22, termo: "lote" },
      { fase: "entrada", lugar: "torre", anel: [-7, 4.6, 2.1], foco: [-7.9, 4.4, 4], dist: 14, termo: "orquestracao", dentro: "torre" },
      { fase: "entrada", lugar: "lago", anel: [-15, -2, 5.4], foco: [-13.5, 0.5, -0.8], dist: 24, termo: "data-lake" },
      { fase: "processamento", lugar: "esteira", anel: [-6.7, -5.1, 1.9], foco: [-6.5, 0.8, -5], dist: 19, termo: "etl" },
      { fase: "processamento", lugar: "mercado", anel: [0, -5.3, 1.3], foco: [0, 1.2, -6.4], dist: 17, termo: "qualidade-dados" },
      { fase: "processamento", lugar: "mercado", anel: [0, -8, 1.2], foco: [0, 0.8, -8], dist: 14, termo: "esquema-estrela", dentro: "mercado" },
      { fase: "saida", lugar: "lojas", anel: [-2, 12.5, 2], foco: [-3, 1, 11.2], dist: 19, termo: "data-mart" },
      { fase: "saida", lugar: "feira", anel: [-19.3, 9.4, 1.6], foco: [-19, 1.6, 8.6], dist: 17, termo: "power-bi" }
    ] },
  { id: "lote-lh", familia: "lote", cor: "#ef8a3c",
    caminho: trajeto3(-19.4, 0.6, 7.3).ate(-15, 0.55, 5.8).ate(-12, 0.55, 4).ate(-10.4, 0.55, 3.2).ate(-8.8, 0.6, 3.4).parada()
      .ate(-6, 0.55, -1).ate(0, 0.55, -4.5).ate(8, 0.55, -6.2).ate(15, 0.55, -7).ate(15, 0.7, -8.6).ate(15, 1.1, -11).parada()
      .ate(13.9, 2.9, -12.4).ate(13.9, 2.9, -15.6).ate(12.3, 1.3, -16.3).parada()
      .ate(13.9, 2.9, -15.6).ate(13.9, 2.9, -12.4).ate(15, 3.45, -11).parada()
      .ate(15, 5.8, -11).parada()
      .ate(15, 5.8, -8.6).arco(15.2, 0.55, -6, 1.5).ate(15.4, 0.55, 0).ate(14.2, 0.55, 7).ate(6, 0.6, 5.5).ate(1.5, 0.55, 8.4).ate(-2, 0.55, 9.5).ate(-2, 0.6, 10.6).parada()
      .ate(-2, 0.55, 9.5).ate(-10, 0.55, 9.5).ate(-15, 0.55, 8.8).ate(-18.3, 0.6, 8.9).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "feira", anel: [-21.1, 7, 2.4], foco: [-19.5, 1.2, 7.4], dist: 22, termo: "lote" },
      { fase: "entrada", lugar: "torre", anel: [-7, 4.6, 2.1], foco: [-7.9, 4.4, 4], dist: 14, termo: "orquestracao", dentro: "torre" },
      { fase: "entrada", lugar: "predio", anel: [15, -11, 1.3], foco: [15, 1, -11], dist: 15, termo: "delta-iceberg", dentro: "predio", piso: 0 },
      { fase: "processamento", lugar: "usina", anel: [12.3, -16.3, 1.1], foco: [12.5, 1, -16.9], dist: 15, termo: "spark", dentro: "usina" },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 1.3], foco: [15, 3.2, -11], dist: 15, termo: "camadas", dentro: "predio", piso: 2.35 },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 1.3], foco: [15, 5.4, -11], dist: 16, termo: "lakehouse", dentro: "predio", piso: 4.7 },
      { fase: "saida", lugar: "lojas", anel: [-2, 12.5, 2], foco: [-3, 1, 11.2], dist: 19, termo: "data-mart" },
      { fase: "saida", lugar: "feira", anel: [-19.3, 9.4, 1.6], foco: [-19, 1.6, 8.6], dist: 17, termo: "direct-lake" }
    ] },
  // Por dentro: os processos dentro do supermercado (Data Warehouse) e do prédio (Lakehouse), com a câmera
  // bem perto de cada estação. As etapas dos dois caminhos se correspondem, para comparar.
  // "marina": onde a Marina espera em cada estação (um ponto livre, para não atravessar as prateleiras).
  // "yaw": de que lado a câmera olha a estação (com a parede do fundo atrás dela).
  // "interno": fica fora da Cidade viva (lá os pacotes andam pela cidade, não dentro dos prédios).
  { id: "dentro-dw", familia: "dentro-dw", grupo: "dentro", casa: "mercado", interno: true, cor: "#c2643f",
    caminho: trajeto3(-2.5, 1.25, -6.8)
      .ate(-2.6, 1.3, -7.6).ate(-2.6, 1.2, -8.3).parada()
      .ate(-2.4, 1.3, -9).ate(-1.6, 1.2, -9.5).parada()
      .ate(-0.8, 1.45, -9.3).ate(0, 1.55, -9.4).parada()
      .ate(0, 1.35, -8.6).ate(0, 1.15, -7.9).parada()
      .ate(0.9, 1.45, -8.9).ate(1.9, 1.65, -9.4).parada()
      .ate(2.2, 1.4, -8.8).ate(2.6, 1.2, -8.3).parada()
      .ate(2.6, 1.25, -7.4).ate(2.5, 1.3, -6.75).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "mercado", anel: [-2.5, -6.8, 0.8], foco: [-2.3, 0.6, -6.9], dist: 6.5, termo: "elt", dentro: "mercado", marina: [-1.75, -7.65], yaw: 0.5 },
      { fase: "entrada", lugar: "mercado", anel: [-2.6, -8.3, 0.8], foco: [-2.4, 0.6, -8.3], dist: 6.5, termo: "qualidade-dados", dentro: "mercado", marina: [-1.6, -8.1], yaw: 0.55 },
      { fase: "processamento", lugar: "mercado", anel: [-1.6, -9.5, 0.8], foco: [-1.6, 0.7, -9.4], dist: 6.5, termo: "sql", dentro: "mercado", marina: [-1.5, -8.85], yaw: 0.15 },
      { fase: "processamento", lugar: "mercado", anel: [0, -9.5, 0.8], foco: [0, 0.8, -9.4], dist: 6.5, termo: "scd", dentro: "mercado", marina: [0.35, -8.9], yaw: 0 },
      { fase: "processamento", lugar: "mercado", anel: [0, -7.9, 1.3], foco: [0, 0.5, -7.9], dist: 7.5, termo: "esquema-estrela", dentro: "mercado", marina: [-1.6, -7.9], yaw: -0.2 },
      { fase: "processamento", lugar: "mercado", anel: [1.9, -9.5, 0.9], foco: [1.9, 0.8, -9.5], dist: 6.8, termo: "colunar", dentro: "mercado", marina: [1.75, -8.85], yaw: -0.15 },
      { fase: "saida", lugar: "mercado", anel: [2.6, -8.3, 0.8], foco: [2.4, 0.6, -8.3], dist: 6.5, termo: "rls", dentro: "mercado", marina: [1.95, -7.55], yaw: -0.55 },
      { fase: "saida", lugar: "mercado", anel: [2.5, -6.8, 0.8], foco: [2.3, 0.7, -6.8], dist: 6.5, termo: "modelo-semantico", dentro: "mercado", marina: [1.55, -6.55], yaw: -0.35 }
    ] },
  { id: "dentro-lh", familia: "dentro-dw", grupo: "dentro", casa: "predio", interno: true, cor: "#3f7fa6",
    caminho: trajeto3(14.4, 1, -10.6)
      .ate(15.4, 1.2, -11.2).ate(16.3, 1.35, -11.7).parada()
      .ate(16.8, 1.2, -11).ate(17.3, 1.2, -11).ate(17.3, 3.55, -11).ate(16.4, 3.45, -11.4).parada()
      .ate(15.5, 3.6, -10.5).ate(14.9, 3.75, -10).parada()
      .ate(16.2, 3.6, -10.6).ate(17.3, 3.55, -11).ate(17.3, 5.9, -11).ate(16.2, 5.85, -11).ate(15, 5.8, -11).parada()
      .ate(14.4, 5.9, -11.5).ate(13.75, 5.95, -11.9).parada()
      .ate(15.2, 5.9, -11.6).ate(16.6, 5.6, -11).parada()
      .ate(15.8, 5.7, -10.3).ate(15, 5.75, -9.5).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "predio", anel: [13.9, -11, 1], foco: [14, 0.6, -11], dist: 6.5, termo: "camadas", dentro: "predio", piso: 0, marina: [15.3, -10.2], yaw: 0.5 },
      { fase: "entrada", lugar: "predio", anel: [16.3, -12.2, 0.8], foco: [16.1, 0.7, -11.9], dist: 6, termo: "acid", dentro: "predio", piso: 0, marina: [15.4, -11.4], yaw: -0.45 },
      { fase: "processamento", lugar: "predio", anel: [16.2, -12.1, 0.8], foco: [16.1, 3, -11.9], dist: 6, termo: "notebook", dentro: "predio", piso: 2.35, marina: [15.3, -11.1], yaw: -0.45 },
      { fase: "processamento", lugar: "predio", anel: [14.9, -9.9, 0.8], foco: [14.9, 3, -9.9], dist: 6, termo: "delta-iceberg", dentro: "predio", piso: 2.35, marina: [15.9, -10.1], yaw: -0.1 },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 1.3], foco: [15, 5.1, -11], dist: 7, termo: "fato-dimensao", dentro: "predio", piso: 4.7, marina: [15, -10.05], yaw: -0.2 },
      { fase: "processamento", lugar: "predio", anel: [13.75, -11.9, 0.8], foco: [13.9, 5.3, -11.9], dist: 6, termo: "particao", dentro: "predio", piso: 4.7, marina: [14.05, -10.9], yaw: 0.45 },
      { fase: "saida", lugar: "predio", anel: [16.6, -11, 0.8], foco: [16.4, 5.2, -11], dist: 6, termo: "unity-catalog", dentro: "predio", piso: 4.7, marina: [15.95, -10.5], yaw: -0.6 },
      { fase: "saida", lugar: "predio", anel: [15, -9.4, 0.8], foco: [15, 5.3, -9.7], dist: 6.5, termo: "direct-lake", dentro: "predio", piso: 4.7, marina: [14.05, -9.4], yaw: 0 }
    ] },
  // Por dentro da usina (Spark): o pedido chega pelo tubo da passarela, o chefe (driver) faz o plano,
  // o trabalho vira pedaços (partições), as máquinas (workers) trabalham juntas, trocam fichas (shuffle),
  // ganham reforço quando o volume cresce, refazem só a parte perdida e o resultado volta para o prédio.
  { id: "dentro-spark", grupo: "dentro", casa: "usina", interno: true, cor: "#d0662f",
    caminho: trajeto3(13.85, 2.85, -15.6)
      .ate(13.85, 1.2, -15.78).parada()
      .ate(13.1, 1.3, -16.05).ate(12.3, 1.25, -16.3).parada()
      .ate(11.6, 1.3, -16.15).ate(10.95, 1.2, -16.2).parada()
      .ate(11.3, 1.45, -16.95).ate(12.3, 1.55, -17.4).parada()
      .ate(12.3, 0.85, -17.47).parada()
      .ate(13, 1.1, -17).ate(13.85, 1.25, -16.8).parada()
      .ate(13.75, 1.4, -17.3).ate(13.65, 1.6, -17.75).parada()
      .ate(13.85, 2.2, -16.4).ate(13.9, 2.9, -15.6).ate(13.9, 2.9, -12.4).ate(14.8, 3.4, -11.6).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "usina", anel: [13.8, -15.8, 0.6], foco: [13.8, 0.9, -15.8], dist: 6, termo: "notebook", dentro: "usina", marina: [12.95, -15.8], yaw: -0.5 },
      { fase: "entrada", lugar: "usina", anel: [12.3, -16.3, 0.7], foco: [12.3, 0.9, -16.3], dist: 6.5, termo: "spark", dentro: "usina", marina: [11.55, -15.75], yaw: -0.35 },
      { fase: "processamento", lugar: "usina", anel: [10.95, -16.2, 0.6], foco: [10.95, 0.85, -16.2], dist: 6, termo: "particao", dentro: "usina", marina: [11.6, -15.7], yaw: -0.55 },
      { fase: "processamento", lugar: "usina", anel: [12.3, -18.1, 1.3], foco: [12.3, 1.1, -18.1], dist: 7.5, termo: "escala", dentro: "usina", marina: [11.35, -17], yaw: -0.3 },
      { fase: "processamento", lugar: "usina", anel: [12.3, -17.47, 0.9], foco: [12.3, 0.5, -17.47], dist: 6.5, termo: "agregado", dentro: "usina", marina: [13.2, -16.95], yaw: -0.4 },
      { fase: "processamento", lugar: "usina", anel: [13.85, -16.8, 0.6], foco: [13.85, 0.7, -16.8], dist: 6.5, termo: "escala", dentro: "usina", marina: [13.15, -16.45], yaw: -0.6 },
      { fase: "processamento", lugar: "usina", anel: [13.65, -18.1, 0.6], foco: [13.65, 1.1, -18.1], dist: 6.5, termo: "reprocessar", dentro: "usina", marina: [13.3, -17], yaw: -0.5 },
      { fase: "saida", lugar: "predio", anel: [14.8, -11.6, 0.8], foco: [14.8, 3.1, -11.6], dist: 7, termo: "delta-iceberg", dentro: "predio", piso: 2.35, marina: [15.3, -11.1], yaw: 0.3 }
    ] },
  { id: "clique", cor: "#3d8fd6",
    caminho: trajeto3(24, 8.4, -2).arco(19.8, 1, 0, 3).parada()
      .ate(19.8, 1, -6.6).parada()
      .ate(19.8, 1, -8.2).arco(15, 1.1, -11, 2.5).parada()
      .ate(15, 3.45, -11).parada()
      .ate(15, 5.8, -11).parada()
      .ate(15, 5.8, -8.6).arco(15.2, 0.55, -6, 1.5).ate(15.4, 0.55, 0).ate(14.2, 0.55, 7).ate(12.3, 0.6, 10.6).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "antena", anel: [24, -2, 1.7], foco: [22, 4, -1.5], dist: 28, termo: "streaming" },
      { fase: "entrada", lugar: "estacao", anel: [19.8, 0, 2], foco: [19.8, 0.8, -0.8], dist: 18, termo: "kafka" },
      { fase: "entrada", lugar: "estacao", anel: [19.8, -6.6, 1.6], foco: [19, 0.8, -6], dist: 18, termo: "mensageria" },
      { fase: "entrada", lugar: "predio", anel: [15, -11, 1.3], foco: [15.5, 1, -11], dist: 16, termo: "camadas", dentro: "predio", piso: 0 },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 1.3], foco: [15.5, 3.2, -11], dist: 16, termo: "spark", dentro: "predio", piso: 2.35 },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 1.3], foco: [15.5, 5.4, -11], dist: 17, termo: "agregado", dentro: "predio", piso: 4.7 },
      { fase: "saida", lugar: "bairros", anel: [11.6, 11, 2.8], foco: [12.5, 1, 9.6], dist: 21, termo: "direct-lake" }
    ] },
  // Lojas ou bairros: Data Mart × Data Mesh, com as paradas lado a lado (as mesmas perguntas para os dois).
  // As lojas recebem um recorte pronto do supermercado central; cada bairro cuida e oferece os próprios dados.
  { id: "marts", familia: "marts", cor: "#c9862f",
    caminho: trajeto3(0, 0.95, -5.3).parada()
      .ate(0, 0.6, -4.6).parada()
      .ate(-0.5, 0.6, -0.5).ate(-1, 0.6, 3).parada()
      .ate(-2, 0.55, 9.5).ate(-6, 0.55, 9.5).ate(-6, 0.6, 10.5).parada()
      .ate(-6.3, 0.6, 10.4).parada()
      .ate(-6.3, 1, 10.1).parada()
      .ate(-6, 1, 10.2).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "lojas", anel: [-6, 12.5, 2.8], foco: [-3, 0, 2.5], dist: 38, termo: "data-mart" },
      { fase: "entrada", lugar: "mercado", anel: [0, -8, 3.3], foco: [0, 1.4, -7.2], dist: 17, termo: "data-warehouse" },
      { fase: "processamento", lugar: "estradas", anel: [-1, 3, 1.4], foco: [-1, 0.8, 2.6], dist: 17, termo: "visao" },
      { fase: "processamento", lugar: "lojas", anel: [-6, 12.5, 1.6], foco: [-6, 1, 11.4], dist: 15, termo: "modelo-semantico", yaw: 2.55 },
      { fase: "processamento", lugar: "mercado", anel: [-6, 12.5, 1.6], foco: [-3, 0.8, 2], dist: 31, termo: "governanca" },
      { fase: "saida", lugar: "lojas", anel: [-6, 10.4, 1.2], foco: [-6, 1, 10.9], dist: 12, termo: "power-bi", yaw: 2.85 },
      { fase: "saida", lugar: "lojas", anel: [-6, 12.5, 2.8], foco: [4, 0, 10.5], dist: 42, termo: "data-mart" }
    ] },
  { id: "mesh", familia: "marts", cor: "#2fae7d",
    caminho: trajeto3(16.2, 0.6, 8.7).parada()
      .ate(17.6, 0.6, 9.9).parada()
      .ate(14.2, 0.55, 7).ate(15.4, 0.55, 0).ate(15, 0.55, -7).ate(15, 0.6, -8.4).parada()
      .ate(15, 0.55, -7).ate(15.4, 0.55, 0).ate(14.2, 0.55, 7).ate(17.6, 0.6, 9.9).ate(18.7, 1.1, 9.65).parada()
      .ate(17.6, 0.6, 9.9).ate(14.2, 0.6, 7).parada()
      .ate(16.2, 0.6, 13.4).parada()
      .ate(16.25, 0.65, 13.5).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "bairros", anel: [16, 11.5, 5.2], foco: [16, 1, 11.2], dist: 28, termo: "data-mesh" },
      { fase: "entrada", lugar: "bairros", anel: [19.3, 9.4, 2.6], foco: [18.6, 1, 9.6], dist: 18, termo: "dominio" },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 3.2], foco: [14.2, 2.5, -13.2], dist: 27, termo: "autosservico" },
      { fase: "processamento", lugar: "bairros", anel: [18.7, 9.65, 0.9], foco: [18.7, 0.8, 9.65], dist: 9, termo: "produto-de-dados", marina: [17.85, 10.2], yaw: -1.9 },
      { fase: "processamento", lugar: "bairros", anel: [14.2, 7, 1.6], foco: [14.5, 1, 8.5], dist: 20, termo: "governanca-federada" },
      { fase: "saida", lugar: "bairros", anel: [16.3, 15.3, 2.4], foco: [16, 1, 14], dist: 19, termo: "data-mesh" },
      { fase: "saida", lugar: "bairros", anel: [16, 11.5, 5.2], foco: [4, 0, 10.5], dist: 42, termo: "dominio" }
    ] },
  { id: "fabric", cor: "#b54a6b",
    caminho: trajeto3(17.6, 0.6, 9.9).ate(14.2, 0.55, 7).ate(11, 0.6, 6.42).parada()
      .ate(9.4, 0.6, 6.12).parada()
      .ate(6, 0.6, 5.5).parada()
      .ate(1.5, 0.55, 8.4).ate(-2, 0.55, 9.5).ate(-6, 0.55, 9.5).ate(-6, 0.6, 10.6).parada().parada().fim(),
    secundario: trajeto3(0, 0.95, -5.3).ate(0, 0.55, -4.9).ate(0, 0.55, -4.5).ate(3.2, 0.55, 0.5).ate(6, 0.6, 5.5).fim(),
    juntaEm: 3,
    etapas: [
      { fase: "entrada", lugar: "estradas", anel: [6, 5.5, 2.4], foco: [2, 0, -1.5], dist: 48, termo: "data-fabric" },
      { fase: "processamento", lugar: "estradas", anel: [11, 5.1, 1.3], foco: [10.6, 1, 5.8], dist: 16, termo: "catalogo" },
      { fase: "processamento", lugar: "estradas", anel: [8.8, 6, 1.4], foco: [8.8, 0.8, 6], dist: 15, termo: "permissao", cancela: true },
      { fase: "processamento", lugar: "estradas", anel: [6, 5.5, 2.4], foco: [6, 0.8, 5.5], dist: 17, termo: "atalho" },
      { fase: "saida", lugar: "lojas", anel: [-6, 12.5, 2], foco: [-5, 1, 10.8], dist: 19, termo: "linhagem" },
      { fase: "saida", lugar: "estradas", anel: [-6, 12.5, 2], foco: [2, 0, -1.5], dist: 50, termo: "microsoft-fabric" }
    ] },
  { id: "espelho", grupo: "mais", cor: "#2a9db0",
    caminho: trajeto3(-9, 1.5, -16.6).ate(-9.6, 1.05, -14.7).parada()
      .ate(-9.9, 0.75, -13.9).ate(-11.55, 0.75, -10.05).parada()
      .ate(-13.2, 0.75, -6.2).ate(-13.9, 0.6, -5).parada()
      .ate(-13.2, 0.6, -6.2).ate(-3.7, 0.6, -8.8).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "banco", anel: [-9, -16, 2.4], foco: [-9, 1, -16], dist: 14, termo: "banco-operacional", dentro: "banco" },
      { fase: "entrada", lugar: "banco", anel: [-9.6, -14.7, 0.9], foco: [-9.4, 0.8, -15], dist: 13, termo: "cdc", dentro: "banco" },
      { fase: "processamento", lugar: "banco", anel: [-11.55, -10.05, 1.3], foco: [-11.4, 0.6, -10.4], dist: 17, termo: "carga-incremental" },
      { fase: "processamento", lugar: "lago", anel: [-13.9, -5, 1.2], foco: [-13.6, 0.4, -5.6], dist: 17, termo: "mirroring" },
      { fase: "saida", lugar: "mercado", anel: [-3.7, -8.8, 1.3], foco: [-2, 1, -8.2], dist: 18, termo: "oltp-olap" }
    ] },
  // Por dentro da oficina do código (CI/CD): o ramo na bancada, o histórico na parede, a revisão,
  // o portão dos testes, a caixa da versão, as garagens Dev e Teste e, por fim, a esteira de verdade.
  { id: "cicd", grupo: "dentro", casa: "oficina", interno: true, cor: "#8b5fbf",
    caminho: trajeto3(-2.6, 1.1, -15.6)
      .ate(-3, 1.2, -17.45).parada()
      .ate(-2, 1.3, -18.6).ate(-1.4, 1.3, -19.05).parada()
      .ate(-0.75, 1.3, -18.5).ate(-1.3, 1.15, -17.3).parada()
      .ate(-0.3, 1.1, -17.3).ate(0.6, 1, -17.3).parada()
      .ate(1.13, 1.35, -15.9).parada()
      .ate(1.05, 1, -15.3).ate(1.4, 0.8, -14.6).ate(3.1, 0.8, -15.6).ate(3.1, 0.8, -17.4).parada()
      .ate(3.1, 0.8, -15.8).ate(5.3, 0.8, -15.8).ate(5.3, 0.8, -17.4).parada()
      .ate(5.3, 0.55, -15.6).ate(4.6, 0.55, -11.5).ate(4, 0.55, -5.4).ate(0, 0.55, -4.5).ate(-1.4, 1, -5.6).ate(-3.1, 1.05, -7.4).ate(-6.7, 1.05, -5.1).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "oficina", anel: [-3, -17.65, 0.8], foco: [-3, 0.9, -17.7], dist: 6.5, termo: "git", dentro: "oficina", marina: [-2.15, -16.6], yaw: 0.4 },
      { fase: "entrada", lugar: "oficina", anel: [-1.4, -19, 0.7], foco: [-1.4, 1.2, -19.3], dist: 6.5, termo: "git", dentro: "oficina", marina: [-2.2, -18.75], yaw: 0.2 },
      { fase: "processamento", lugar: "oficina", anel: [-1.3, -17.3, 0.75], foco: [-1.3, 0.8, -17.3], dist: 6.5, termo: "pull-request", dentro: "oficina", marina: [-0.45, -16.4], yaw: 0.1 },
      { fase: "processamento", lugar: "oficina", anel: [0.6, -17.3, 0.8], foco: [0.6, 1.1, -17.3], dist: 6.8, termo: "testes", dentro: "oficina", marina: [-0.25, -15.95], yaw: -0.2 },
      { fase: "processamento", lugar: "oficina", anel: [1.13, -15.9, 0.55], foco: [1.13, 0.9, -15.9], dist: 6.3, termo: "iac", dentro: "oficina", marina: [0.2, -15.75], yaw: -0.15 },
      { fase: "processamento", lugar: "oficina", anel: [3.1, -17.6, 1.1], foco: [3.1, 0.8, -17.5], dist: 8, termo: "ambientes", marina: [2.15, -16.2], yaw: 0.3 },
      { fase: "processamento", lugar: "oficina", anel: [5.3, -17.6, 1.1], foco: [5.3, 0.8, -17.5], dist: 8, termo: "mascaramento", marina: [4.35, -16.2], yaw: 0.1 },
      { fase: "saida", lugar: "esteira", anel: [-6.7, -5.1, 1.9], foco: [-6.5, 0.8, -5], dist: 19, termo: "observabilidade" }
    ] },
  // "E se der errado?": simulações de falha. Cada etapa tem um "efeito", que muda algo na maquete.
  { id: "falha-reenvio", grupo: "falha", cor: "#c8463a",
    caminho: trajeto3(-19.4, 0.6, 7.3).ate(-18.3, 0.6, 8.9).parada()
      .ate(-15, 0.55, 5.8).ate(-12, 0.55, 4).ate(-12.9, 0.6, 0.6).ate(-10.3, 1.05, -2.8).ate(-6.7, 1.05, -5.1).parada().fim(),
    etapas: [
      { fase: "problema", lugar: "feira", anel: [-21.1, 7, 2.4], foco: [-19.8, 1.4, 7.2], dist: 20, termo: "duplicata", efeito: "sem-sinal" },
      { fase: "sintoma", lugar: "feira", anel: [-19.3, 9.4, 1.6], foco: [-19, 1.6, 8.6], dist: 17, termo: "conciliacao", efeito: "dobro" },
      { fase: "solucao", lugar: "esteira", anel: [-6.7, -5.1, 1.9], foco: [-6.5, 0.8, -5], dist: 19, termo: "idempotencia", efeito: "idempotente" }
    ] },
  { id: "falha-esteira", grupo: "falha", cor: "#d9762b",
    caminho: trajeto3(-6.7, 1.05, -5.1).ate(-10.3, 1.05, -2.8).ate(-12.9, 0.6, 0.6).ate(-11.4, 0.6, 2.7).ate(-8.8, 0.6, 3.4).parada()
      .ate(-10.4, 0.55, 3.2).ate(-12, 0.55, 4).ate(-15, 0.55, 5.8).ate(-18.3, 0.6, 8.9).parada().fim(),
    etapas: [
      { fase: "problema", lugar: "esteira", anel: [-6.7, -5.1, 1.9], foco: [-6.5, 0.8, -5], dist: 19, termo: "pipeline", efeito: "esteira-parada" },
      { fase: "sintoma", lugar: "torre", anel: [-7, 4.6, 2.1], foco: [-7.9, 4.4, 4], dist: 14, termo: "observabilidade", dentro: "torre", efeito: "alarme" },
      { fase: "solucao", lugar: "feira", anel: [-19.3, 9.4, 1.6], foco: [-19, 1.6, 8.6], dist: 17, termo: "sla", efeito: "atrasado" }
    ] },
  { id: "falha-regra", grupo: "falha", cor: "#b8862a",
    caminho: trajeto3(0, 0.95, -5.3).ate(-1.4, 1, -5.6).ate(-3.1, 1.05, -7.4).ate(-6.7, 1.05, -5.1).ate(-10.3, 1.05, -2.8).ate(-12.9, 0.6, 0.6).parada()
      .ate(-10.3, 1.05, -2.8).ate(-6.7, 1.05, -5.1).ate(-3.1, 1.05, -7.4).ate(-1.4, 1, -5.6).ate(0, 0.95, -5.3).parada().fim(),
    etapas: [
      { fase: "problema", lugar: "mercado", anel: [0, -5.3, 1.3], foco: [0, 1.2, -6.6], dist: 18, termo: "estorno", efeito: "regra" },
      { fase: "solucao", lugar: "lago", anel: [-12.9, 0.6, 1.4], foco: [-9.5, 0.8, -2.6], dist: 25, termo: "backfill", efeito: "reprocessar" },
      { fase: "solucao", lugar: "mercado", anel: [0, -5.3, 1.3], foco: [0, 1.2, -6.6], dist: 18, termo: "reprocessar", efeito: "corrigido" }
    ] },
  { id: "falha-cancela", grupo: "falha", cor: "#8f3356",
    caminho: trajeto3(7.4, 0.6, 5.78).ate(7.2, 0.6, 5.74).parada().ate(7, 0.6, 5.7).parada().fim(),
    etapas: [
      { fase: "problema", lugar: "estradas", anel: [8.8, 6, 1.4], foco: [9.4, 0.8, 6.1], dist: 17, termo: "permissao", efeito: "intruso" },
      { fase: "sintoma", lugar: "estradas", anel: [9.6, 4.6, 0.9], foco: [8.6, 1, 5.5], dist: 15, termo: "auditoria", efeito: "auditoria" },
      { fase: "solucao", lugar: "estradas", anel: [8.8, 6, 1.4], foco: [9.4, 0.8, 6.1], dist: 17, termo: "menor-privilegio", efeito: "fechada" }
    ] }
];

// Textos dos lugares e percursos: vêm de dados/<idioma>/cidade3d.js, na mesma ordem.
// "nuvens" traz o serviço equivalente em cada nuvem: [Microsoft, Google Cloud, AWS].
LUGARES3D.forEach((l) => { [l.nome, l.sub] = textos3D.lugares[l.id]; l.nuvens = textos3D.nuvens[l.id] || null; });
DETALHES3D.forEach((d, i) => { d.nome = textos3D.detalhes[i]; });
ROTAS3D.forEach((r) => {
  const tx = textos3D.rotas[r.id];
  r.nome = tx.nome;
  r.sub = tx.sub;
  r.variante = tx.variante || "";
  r.etapas.forEach((e, i) => Object.assign(e, tx.etapas[i]));
});
const rotaAtual3 = () => ROTAS3D.find((r) => r.id === C3.percurso);
const irmas3 = (r) => (r && r.familia ? ROTAS3D.filter((o) => o.familia === r.familia) : []);
// As simulações de falha e as visitas por dentro ficam fora da "Cidade viva": lá tudo funciona, ao ar livre.
const rotasNormais3 = () => ROTAS3D.filter((r) => r.grupo !== "falha" && !r.interno);
const efeito3 = () => etapaAtual3()?.efeito || null;

// ---------- Estado ----------
const C3 = {
  ativo: false, raf: 0, t: 0, ultimo: 0, tocando: true, girar: true, zoom: 1, sujo: true, visivel: true,
  cam: { yaw: -1.25, pitch: 1.05, dist: 82, alvo: [0, 0, 1] },
  desejo: { alvo: [0, 0, 1], dist: 50, pitch: 0.62 },
  ultimaInteracao: -1e9, cena: null, percurso: "lote", guia: null, resolvido: false,
  rotulos: [], W: 0, H: 0, dpr: 1, canvas: null, ctx: null, ro: null, io: null,
  chuva: [], respingos: [], rastros: new Map(), braco: 0, cb: null, ceu: null,
  // Preferências da maquete (ficam salvas no navegador)
  visao: "cidade", fluxos: false, vel: 1, camModo: "passeio",
  marina: null,
  // Lugar visto por dentro agora e o caminho escolhido em cada família de percursos
  dentro: null, variantes: {},
  // Relógio da esteira (para quando ela trava) e o jogo "Desafio na maquete"
  tEst: 0, desafio: null,
  // Etapa em que a câmera já se virou para o ângulo da estação (e até quando ela pode se virar)
  chaveYaw: "", yawAte: 0,
  // Hora do dia (dia, noite ou os dois em ciclo), volume de dados (quantos carros nas ruas) e o minimapa.
  // "noite" vai de 0 (dia) a 1 (noite) e muda aos poucos.
  hora: "dia", volume: "medio", mapa: true, noite: 0
};
const VEL3 = 3.6;
const PAUSA3 = 3.6;
const PREFS3 = "cidade-dos-dados-3d";
// Visões: a cidade (conceitos) ou o serviço equivalente em cada nuvem.
const VISOES3D = ["cidade", "ms", "gcp", "aws"];
const COR_NUVEM3 = { ms: "#9fd3ff", gcp: "#b9f0a8", aws: "#ffc27a" };
// Fases do caminho dos dados: as mesmas cores das etiquetas do painel, um pouco mais vivas.
const COR_FASE3 = { entrada: "47,127,208", processamento: "224,122,46", saida: "35,160,110", problema: "208,72,58", sintoma: "217,150,40", solucao: "35,160,110" };
// Câmeras: inclinação e distância relativa.
const CAMERAS3D = { passeio: { pitch: 0.62, zoom: 1 }, cima: { pitch: 1.28, zoom: 1.12 }, rua: { pitch: 0.2, zoom: 0.62 } };
const VELOCIDADES3D = [1, 2, 0.5];
// De dia, streaming: muitos carrinhos pequenos. À noite, carga em lote: poucos caminhões grandes.
const HORAS3D = ["dia", "noite", "ciclo"];
const VOLUMES3D = { pouco: 3, medio: 7, muito: 13 };
const CICLO3 = 90;
const LUZ_JANELA3 = [255, 212, 120];
const NEVOA_NOITE3 = [30, 40, 66];
// Postes de luz na beira das ruas (acendem à noite)
const POSTES3D = [[-15, 6.9], [-8.3, 2.35], [-2.45, -1.8], [4.23, -4.27], [11.6, -5.5], [14.1, -3.44], [13.7, 3.3], [3.16, 6.03], [-6, 8.4], [-12.65, 8.06], [2.52, -2.6], [5.56, 2.46]];

function lerPrefs3() {
  try {
    const p = JSON.parse(localStorage.getItem(PREFS3) || "{}");
    if (VISOES3D.includes(p.visao)) C3.visao = p.visao;
    if (typeof p.fluxos === "boolean") C3.fluxos = p.fluxos;
    if (VELOCIDADES3D.includes(p.vel)) C3.vel = p.vel;
    if (CAMERAS3D[p.camModo]) C3.camModo = p.camModo;
    if (HORAS3D.includes(p.hora)) C3.hora = p.hora;
    if (VOLUMES3D[p.volume]) C3.volume = p.volume;
    if (typeof p.mapa === "boolean") C3.mapa = p.mapa;
  } catch { /* sem preferências salvas */ }
}

lerPrefs3();
C3.noite = C3.hora === "noite" ? 1 : 0;

function salvarPrefs3() {
  try { localStorage.setItem(PREFS3, JSON.stringify({ visao: C3.visao, fluxos: C3.fluxos, vel: C3.vel, camModo: C3.camModo, hora: C3.hora, volume: C3.volume, mapa: C3.mapa })); } catch { /* navegador sem armazenamento */ }
}

// ---------- Montagem da cidade (uma vez só) ----------
function estrada3(chao, pts, w = 1.5, cor = "#737983") {
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L, px = -dz * w / 2, pz = dx * w / 2;
    chao.push(chao3([[ax + px, 0.02, az + pz], [bx + px, 0.02, bz + pz], [bx - px, 0.02, bz - pz], [ax - px, 0.02, az - pz]], cor));
    for (let s = 0.7; s < L - 0.7; s += 1.3) {
      const x0 = ax + dx * s, z0 = az + dz * s, x1 = ax + dx * (s + 0.55), z1 = az + dz * (s + 0.55), qx = -dz * 0.05, qz = dx * 0.05;
      chao.push(chao3([[x0 + qx, 0.03, z0 + qz], [x1 + qx, 0.03, z1 + qz], [x1 - qx, 0.03, z1 - qz], [x0 - qx, 0.03, z0 - qz]], "#f1e7c4"));
    }
  }
  for (const [x, z] of pts) chao.push(chao3(Array.from({ length: 8 }, (_, i) => [x + Math.cos(i * Math.PI / 4) * w / 2, 0.021, z + Math.sin(i * Math.PI / 4) * w / 2]), cor));
}

const ESTRADAS3D = [
  [[-18.6, 7.4], [-15, 5.8], [-12, 4]],
  [[-12, 4], [-6, -1], [0, -4.5]],
  [[0, -4.5], [8, -6.2], [15, -7], [15, -9]],
  [[0, -4.5], [0, -6]],
  [[0, -4.5], [-1, 3], [-2, 9.5]],
  [[15, -7], [15.4, 0], [14.2, 7]],
  [[14.2, 7], [6, 5.5]],
  [[6, 5.5], [1.5, 8.4], [-2, 9.5]],
  [[-2, 9.5], [-10, 9.5], [-15, 8.8], [-18.6, 7.4]],
  [[0, -4.5], [3.2, 0.5], [6, 5.5]]
];
// Ruas por onde os carros passam (sem a rua curta do supermercado e sem a da cancela), com o comprimento de cada trecho
const RUAS_CARROS3D = ESTRADAS3D.filter((_, i) => i !== 3 && i !== 6).map((pts) => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  return { pts, seg, total: seg.reduce((a, b) => a + b, 0) };
});
const VIELAS3D = [[[14.2, 7], [12.2, 10.9]], [[14.2, 7], [17.6, 9.9]], [[14.2, 7], [16.2, 13.4]]];
const ESTEIRA3D = { a: [-10.3, -2.8], b: [-3.1, -7.4] };
const CASAS3D = [
  { cor: "#d8794f", mastro: [12.1, 11.1], vitrine: [11.55, 11], casas: [[11.2, 9.9], [10.4, 12], [12.9, 12.3]] },
  { cor: "#4b9e7e", mastro: [19.4, 9.9], vitrine: [18.7, 9.65], casas: [[18.4, 8.4], [20.3, 9.3], [18.8, 10.9]] },
  { cor: "#d4a634", mastro: [16.3, 15.3], vitrine: [16.3, 14.2], casas: [[15.2, 14.4], [17.4, 14.6], [16.4, 16.4]] }
];
const CANCELA3D = (() => {
  const d = V3.norm([6 - 14.2, 0, 5.5 - 7]), perp = [-d[2], 0, d[0]];
  const p = [8.8, 0, 7 + (8.8 - 14.2) * (1.5 / 8.2)];
  return { d, perp, a: [p[0] - perp[0], p[2] - perp[2]], b: [p[0] + perp[0], p[2] + perp[2]] };
})();

// Bairro da engenharia: torre de controle, banco da loja, usina, oficina e estação de trem.
const TORRE3D = [-7, 4.6];
const BANCO3D = [-9, -16];
const CANO3D = { a: [-9.9, -13.9], b: [-13.2, -6.2] };
const USINA3D = { x0: 10.4, x1: 14.2, z0: -18.8, z1: -15.4, workers: [10.95, 11.75, 12.85, 13.65] };
// Cores das partições do Spark (os caixotes da mesa e as fichas do shuffle)
const CORES_PART3 = ["#ef8a3c", "#3d8fd6", "#2fae7d", "#d9a531"];
const OFICINA3D = { x0: -4, x1: 1.5, z0: -19.5, z1: -15 };
const GARAGENS3D = [[3.1, -17.6, "#8b5fbf"], [5.3, -17.6, "#d9820f"]];
const TRILHOS3D = { xs: [18.8, 19.8, 20.8], z0: 4.8, z1: -8.6 };
// Nós do DAG na mesa da torre (posição na mesa) e as ligações entre eles.
const DAG3D = { nos: [[-0.6, 0], [-0.1, -0.3], [-0.1, 0.3], [0.3, 0], [0.62, 0]], nivel: [0, 1, 1, 2, 3], ligacoes: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]] };

function distSeg3(px, pz, [ax, az], [bx, bz]) {
  const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
  const k = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / L2));
  return Math.hypot(px - (ax + dx * k), pz - (az + dz * k));
}

function raioLago3(th) {
  return 4.8 * (1 + 0.12 * Math.sin(3 * th + 1) + 0.07 * Math.cos(5 * th + 2));
}

function montarCidade3D() {
  const rnd = semente3(11);
  const chao = [], est = [];
  const misturar = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

  // Mar em volta da ilha
  const mar = [27, 34, 48, 80, 150];
  for (let k = 0; k < mar.length - 1; k++) {
    for (let i = 0; i < 36; i++) {
      const a0 = (i / 36) * Math.PI * 2, a1 = ((i + 1) / 36) * Math.PI * 2;
      const P = (r, a) => [Math.cos(a) * r, -1.7, Math.sin(a) * r];
      chao.push(chao3([P(mar[k], a0), P(mar[k], a1), P(mar[k + 1], a1), P(mar[k + 1], a0)], k === 0 ? "#9fd0dc" : "#79b7cb"));
    }
  }

  // Ilha: anéis de triângulos com cores levemente diferentes (o visual low-poly)
  const RAIOS = [0, 3.5, 7, 10.5, 14, 17.5, 21, 24.5, 28.4], S = 40;
  const anel = RAIOS.map((r, k) => Array.from({ length: S }, (_, i) => {
    if (k === 0) return [0, 0, 0];
    const a = (i / S) * Math.PI * 2 + (k % 2) * (Math.PI / S) + (rnd() - 0.5) * 0.05;
    const rr = k === RAIOS.length - 1 ? r + Math.sin(a * 3) * 0.9 + (rnd() - 0.5) * 1.6 : r + (rnd() - 0.5) * 0.8;
    return [Math.cos(a) * rr, k === RAIOS.length - 1 ? 0.02 : 0, Math.sin(a) * rr];
  }));
  const grama = [rgb3("#8fc26b"), rgb3("#9ccb74"), rgb3("#83b862"), rgb3("#a3cf7c")];
  const areia = rgb3("#e8d8a6");
  const corChao = (pts, k) => {
    const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cz = pts.reduce((s, p) => s + p[2], 0) / pts.length;
    if (k >= RAIOS.length - 2) return misturar(areia, [255, 255, 255], rnd() * 0.12);
    const ruido = (Math.sin(cx * 0.35) + Math.cos(cz * 0.3 + 1)) * 0.25 + 0.5;
    return misturar(grama[Math.floor(rnd() * grama.length)], grama[2], ruido * 0.5);
  };
  // Encosta (desenhada antes do topo)
  const borda = anel[RAIOS.length - 1];
  for (let i = 0; i < S; i++) {
    const a = borda[i], b = borda[(i + 1) % S];
    const baixo = (p, y, f) => [p[0] * f, y, p[2] * f];
    const lado = (p0, p1, y0, y1, f0, f1c, cor) => {
      const pts = [baixo(p0, y0, f0), baixo(p1, y0, f0), baixo(p1, y1, f1c), baixo(p0, y1, f1c)];
      let face = F3(pts, cor);
      const meio = [(p0[0] + p1[0]) / 2, 0, (p0[2] + p1[2]) / 2];
      if (V3.dot(face.n, V3.norm(meio)) < 0) face = F3([...pts].reverse(), cor);
      return face;
    };
    chao.push(lado(a, b, 0.02, -1.3, 1, 0.985, i % 2 ? "#b8915f" : "#ad8657"));
    chao.push(lado(a, b, -1.3, -3.4, 0.985, 0.9, i % 2 ? "#8f7050" : "#86694a"));
  }
  for (let i = 0; i < S; i++) chao.push(chao3([anel[0][0], anel[1][i], anel[1][(i + 1) % S]], corChao([anel[1][i], anel[1][(i + 1) % S], [0, 0, 0]], 0)));
  for (let k = 1; k < RAIOS.length - 1; k++) {
    for (let i = 0; i < S; i++) {
      const j = (i + 1) % S;
      const a = anel[k][i], b = anel[k][j], c = anel[k + 1][j], d = anel[k + 1][i];
      chao.push(chao3([a, b, c], corChao([a, b, c], k)));
      chao.push(chao3([a, c, d], corChao([a, c, d], k)));
    }
  }

  // Estradas, vielas dos bairros e a praça do cruzamento
  ESTRADAS3D.forEach((pts) => estrada3(chao, pts));
  VIELAS3D.forEach((pts) => estrada3(chao, pts, 1, "#8a8f96"));
  chao.push(chao3(Array.from({ length: 12 }, (_, i) => [6 + Math.cos((i / 12) * Math.PI * 2) * 2.5, 0.04, 5.5 + Math.sin((i / 12) * Math.PI * 2) * 2.5]), "#ddd2b8"));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, b = a + Math.PI / 8, c = a - Math.PI / 8;
    chao.push(chao3([[6, 0.05, 5.5], [6 + Math.cos(c) * 0.9, 0.05, 5.5 + Math.sin(c) * 0.9], [6 + Math.cos(a) * 2.1, 0.05, 5.5 + Math.sin(a) * 2.1], [6 + Math.cos(b) * 0.9, 0.05, 5.5 + Math.sin(b) * 0.9]], i % 2 ? "#c9b48e" : "#b54a6b"));
  }

  // Lago: margem de areia (a água é desenhada a cada quadro, porque se mexe)
  const LN = 18;
  chao.push(chao3(Array.from({ length: LN }, (_, i) => { const th = (i / LN) * Math.PI * 2; const r = raioLago3(th) * 1.2; return [-15 + Math.cos(th) * r, 0.025, -2 + Math.sin(th) * r]; }), "#e6d4a0"));

  // ---------- Objetos ----------
  // Cada chamada de push é um objeto (uma caixa, uma árvore...). O centro e o raio servem para deixar
  // transparente o que fica na frente do que a etapa mostra.
  const objs = [];
  const push = (fs, arvore = false) => {
    const o = { ...centroRaio3(fs), arvore, a: 1, fundo: false }, id = objs.length;
    objs.push(o);
    for (const f of fs) f.obj = id;
    est.push(...fs);
    return fs;
  };
  // Lugares que podem ser vistos por dentro, andar por andar: o que é sólido por fora (solido),
  // as paredes e o teto (casca, que some na visão por dentro) e o que há lá dentro (dentro).
  const grupos = {};
  const grupo3 = (id, centro, raio) => (grupos[id] = { centro, raio, niveis: [], objs: [] });
  const nivel3 = (id, k, y0 = 0) => (grupos[id].niveis[k] ||= { y0, solido: [], casca: [], dentro: [] });
  const casca = (id, k, fs) => { nivel3(id, k).casca.push(...fs); return fs; };
  // Cada chamada de dentro é um móvel; os móveis na frente da estação da etapa ficam transparentes.
  const dentro = (id, k, fs) => {
    const g = grupos[id], i = g.objs.length;
    g.objs.push({ ...centroRaio3(fs), a: 1 });
    for (const f of fs) if (!f.piso) f.iobj = i;
    nivel3(id, k).dentro.push(...fs);
    return fs;
  };

  // Barraca da Dona Lu e o painel
  push(caixa3(-22.1, 0, 6.1, -20.1, 0.85, 7.9, "#a57b4f", { topo: "#c99c6a" }));
  for (const [x, z] of [[-22.1, 6.1], [-20.1, 6.1], [-22.1, 7.9], [-20.1, 7.9]]) push(caixa3(x - 0.06, 0.85, z - 0.06, x + 0.06, 2.2, z + 0.06, "#7d5a3a"));
  push(telhado3(-22.45, 5.75, -19.75, 8.25, 2.2, 0.65, "#d2553c", { faixas: 6, cores: ["#d2553c", "#f6efe0"], empena: "#f6efe0" }));
  for (const [x, z] of [[-21.6, 6.6], [-21.0, 6.9], [-20.6, 6.5], [-21.3, 7.4]]) push(esfera3(x, 1.0, z, 0.2, "#c98b45", { seg: 6, aneis: 3, achatar: 0.7 }));
  push(caixa3(-19.36, 0, 9.34, -19.24, 2.2, 9.46, "#4a4f55"));
  const tela = push(caixa3(-20.3, 2.1, 9.25, -18.3, 3.4, 9.5, "#273238"));
  tela[1].dec = [[-19.95, 0.55], [-19.5, 0.85], [-19.05, 0.4], [-18.65, 0.7]].map(([x, h], i) => F3([[x - 0.14, 2.3, 9.53], [x + 0.14, 2.3, 9.53], [x + 0.14, 2.3 + h, 9.53], [x - 0.14, 2.3 + h, 9.53]], i % 2 ? "#e6b84a" : "#4fc08d", { cull: false, brilho: 0.25 }));

  // Píer do lago
  const pier = rotaY3(-12.15, 1.65, Math.atan2(0.6 - 2.7, -12.9 + 11.4));
  push(caixa3(-1.6, 0.05, -0.45, 1.6, 0.22, 0.45, "#a57b4f", { map: pier, topo: "#bf9466" }));
  for (const x of [-1.3, 0, 1.3]) for (const z of [-0.38, 0.38]) push(caixa3(x - 0.07, -0.3, z - 0.07, x + 0.07, 0.05, z + 0.07, "#6e5034", { map: pier }));

  // Esteira (ETL) do lago até o supermercado, com o arco de inspeção e a caixa de descarte
  {
    const { a, b } = ESTEIRA3D, L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const mapa = rotaY3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0]));
    const corpo = push(caixa3(-L / 2, 0.45, -0.5, L / 2, 0.7, 0.5, "#9aa4ae", { topo: "#3a3f47", map: mapa }));
    corpo[0].dec = [];
    for (let x = -L / 2 + 0.4; x < L / 2; x += 0.7) corpo[0].dec.push(chao3([[x - 0.03, 0.705, -0.5], [x + 0.03, 0.705, -0.5], [x + 0.03, 0.705, 0.5], [x - 0.03, 0.705, 0.5]].map(mapa), "#5b616b", { cull: false }));
    for (let x = -L / 2 + 0.5; x < L / 2; x += 1.9) for (const z of [-0.42, 0.42]) push(caixa3(x - 0.07, 0, z - 0.07, x + 0.07, 0.45, z + 0.07, "#7d868f", { map: mapa }));
    push(caixa3(-0.1, 0, 0.62, 0.1, 1.95, 0.82, "#c2643f", { map: mapa }));
    push(caixa3(-0.1, 0, -0.82, 0.1, 1.95, -0.62, "#c2643f", { map: mapa }));
    push(caixa3(-0.16, 1.95, -0.9, 0.16, 2.18, 0.9, "#c2643f", { map: mapa }));
    push(caixa3(0.35, 0, 1.15, 1.45, 0.55, 2.15, "#8f3b2e", { topo: "#4d211a", map: mapa }));
    C3.esteira = { mapa, L };
  }

  // Supermercado (Data Warehouse). Por dentro, as estações do warehouse em volta do esquema estrela
  // (o fato no centro e as dimensões em volta): doca, conferência, bancada, arquivo, prateleiras, catraca e caixa.
  {
    grupo3("mercado", [0, 1.3, -8], 3.4);
    const m = casca("mercado", 0, caixa3(-3, 0, -10, 3, 2.6, -6, "#efe3c8", { topo: "#d6cbb1" }));
    janelas3(m[1], { cols: 4, cor: "#2f5560", mx: 0.1, my: 0.16 });
    janelas3(m[3], { cols: 3, cor: "#2f5560", v0: 0.3, v1: 0.85 });
    janelas3(m[4], { cols: 3, cor: "#2f5560", v0: 0.3, v1: 0.85 });
    casca("mercado", 0, caixa3(-3.12, 2.6, -10.12, 3.12, 2.95, -5.88, "#c2643f", { teto: true }));
    casca("mercado", 0, caixa3(-1.5, 2.95, -6.05, 1.5, 3.75, -5.88, "#c2643f", { teto: true }));
    casca("mercado", 0, [chao3([[-2.3, 1.95, -5.95], [2.3, 1.95, -5.95], [2.3, 1.62, -5.25], [-2.3, 1.62, -5.25]], "#e7a07e", { teto: true })]);
    casca("mercado", 0, caixa3(-1.2, 2.95, -9.4, -0.2, 3.35, -8.4, "#c9c2b1", { teto: true }));
    dentro("mercado", 0, caixa3(-2.95, 0, -9.95, 2.95, 0.04, -6.05, "#eadfca", { piso: true }));
    const M = (fs) => dentro("mercado", 0, fs);
    // 1. Doca de recebimento (staging): as caixas chegam fechadas, num palete
    M([chao3([[-2.92, 0.045, -7.4], [-1.95, 0.045, -7.4], [-1.95, 0.045, -6.1], [-2.92, 0.045, -6.1]], "#e0cf9a", { piso: true })]);
    M(caixa3(-2.85, 0.04, -7.2, -2.15, 0.14, -6.4, "#a57b4f", { topo: "#bf9466" }));
    for (const [x, z, y] of [[-2.67, -7, 0.14], [-2.33, -7, 0.14], [-2.67, -6.6, 0.14], [-2.33, -6.6, 0.14], [-2.5, -6.8, 0.44]]) M(caixa3(x - 0.15, y, z - 0.15, x + 0.15, y + 0.3, z + 0.15, "#dcc08c", { topo: "#c99c6a" }));
    // 2. Conferência: o arco confere cada caixa (verde passa; vermelho vai para o cesto de devolução)
    M(caixa3(-2.85, 0.04, -8.55, -2.35, 0.6, -8.05, "#9aa4ae", { topo: "#3a3f47" }));
    for (const z of [-8.7, -7.9]) M(caixa3(-2.65, 0.04, z - 0.05, -2.55, 1.6, z + 0.05, "#c2643f"));
    M(caixa3(-2.67, 1.6, -8.75, -2.53, 1.7, -7.85, "#c2643f"));
    M(caixa3(-2.64, 1.7, -8.6, -2.56, 1.78, -8.48, "#3fbf7f"));
    M(caixa3(-2.64, 1.7, -8.12, -2.56, 1.78, -8, "#e0533f"));
    M(caixa3(-2.25, 0.04, -9, -1.95, 0.32, -8.7, "#8f3b2e", { topo: "#4d211a" }));
    // 3. Bancada da transformação, com a receita (o SQL) pregada na parede
    M(caixa3(-2.2, 0.04, -9.85, -1, 0.7, -9.35, "#a57b4f", { topo: "#c99c6a" }));
    M(caixa3(-2.05, 0.7, -9.7, -1.85, 0.9, -9.5, "#f4e2b8", { topo: "#e5c97f" }));
    M(caixa3(-1.35, 0.7, -9.7, -1.15, 0.9, -9.5, "#e0b548", { topo: "#f2cf6b" }));
    const receita = M(caixa3(-2.1, 0.95, -9.95, -1.1, 1.75, -9.9, "#2f3a44"));
    janelas3(receita[1], { cols: 1, linhas: 4, cor: "#9fe0c0", mx: 0.12, my: 0.32, luz: false, acesa: true });
    // 4. Arquivo do histórico: gavetas com as etiquetas antigas (com data) e o calendário
    const arquivo = M(caixa3(-0.45, 0.04, -9.9, 0.45, 1.2, -9.45, "#7d868f", { topo: "#9aa4ae" }));
    janelas3(arquivo[1], { cols: 2, linhas: 3, cor: "#5b616b", mx: 0.08, my: 0.14, luz: false });
    M(caixa3(0.03, 0.46, -9.45, 0.4, 0.7, -9.12, "#9aa4ae", { topo: "#c3c9d1" }));
    for (const [z, cor] of [[-9.38, "#f6efe0"], [-9.28, "#ffe39a"], [-9.18, "#f6efe0"]]) M(caixa3(0.1, 0.7, z - 0.02, 0.33, 0.86, z + 0.02, cor));
    const calendario = M(caixa3(-0.35, 1.35, -9.95, 0.35, 1.85, -9.9, "#fffaf0"));
    janelas3(calendario[1], { cols: 4, linhas: 3, cor: "#d2553c", mx: 0.22, my: 0.25, luz: false });
    // 5. A estrela: o fato (pedidos) no centro e as dimensões em volta, ligadas por faixas no chão
    const dims = [[-0.85, -8.45, "#3d8fd6"], [0.85, -8.45, "#d9a531"], [-0.85, -7.35, "#2fae7d"], [0.85, -7.35, "#8b5fbf"]];
    for (const [x, z] of dims) {
      const L = Math.hypot(x, z + 7.9), px = (-(z + 7.9) / L) * 0.05, pz = (x / L) * 0.05;
      M([chao3([[px, 0.05, -7.9 + pz], [x + px, 0.05, z + pz], [x - px, 0.05, z - pz], [-px, 0.05, -7.9 - pz]], "#c2643f", { piso: true })]);
    }
    M(caixa3(-0.4, 0.04, -8.15, 0.4, 0.5, -7.65, "#c2643f", { topo: "#e0715e" }));
    for (let i = 0; i < 6; i++) {
      const x = -0.26 + (i % 3) * 0.26, z = -8.02 + Math.floor(i / 3) * 0.24;
      M(caixa3(x - 0.09, 0.5, z - 0.06, x + 0.09, 0.56, z + 0.06, "#f6efe0"));
    }
    for (const [x, z, cor] of dims) {
      M(caixa3(x - 0.22, 0.04, z - 0.15, x + 0.22, 0.62, z + 0.15, cor));
      M(caixa3(x - 0.1, 0.62, z - 0.08, x + 0.1, 0.78, z + 0.08, "#f6efe0"));
    }
    // 6. Prateleiras por coluna (armazenamento colunar): cada prateleira guarda uma coluna só;
    //    as placas em cima dividem por mês (as partições)
    M(caixa3(0.9, 0.04, -9.93, 2.85, 1.4, -9.87, "#9aa4ae"));
    for (const [cor, y] of [["#3d8fd6", 0.3], ["#e0b548", 0.7], ["#2fae7d", 1.1]]) {
      M(caixa3(0.9, y, -9.87, 2.85, y + 0.04, -9.55, "#7d868f"));
      for (let k = 0; k < 5; k++) { const x = 1 + k * 0.37; M(caixa3(x, y + 0.04, -9.83, x + 0.28, y + 0.3, -9.6, cor)); }
    }
    for (const x of [0.97, 1.62, 2.27]) M(caixa3(x, 1.48, -9.8, x + 0.52, 1.66, -9.76, "#fffaf0", { topo: "#c2643f" }));
    // 7. Catraca do crachá (permissões)
    for (const z of [-8.65, -7.95]) M(caixa3(2.45, 0.04, z - 0.1, 2.8, 0.85, z + 0.1, "#3d4148", { topo: "#5b6066" }));
    M(caixa3(2.58, 0.66, -8.55, 2.66, 0.72, -8.05, "#d2553c"));
    M(caixa3(2.5, 0.85, -8.72, 2.62, 0.93, -8.6, "#2f3a44", { topo: "#3fbf7f" }));
    // 8. O caixa: o balcão onde chegam as perguntas dos painéis, com a tela das respostas
    M(caixa3(2.2, 0.04, -7.15, 2.85, 0.75, -6.35, "#efe3c8", { topo: "#c2643f" }));
    const telaCaixa = M(caixa3(2.45, 0.75, -7, 2.52, 1.25, -6.5, "#273238"));
    janelas3(telaCaixa[4], { cols: 3, cor: "#4fc08d", mx: 0.2, my: 0.2, v0: 0.1, v1: 0.75, luz: false, acesa: true });
  }

  // Prédio do Lakehouse: bronze, prata e ouro, com o elevador de vidro. Por dentro, um andar sobre o outro.
  {
    grupo3("predio", [15, 3.5, -11], 3.2);
    const andares = [[0, 2.2, "#b5834f", "#5c3f24", "#d9c3a0"], [2.35, 4.55, "#c3c9d1", "#41535e", "#d5dbe1"], [4.7, 6.9, "#e0b548", "#5e4a1c", "#efdfaa"]];
    andares.forEach(([y0, y1, cor, vidro, piso], k) => {
      nivel3("predio", k, y0);
      const fs = casca("predio", k, caixa3(13, y0, -13, 17, y1, -9, cor));
      [1, 2, 3, 4].forEach((i) => janelas3(fs[i], { cols: 3, cor: vidro, mx: 0.16, my: 0.2 }));
      casca("predio", k, caixa3(12.85, y1, -13.15, 17.15, y1 + 0.15, -8.85, "#ece6d8", { teto: true }));
      dentro("predio", k, caixa3(13.05, y0, -12.95, 16.95, y0 + 0.06, -9.05, piso, { piso: true }));
    });
    casca("predio", 2, caixa3(13.8, 7.05, -12.3, 15.3, 7.75, -10.9, "#d9d3c4", { teto: true }));
    for (const [x, z] of [[17.05, -11.55], [17.55, -11.55], [17.05, -10.45], [17.55, -10.45]]) push(caixa3(x - 0.05, 0, z - 0.05, x + 0.05, 7.6, z + 0.05, "#7fb6c9"));
    for (const y of [2.25, 4.6, 7.6]) push(caixa3(17, y - 0.05, -11.6, 17.6, y + 0.05, -10.4, "#9fd0e0"));
    // Bronze: caixas de arquivos (Parquet) e o diário de transações (Delta) num atril
    for (const [x, z, n] of [[13.75, -10, 3], [13.75, -12.2, 2], [14.45, -12.3, 1]]) {
      for (let i = 0; i < n; i++) dentro("predio", 0, caixa3(x - 0.3, 0.06 + i * 0.36, z - 0.22, x + 0.3, 0.4 + i * 0.36, z + 0.22, "#f4e2b8", { topo: "#e5c97f" }));
    }
    dentro("predio", 0, caixa3(16.05, 0.06, -12.45, 16.55, 0.85, -11.95, "#7a5a3a"));
    dentro("predio", 0, caixa3(16, 0.85, -12.5, 16.6, 1, -11.9, "#f6efe0", { topo: "#fffaf0" }));
    // Prata: prateleira arrumada e a mesa com o notebook
    dentro("predio", 1, caixa3(13.15, 2.41, -12.6, 13.65, 3.2, -9.4, "#9aa4ae", { topo: "#c3c9d1" }));
    for (let i = 0; i < 5; i++) dentro("predio", 1, caixa3(13.2, 3.2, -12.4 + i * 0.6, 13.6, 3.45, -12.05 + i * 0.6, "#f6efe0"));
    dentro("predio", 1, caixa3(15.7, 2.41, -12.5, 16.7, 3.05, -11.7, "#7d868f", { topo: "#9aa4ae" }));
    dentro("predio", 1, [F3([[15.85, 3.06, -12.3], [16.55, 3.06, -12.3], [16.55, 3.5, -12.45], [15.85, 3.5, -12.45]], "#2f5560", { cull: false, brilho: 0.15 })]);
    // Ouro: o quadro com os números prontos e o balcão
    const quadro = dentro("predio", 2, caixa3(13.3, 4.76, -12.9, 15.5, 6.3, -12.7, "#2f3a44"));
    quadro[1].dec = [0.35, 0.6, 0.45, 0.8, 0.55].map((h, i) => F3([[13.5 + i * 0.4, 4.95, -12.68], [13.75 + i * 0.4, 4.95, -12.68], [13.75 + i * 0.4, 4.95 + h * 1.2, -12.68], [13.5 + i * 0.4, 4.95 + h * 1.2, -12.68]], i % 2 ? "#4fc08d" : "#e6b84a", { cull: false, brilho: 0.25 }));
    // ... e a mesma estrela do supermercado: o fato no centro, as dimensões em volta
    for (const [x, z, cor] of [[13.95, -9.95, "#3d8fd6"], [16.15, -9.95, "#d9a531"], [16.25, -12.15, "#2fae7d"]]) {
      const L = Math.hypot(x - 15, z + 11), px = (-(z + 11) / L) * 0.06, pz = ((x - 15) / L) * 0.06;
      dentro("predio", 2, [chao3([[15 + px, 4.77, -11 + pz], [x + px, 4.77, z + pz], [x - px, 4.77, z - pz], [15 - px, 4.77, -11 - pz]], "#c2643f", { piso: true })]);
      dentro("predio", 2, caixa3(x - 0.38, 4.76, z - 0.25, x + 0.38, 5.5, z + 0.25, cor));
    }
    dentro("predio", 2, caixa3(14.6, 4.76, -11.35, 15.4, 5.3, -10.65, "#c2643f", { topo: "#e0715e" }));
    // Prata: o livro de versões (para voltar no tempo), com o relógio ao lado
    dentro("predio", 1, caixa3(14.75, 2.41, -10.05, 15.05, 3.15, -9.75, "#7a5a3a"));
    dentro("predio", 1, caixa3(14.62, 3.15, -10.12, 15.18, 3.25, -9.68, "#f6efe0", { topo: "#fffaf0" }));
    ["#b5834f", "#c3c9d1", "#e0b548"].forEach((cor, i) => dentro("predio", 1, caixa3(14.7 + i * 0.04, 3.25 + i * 0.04, -10.05 + i * 0.03, 15.05 + i * 0.04, 3.29 + i * 0.04, -9.75 + i * 0.03, cor)));
    dentro("predio", 1, caixa3(15.42, 2.41, -9.93, 15.48, 3.4, -9.87, "#5b6066"));
    const mostrador = F3(Array.from({ length: 12 }, (_, i) => [15.45 + Math.cos((i / 12) * Math.PI * 2) * 0.22, 3.62 + Math.sin((i / 12) * Math.PI * 2) * 0.22, -9.86]), "#fffaf0", { cull: false });
    mostrador.dec = [[[15.44, 3.62], [15.46, 3.62], [15.46, 3.78], [15.44, 3.78]], [[15.45, 3.61], [15.58, 3.61], [15.58, 3.63], [15.45, 3.63]]]
      .map((pts) => F3(pts.map(([x, y]) => [x, y, -9.85]), "#2f3a44", { cull: false }));
    dentro("predio", 1, [mostrador]);
    // Ouro: a prensa que junta os arquivos pequenos em poucos grandes (OPTIMIZE)
    dentro("predio", 2, caixa3(13.25, 4.76, -12.35, 14.25, 5.15, -11.55, "#7d868f", { topo: "#9aa4ae" }));
    for (const x of [13.32, 14.12]) dentro("predio", 2, caixa3(x, 5.15, -12.02, x + 0.08, 6, -11.88, "#5b6066"));
    dentro("predio", 2, caixa3(13.3, 5.55, -12.2, 14.2, 5.65, -11.7, "#c2643f"));
    dentro("predio", 2, caixa3(13.45, 5.15, -12.15, 14.05, 5.45, -11.75, "#e0b548", { topo: "#efdfaa" }));
    for (let i = 0; i < 7; i++) {
      const x = 14.42 + (i % 3) * 0.2, z = -12.3 + Math.floor(i / 3) * 0.24;
      dentro("predio", 2, caixa3(x - 0.07, 4.76, z - 0.07, x + 0.07, 4.9, z + 0.07, "#f4e2b8"));
    }
    // Ouro: a catraca do catálogo na saída do elevador
    for (const z of [-11.55, -10.45]) dentro("predio", 2, caixa3(16.5, 4.76, z - 0.08, 16.7, 5.6, z + 0.08, "#3d4148", { topo: "#5b6066" }));
    dentro("predio", 2, caixa3(16.56, 5.38, -11.47, 16.64, 5.44, -10.53, "#d2553c"));
    // Ouro: a janela do SQL, de onde o painel lê direto do lago
    dentro("predio", 2, caixa3(14.5, 4.76, -9.55, 15.5, 5.4, -9.15, "#7d868f", { topo: "#9aa4ae" }));
    const telaSql = dentro("predio", 2, caixa3(14.62, 5.4, -9.3, 15.38, 5.95, -9.24, "#273238"));
    janelas3(telaSql[1], { cols: 4, cor: "#e6b84a", mx: 0.2, my: 0.2, v0: 0.1, v1: 0.8, luz: false, acesa: true });
  }

  // Lojas especializadas (Data Marts)
  for (const [x, cor, escura] of [[-10, "#d9a531", "#b8861c"], [-6, "#d8794f", "#b85c36"], [-2, "#46a07e", "#2f7d60"]]) {
    const w = push(caixa3(x - 1.3, 0, 11.4, x + 1.3, 1.7, 13.6, "#f4ecdc"));
    janelas3(w[2], { cols: 2, cor: "#3b4a4f", v0: 0.18, v1: 0.82, mx: 0.12, my: 0.05 });
    janelas3(w[1], { cols: 2, cor: "#3b4a4f", v0: 0.3, v1: 0.8 });
    push(telhado3(x - 1.5, 11.2, x + 1.5, 13.8, 1.7, 0.9, escura, { empena: "#f4ecdc" }));
    // A faixa terracota é a marca do supermercado: as lojas são filiais dele (o recorte vem do centro)
    push(caixa3(x - 1.32, 1.47, 11.3, x + 1.32, 1.7, 11.4, "#c2643f"));
    for (let k = 0; k < 5; k++) {
      const a = x - 1.2 + k * 0.48, b = a + 0.48;
      est.push(chao3([[a, 1.45, 11.4], [b, 1.45, 11.4], [b, 1.12, 10.85], [a, 1.12, 10.85]], k % 2 ? "#fbf6ea" : cor, { cull: false }));
    }
  }

  // Bairros (Data Mesh): casinhas com telhado da cor do bairro e um mastro
  for (const bairro of CASAS3D) {
    for (const [hx, hz] of bairro.casas) {
      const w = push(caixa3(hx - 0.8, 0, hz - 0.7, hx + 0.8, 1.15, hz + 0.7, "#f2e9d8"));
      janelas3(w[1], { cols: 2, cor: "#3e5058", v0: 0.35, v1: 0.85 });
      janelas3(w[2], { cols: 2, cor: "#3e5058", v0: 0.35, v1: 0.85 });
      push(telhado3(hx - 0.95, hz - 0.85, hx + 0.95, hz + 0.85, 1.15, 0.75, bairro.cor, { empena: "#f2e9d8" }));
    }
    const [mx, mz] = bairro.mastro;
    push(caixa3(mx - 0.05, 0, mz - 0.05, mx + 0.05, 2.6, mz + 0.05, "#5b6066"));
    // A vitrine do bairro: o produto de dados que ele oferece, com etiqueta na cor do bairro
    const [vx, vz] = bairro.vitrine;
    push(caixa3(vx - 0.32, 0, vz - 0.28, vx + 0.32, 0.5, vz + 0.28, "#e6dcc8", { topo: "#cfc4ad" }));
    push(caixa3(vx - 0.14, 0.5, vz - 0.14, vx + 0.14, 0.78, vz + 0.14, bairro.cor));
    push(caixa3(vx - 0.3, 0.5, vz - 0.26, vx + 0.3, 1.05, vz + 0.26, "#bfe3f2", { alfa: 0.4 }));
    // A etiqueta (o contrato do produto) na frente e do lado
    push(caixa3(vx - 0.22, 0.2, vz - 0.31, vx + 0.22, 0.38, vz - 0.28, bairro.cor));
    push(caixa3(vx - 0.35, 0.2, vz - 0.19, vx - 0.32, 0.38, vz + 0.19, bairro.cor));
  }

  // Estradas inteligentes (Data Fabric): placa e postes da cancela
  push(caixa3(10.94, 0, 4.94, 11.06, 2.1, 5.06, "#5b6066"));
  push(caixa3(10.25, 1.55, 4.95, 11.75, 1.95, 5.05, "#b54a6b"));
  push(caixa3(10.45, 1.05, 4.95, 11.55, 1.38, 5.05, "#f2ead8"));
  for (const [x, z] of [CANCELA3D.a, CANCELA3D.b]) push(caixa3(x - 0.13, 0, z - 0.13, x + 0.13, 1.05, z + 0.13, "#3d4148", { topo: "#d2553c" }));
  // Câmera de segurança da cancela: grava quem passa (o registro de auditoria)
  push(caixa3(9.55, 0, 4.55, 9.65, 1.9, 4.65, "#5b6066"));
  push(caixa3(9.25, 1.82, 4.48, 9.75, 2.1, 4.72, "#2f3a44", { topo: "#4a5560" }));
  push(caixa3(9.12, 1.88, 4.54, 9.25, 2.04, 4.66, "#11161a"));

  // Antena do site e do app
  push(caixa3(23.3, 0, -2.7, 24.7, 0.4, -1.3, "#9aa1a8"));
  [[0.4, 2.3, 0.6, 0.48], [2.3, 4.2, 0.48, 0.36], [4.2, 6.1, 0.36, 0.25], [6.1, 8, 0.25, 0.14]].forEach(([y0, y1, r0, r1], i) => push(prisma3(24, -2, y0, y1, r0, r1, 4, i % 2 ? "#f2efe8" : "#c84b3c", { rot: Math.PI / 4 })));
  push(esfera3(24.55, 6.6, -2, 0.45, "#e9ecef", { seg: 6, aneis: 3, achatar: 0.5 }));

  // ---------- Bairro da engenharia ----------
  // Torre de controle (orquestração). Por dentro, a cabine tem a mesa com o DAG e quem cuida dele.
  {
    const [tx, tz] = TORRE3D, semTopo = (fs) => fs.slice(0, -1);
    grupo3("torre", [tx, 7, tz], 1.9);
    nivel3("torre", 0).solido.push(...prisma3(tx, tz, 0, 0.6, 1.4, 1.25, 8, "#cfc6b4"),
      ...semTopo(prisma3(tx, tz, 0.6, 3, 0.72, 0.64, 8, "#f0ebe0")),
      ...semTopo(prisma3(tx, tz, 3, 3.4, 0.64, 0.62, 8, "#c84b3c")),
      ...semTopo(prisma3(tx, tz, 3.4, 6, 0.62, 0.55, 8, "#f0ebe0")));
    casca("torre", 1, prisma3(tx, tz, 6, 6.25, 0.55, 1.62, 8, "#d9d3c4"));
    const cabine = casca("torre", 1, semTopo(prisma3(tx, tz, 6.25, 7.9, 1.5, 1.62, 8, "#e9e2d2")));
    cabine.forEach((f) => janelas3(f, { cols: 1, cor: "#6fa3b8", mx: 0.1, my: 0.1, v0: 0.3, v1: 0.95 }));
    casca("torre", 1, prisma3(tx, tz, 7.9, 8.15, 1.75, 1.75, 8, "#c84b3c", { teto: true }));
    casca("torre", 1, prisma3(tx, tz, 8.15, 8.6, 1.75, 0.3, 8, "#c84b3c", { teto: true }));
    casca("torre", 1, caixa3(tx - 0.05, 8.6, tz - 0.05, tx + 0.05, 9.4, tz + 0.05, "#5b6066", { teto: true }));
    dentro("torre", 1, prisma3(tx, tz, 6.25, 6.3, 1.5, 1.5, 8, "#e9e2d2", { piso: true }));
    dentro("torre", 1, caixa3(tx - 0.78, 6.3, tz - 0.55, tx + 0.78, 6.85, tz + 0.55, "#4a5560", { topo: "#2f3a44" }));
    for (const [a, b] of DAG3D.ligacoes) {
      const [ax, az] = DAG3D.nos[a], [bx, bz] = DAG3D.nos[b], L = Math.hypot(bx - ax, bz - az), px = (-(bz - az) / L) * 0.025, pz = ((bx - ax) / L) * 0.025;
      dentro("torre", 1, [chao3([[tx + ax + px, 6.86, tz + az + pz], [tx + bx + px, 6.86, tz + bz + pz], [tx + bx - px, 6.86, tz + bz - pz], [tx + ax - px, 6.86, tz + az - pz]], "#9fb3c0")]);
    }
    dentro("torre", 1, figura3(tx, tz - 0.98, 0, 0.55, { roupa: "#3d8fd6", calca: "#2f3a44", pele: "#c99a74", cabelo: "#5a3d26" }, 0, 6.3));
  }

  // Banco da loja (banco operacional): o cilindro dos desenhos de banco de dados.
  // Por dentro: a tabela de pedidos e a impressora do diário de mudanças (CDC), ao lado da saída do cano.
  {
    const [bx, bz] = BANCO3D;
    grupo3("banco", [bx, 1.9, bz], 2.4);
    [[0, 1.15], [1.3, 2.45], [2.6, 3.75]].forEach(([y0, y1]) => {
      const fs = casca("banco", 0, prisma3(bx, bz, y0, y1, 2.2, 2.2, 12, "#6f8fb0").slice(0, -1));
      casca("banco", 0, prisma3(bx, bz, y1, y1 + 0.15, 2.28, 2.28, 12, "#dfe7ef").slice(0, -1));
      fs.forEach((f, i) => { if (i % 3 === 1) janelas3(f, { cols: 1, cor: "#33505a", v0: 0.3, v1: 0.75, mx: 0.22 }); });
    });
    casca("banco", 0, prisma3(bx, bz, 3.9, 4.15, 2.28, 2, 12, "#dfe7ef", { teto: true }));
    dentro("banco", 0, prisma3(bx, bz, 0, 0.05, 2.15, 2.15, 12, "#e3e8ee", { piso: true }));
    dentro("banco", 0, caixa3(bx - 0.95, 0.05, bz - 1, bx + 0.95, 0.5, bz - 0.2, "#4a5560", { topo: "#2f3a44" }));
    for (let i = 0; i < 4; i++) dentro("banco", 0, caixa3(bx - 0.85, 0.5 + i * 0.16, bz - 0.9, bx + 0.85, 0.62 + i * 0.16, bz - 0.3, i % 2 ? "#f4f6f8" : "#dfe7ef"));
    dentro("banco", 0, caixa3(bx - 0.95, 0.05, bz + 1, bx - 0.25, 0.7, bz + 1.6, "#6f7780", { topo: "#8a929b" }));
    // Cano de vidro até o lago (espelhamento) e a boia com a cópia espelhada
    const { a, b } = CANO3D, L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const mapa = rotaY3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(b[1] - a[1], b[0] - a[0]));
    push(caixa3(-L / 2, 0.55, -0.22, L / 2, 0.95, 0.22, "#bfe3f2", { map: mapa, alfa: 0.55 }));
    for (let x = -L / 2 + 0.6; x < L / 2; x += 1.6) push(caixa3(x - 0.07, 0, -0.07, x + 0.07, 0.55, 0.07, "#7d868f", { map: mapa }));
    C3.cano = { mapa, L };
    push(caixa3(-14.45, 0.02, -5.5, -13.35, 0.18, -4.5, "#a57b4f", { topo: "#bf9466" }));
    push(prisma3(-13.9, -5, 0.18, 0.75, 0.38, 0.38, 10, "#9fc4e0", { topo: "#dfeef8" }));
  }

  // Usina de processamento (Spark): o driver divide o trabalho entre as máquinas (workers).
  // As chaminés ficam do lado de fora, uma por máquina; a passarela leva ao prédio do Lakehouse.
  {
    const { x0, x1, z0, z1, workers } = USINA3D;
    grupo3("usina", [(x0 + x1) / 2, 1.5, (z0 + z1) / 2], 2.5);
    const w = casca("usina", 0, caixa3(x0, 0, z0, x1, 3.3, z1, "#b5654a"));
    janelas3(w[1], { cols: 4, cor: "#3b2f2a", v0: 0.35, v1: 0.85 });
    janelas3(w[3], { cols: 2, cor: "#3b2f2a", v0: 0.35, v1: 0.85 });
    janelas3(w[4], { cols: 2, cor: "#3b2f2a", v0: 0.35, v1: 0.85 });
    casca("usina", 0, caixa3(x0 - 0.1, 3.3, z0 - 0.1, x1 + 0.1, 3.5, z1 + 0.1, "#7d4a39", { teto: true }));
    for (const x of workers) {
      push(prisma3(x, z0 - 0.45, 0, 5.4, 0.32, 0.24, 6, "#c9b8a6"));
      push(prisma3(x, z0 - 0.45, 4.6, 5, 0.29, 0.28, 6, "#c84b3c"));
      push(caixa3(x - 0.1, 1.5, z0 - 0.3, x + 0.1, 1.7, z0, "#8a8f96"));
    }
    push(caixa3(13.2, 2.35, z1, 14.1, 3.15, -13, "#bfe3f2", { alfa: 0.5 }));
    dentro("usina", 0, caixa3(x0 + 0.05, 0, z0 + 0.05, x1 - 0.05, 0.05, z1 - 0.05, "#cfc6b4", { piso: true }));
    dentro("usina", 0, caixa3(11.8, 0.05, -16.6, 12.8, 0.8, -16, "#4a5560", { topo: "#2f3a44" }));
  // A tela do chefe (driver) mostra o plano: as etapas ligadas, da esquerda para a direita
  const telaU = dentro("usina", 0, [F3([[11.9, 0.81, -16.15], [12.7, 0.81, -16.15], [12.7, 1.25, -16.35], [11.9, 1.25, -16.35]], "#2f5560", { cull: false, brilho: 0.2 })]);
  const PU = (u, v) => [11.9 + 0.8 * u, 0.81 + 0.44 * v + 0.004, -16.15 - 0.2 * v + 0.009];
  telaU[0].dec = [[0.14, 0.5], [0.4, 0.27], [0.4, 0.73], [0.64, 0.5], [0.86, 0.5]].map(([u, v], i) =>
    F3([PU(u - 0.05, v - 0.09), PU(u + 0.05, v - 0.09), PU(u + 0.05, v + 0.09), PU(u - 0.05, v + 0.09)], i === 4 ? "#f2c037" : "#7fd3a8", { cull: false, brilho: 0.3 }))
    .concat([[0.19, 0.35, 0.5, 0.27], [0.19, 0.35, 0.5, 0.73], [0.45, 0.59, 0.27, 0.5], [0.45, 0.59, 0.73, 0.5], [0.69, 0.81, 0.5, 0.5]].map(([u0, u1, v0, v1]) =>
      F3([PU(u0, v0 - 0.015), PU(u1, v1 - 0.015), PU(u1, v1 + 0.015), PU(u0, v0 + 0.015)], "#cfe8dc", { cull: false, brilho: 0.25 })));
    for (const x of workers) {
      dentro("usina", 0, caixa3(x - 0.32, 0.05, -18.5, x + 0.32, 1, -17.7, "#7d868f", { topo: "#9aa4ae" }));
      dentro("usina", 0, prisma3(x, -18.1, 1, 1.14, 0.22, 0.22, 8, "#c2643f"));
    }
    // 1. O tubo que desce da passarela e a bandeja onde o pedido (o job) chega
    dentro("usina", 0, caixa3(13.52, 0.05, -16.02, 14.12, 0.75, -15.5, "#7d868f", { topo: "#9aa4ae" }));
    dentro("usina", 0, caixa3(13.62, 0.75, -15.92, 14.02, 0.79, -15.62, "#f6efe0"));
    dentro("usina", 0, prisma3(13.85, -15.68, 0.95, 2.62, 0.11, 0.11, 8, "#bfe3f2", { alfa: 0.6 }));
    dentro("usina", 0, caixa3(13.74, 2.55, -15.75, 13.96, 2.8, -15.42, "#bfe3f2", { alfa: 0.6 }));
    // 2. O chefe (driver) atrás da mesa do plano
    dentro("usina", 0, figura3(12.3, -16.95, 0, 0.6, { roupa: "#c84b3c", calca: "#2f3a44", pele: "#8d5a3b", cabelo: "#2a1d14" }));
    // 3. A mesa das partições: o trabalho dividido em quatro caixotes, um de cada cor
    dentro("usina", 0, caixa3(10.55, 0.05, -16.5, 11.38, 0.75, -15.9, "#a57b4f", { topo: "#c99c6a" }));
    CORES_PART3.forEach((c, i) => {
      const x = 10.6 + i * 0.195;
      dentro("usina", 0, caixa3(x, 0.75, -16.36, x + 0.17, 0.88, -16.04, "#dcc08c", { topo: "#c99c6a" }));
      dentro("usina", 0, caixa3(x + 0.04, 0.88, -16.26, x + 0.13, 0.97, -16.14, c));
    });
    // 5. A esteira do shuffle, na frente das máquinas: as fichas passam de uma máquina para outra
    dentro("usina", 0, caixa3(10.75, 0.05, -17.62, 13.95, 0.42, -17.32, "#5b6066", { topo: "#3a3f45" }));
    // 6. Duas máquinas extras, desligadas, esperando o volume crescer
    for (const z of [-17.06, -16.6]) dentro("usina", 0, caixa3(13.64, 0.05, z - 0.19, 14.1, 0.8, z + 0.19, "#9aa1a8", { topo: "#b8bec4" }));
  }

  // Oficina do código (CI/CD). Por dentro: a bancada do Git, a mesa de revisão e o portão dos testes.
  // Do lado de fora, as garagens Dev e Teste.
  {
    const { x0, x1, z0, z1 } = OFICINA3D;
    grupo3("oficina", [(x0 + x1) / 2, 1.3, (z0 + z1) / 2], 3.4);
    const w = casca("oficina", 0, caixa3(x0, 0, z0, x1, 2.4, z1, "#e8dcc6"));
    janelas3(w[1], { cols: 2, cor: "#6b5a4a", v0: 0, v1: 0.72, mx: 0.18, my: 0.02 });
    janelas3(w[2], { cols: 3, cor: "#3e5058", v0: 0.4, v1: 0.85 });
    janelas3(w[3], { cols: 2, cor: "#3e5058", v0: 0.4, v1: 0.85 });
    janelas3(w[4], { cols: 2, cor: "#3e5058", v0: 0.4, v1: 0.85 });
    casca("oficina", 0, telhado3(x0 - 0.2, z0 - 0.2, x1 + 0.2, z1 + 0.2, 2.4, 1, "#5b6f8a", { empena: "#e8dcc6", teto: true }));
    dentro("oficina", 0, caixa3(x0 + 0.05, 0, z0 + 0.05, x1 - 0.05, 0.05, z1 - 0.05, "#d8d2c4", { piso: true }));
    dentro("oficina", 0, caixa3(-3.6, 0.05, -18.3, -2.4, 0.75, -17, "#a57b4f", { topo: "#c99c6a" }));
    const tela = dentro("oficina", 0, caixa3(-3.35, 0.75, -18.25, -2.65, 1.3, -18.12, "#273238"));
    tela[1].dec = ["#4fc08d", "#e6b84a", "#3d8fd6"].map((c, i) => F3([[-3.28 + i * 0.08, 0.86 + i * 0.13, -18.1], [-2.72, 0.86 + i * 0.13, -18.1], [-2.72, 0.9 + i * 0.13, -18.1], [-3.28 + i * 0.08, 0.9 + i * 0.13, -18.1]], c, { cull: false, brilho: 0.25 }));
    dentro("oficina", 0, prisma3(-1.3, -17.3, 0.05, 0.72, 0.5, 0.5, 8, "#8f6b47", { topo: "#b48a5e" }));
    dentro("oficina", 0, caixa3(-1.45, 0.72, -17.4, -1.1, 0.74, -17.15, "#f6efe0"));
    dentro("oficina", 0, figura3(-1.3, -18.1, 0, 0.6, { roupa: "#3d8fd6", calca: "#2f3a44", pele: "#c99a74", cabelo: "#5a3d26" }));
    for (const z of [-18.15, -16.45]) dentro("oficina", 0, caixa3(0.5, 0.05, z - 0.1, 0.7, 1.9, z + 0.1, "#5b6066"));
    dentro("oficina", 0, caixa3(0.45, 1.9, -18.3, 0.75, 2.1, -16.3, "#5b6066"));
    // O quadro do histórico na parede do fundo: a linha principal e o ramo, com um ponto por commit
    const quadro = dentro("oficina", 0, caixa3(-2.3, 0.75, -19.45, -0.45, 1.75, -19.4, "#f6efe0"));
    const zq = -19.39, ret = (x0, y0, x1, y1, c) => F3([[x0, y0, zq], [x1, y0, zq], [x1, y1, zq], [x0, y1, zq]], c, { cull: false });
    quadro[1].dec = [ret(-2.15, 0.98, -0.6, 1.02, "#5b6066"), ret(-1.7, 1.38, -0.85, 1.42, "#8b5fbf"), ret(-1.72, 1, -1.68, 1.4, "#8b5fbf"), ret(-0.87, 1, -0.83, 1.4, "#8b5fbf"),
      ...[-2.05, -1.7, -1.25, -0.85, -0.6].map((x) => ret(x - 0.045, 0.955, x + 0.045, 1.045, "#3d8fd6")),
      ...[-1.45, -1.15].map((x) => ret(x - 0.045, 1.355, x + 0.045, 1.445, "#8b5fbf"))];
    // A mesa da embalagem, no canto da frente, depois do portão: a versão aprovada vira uma caixa lacrada
    dentro("oficina", 0, caixa3(0.85, 0.05, -16.2, 1.42, 0.72, -15.6, "#a57b4f", { topo: "#c99c6a" }));
    dentro("oficina", 0, caixa3(0.98, 0.72, -16.06, 1.3, 0.98, -15.74, "#dcc08c", { topo: "#c99c6a" }));
    dentro("oficina", 0, caixa3(1.1, 0.72, -16.07, 1.18, 0.99, -15.73, "#8b5fbf"));
  }
  for (const [gx, gz, cor] of GARAGENS3D) {
    chao.push(chao3([[gx - 0.75, 0.03, gz - 0.95], [gx + 0.75, 0.03, gz - 0.95], [gx + 0.75, 0.03, gz + 0.95], [gx - 0.75, 0.03, gz + 0.95]], "#c9c2b1"));
    push(caixa3(gx - 0.75, 0, gz - 0.95, gx + 0.75, 1.7, gz - 0.8, "#e8dcc6"));
    for (const dx of [-0.7, 0.7]) push(caixa3(gx + dx - 0.06, 0, gz + 0.85, gx + dx + 0.06, 1.7, gz + 0.97, "#5b6066"));
    push(caixa3(gx - 0.9, 1.7, gz - 1.05, gx + 0.9, 1.86, gz + 1.05, cor, { alfa: 0.6 }));
    push(caixa3(gx - 0.5, 0.03, gz - 0.55, gx + 0.5, 0.32, gz + 0.25, "#5b6066", { topo: "#3a3f45" }));
    for (const dz of [-0.3, 0]) push(caixa3(gx - 0.14, 0.32, gz + dz - 0.12, gx + 0.14, 0.52, gz + dz + 0.12, "#dcc08c", { topo: "#c99c6a" }));
  }

  // Estação de trem (mensageria): três trilhos lado a lado (as partições), a plataforma e os túneis.
  {
    const { xs, z0, z1 } = TRILHOS3D;
    chao.push(chao3([[17.9, 0.025, z1], [21.7, 0.025, z1], [21.7, 0.025, z0], [17.9, 0.025, z0]], "#b3a999"));
    for (const x of xs) {
      for (let z = z1 + 0.2; z < z0 - 0.1; z += 0.55) chao.push(chao3([[x - 0.45, 0.04, z], [x + 0.45, 0.04, z], [x + 0.45, 0.04, z + 0.18], [x - 0.45, 0.04, z + 0.18]], "#7a5a3a"));
      for (const dx of [-0.28, 0.28]) chao.push(chao3([[x + dx - 0.04, 0.06, z1], [x + dx + 0.04, 0.06, z1], [x + dx + 0.04, 0.06, z0], [x + dx - 0.04, 0.06, z0]], "#5b6066"));
    }
    push(caixa3(17.2, 0, -6.6, 18.2, 0.35, 2.2, "#d8cdb8", { topo: "#e6dcc8" }));
    for (const z of [-5.8, -2, 1.8]) push(caixa3(17.35, 0.35, z - 0.06, 17.47, 2.3, z + 0.06, "#5b6066"));
    push(caixa3(17.1, 2.3, -6.4, 18.35, 2.45, 2.4, "#c84b3c"));
    const casa = push(caixa3(21.6, 0, 1.6, 23, 1.6, 4.2, "#f2e9d8"));
    janelas3(casa[4], { cols: 2, cor: "#3e5058", v0: 0.35, v1: 0.85 });
    push(telhado3(21.45, 1.45, 23.15, 4.35, 1.6, 0.7, "#c84b3c", { empena: "#f2e9d8" }));
    for (const [za, zb, fundo] of [[z0, z0 + 0.8, z0 + 0.79], [z1 - 0.8, z1, z1 - 0.79]]) {
      push(caixa3(17.9, 0, za, 18.25, 1.6, zb, "#9a8f80"));
      push(caixa3(21.35, 0, za, 21.7, 1.6, zb, "#9a8f80"));
      push(caixa3(17.9, 1.6, za, 21.7, 2.1, zb, "#9a8f80", { topo: "#7fa86b" }));
      push([F3([[18.25, 0, fundo], [21.35, 0, fundo], [21.35, 1.6, fundo], [18.25, 1.6, fundo]], "#2b2f33", { cull: false })]);
    }
  }

  // Árvores e pedras, longe das ruas e das construções
  const livres = [[-15, -2, 6.8], [0, -8, 4.8], [15, -11, 4], [-10, 12.5, 2.4], [-6, 12.5, 2.4], [-2, 12.5, 2.4], [6, 5.5, 3.3], [-21, 7.6, 3.2], [24, -2, 1.8], [11, 5, 1.2], [-12.2, 1.6, 2],
    [TORRE3D[0], TORRE3D[1], 2.2], [BANCO3D[0], BANCO3D[1], 3.1], [12.3, -17.1, 2.9], [12.3, -19.3, 2.2], [-1.25, -17.25, 3.7], [3.1, -17.6, 1.5], [5.3, -17.6, 1.5], [22.3, 2.9, 1.7]];
  CASAS3D.forEach((b) => b.casas.forEach(([x, z]) => livres.push([x, z, 1.7])));
  const todasRuas = [...ESTRADAS3D, ...VIELAS3D, [ESTEIRA3D.a, ESTEIRA3D.b], [CANO3D.a, CANO3D.b],
    [[18.8, -9.6], [18.8, 5.8]], [[20.8, -9.6], [20.8, 5.8]], [[17.7, -6.6], [17.7, 2.4]], [[13.65, -15.4], [13.65, -13]],
    [[-13.2, -6.2], [-3.7, -8.8]], [[5.3, -17.6], [5.3, -15.6], [4.6, -11.5], [4, -5.4]]];
  const longe = (x, z, folga) => livres.every(([lx, lz, r]) => Math.hypot(x - lx, z - lz) > r + folga) &&
    todasRuas.every((pts) => pts.slice(1).every((p, i) => distSeg3(x, z, pts[i], p) > 1.6 + folga));
  let arvores = 0;
  for (let tent = 0; tent < 900 && arvores < 58; tent++) {
    const a = rnd() * Math.PI * 2, r = 2 + Math.sqrt(rnd()) * 22.5, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!longe(x, z, 0)) continue;
    const s = 0.8 + rnd() * 0.5;
    livres.push([x, z, 1.1 * s]);
    const arvore = prisma3(x, z, 0, 0.55 * s, 0.14 * s, 0.11 * s, 5, "#7a5a3a");
    if (rnd() < 0.55) {
      arvore.push(...prisma3(x, z, 0.45 * s, 1.9 * s, 0.95 * s, 0, 7, rnd() < 0.5 ? "#3f8a57" : "#4a9a62", { rot: rnd() }));
      arvore.push(...prisma3(x, z, 1.35 * s, 2.6 * s, 0.68 * s, 0, 7, "#55a56b", { rot: rnd() }));
    } else {
      arvore.push(...esfera3(x, 1.3 * s, z, 0.85 * s, rnd() < 0.5 ? "#5aa86a" : "#6fb46e", { seg: 7, aneis: 4, rot: rnd() }));
    }
    push(arvore, true);
    arvores++;
  }
  for (let k = 0, pedras = 0; k < 300 && pedras < 10; k++) {
    const a = rnd() * Math.PI * 2, r = 23 + rnd() * 2.6, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!longe(x, z, -0.6)) continue;
    push(esfera3(x, 0.15, z, 0.5 + rnd() * 0.5, rnd() < 0.5 ? "#a9a49a" : "#bdb7ab", { seg: 5, aneis: 3, achatar: 0.6, rot: rnd() }));
    pedras++;
  }

  // Postes de luz, longe das árvores e das construções
  const postes = POSTES3D.filter(([x, z]) => livres.every(([lx, lz, r]) => Math.hypot(x - lx, z - lz) > r * 0.75));
  for (const [x, z] of postes) push([...prisma3(x, z, 0, 1.75, 0.06, 0.05, 5, "#4a4f55"), ...caixa3(x - 0.13, 1.75, z - 0.13, x + 0.13, 1.92, z + 0.13, "#f3e6b0", { luz: true, topo: "#5b6066" })]);

  // Nuvens (modelos que se movem a cada quadro)
  const nuvem = (bolas) => bolas.flatMap(([x, y, z, r]) => esfera3(x, y, z, r, "#f7f8f9", { seg: 7, aneis: 4, brilho: 0.08 }));
  const nuvemChuva = nuvem([[0, 0, 0, 1.8], [1.6, -0.3, 0.4, 1.3], [-1.7, -0.3, -0.3, 1.4], [0.4, 0.9, -0.4, 1.3], [-0.8, -0.5, 1.1, 1.1], [0.9, -0.4, -1.2, 1.1]]);
  const nuvemAlta = nuvem([[0, 0, 0, 1.5], [1.4, -0.2, 0.2, 1.1], [-1.3, -0.25, 0, 1.15], [0.2, 0.7, 0, 1]]);
  // Cada lugar com interior ganha a caixa que o envolve (para saber o que fica dentro, na frente ou atrás dele)
  for (const g of Object.values(grupos)) {
    const fs = g.niveis.flatMap((nv) => (nv ? [...nv.solido, ...nv.casca, ...nv.dentro] : []));
    const c = [0, 1, 2].map((i) => fs.flatMap((f) => f.p.map((p) => p[i])));
    g.caixa = [Math.min(...c[0]), Math.min(...c[1]), Math.min(...c[2]), Math.max(...c[0]), Math.max(...c[1]), Math.max(...c[2])];
    g.obj = { ...centroRaio3(fs), arvore: false, a: 1, fundo: false };
  }
  return { chao, est, grupos, objs, postes, nuvemChuva, nuvemAlta };
}

// Centro e raio de um conjunto de faces
function centroRaio3(fs) {
  const c = [0, 0, 0];
  let n = 0, r = 0;
  for (const f of fs) for (const p of f.p) { c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; n++; }
  c[0] /= n; c[1] /= n; c[2] /= n;
  for (const f of fs) for (const p of f.p) r = Math.max(r, Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]));
  return { c, r };
}

// ---------- Câmera e projeção ----------
function prepararCamera3() {
  const { cam, W, H } = C3;
  const cp = Math.cos(cam.pitch);
  const E = [cam.alvo[0] + cam.dist * cp * Math.sin(cam.yaw), cam.alvo[1] + cam.dist * Math.sin(cam.pitch), cam.alvo[2] + cam.dist * cp * Math.cos(cam.yaw)];
  const Fw = V3.norm(V3.sub(cam.alvo, E));
  const R = V3.norm(V3.cross(Fw, [0, 1, 0]));
  const U = V3.cross(R, Fw);
  C3.cb = { E, R, U, F: Fw, f: (H / 2) / Math.tan((38 * Math.PI / 180) / 2), cx: W / 2, cy: H / 2 };
}

function paraCamera3(p) {
  const b = C3.cb, x = p[0] - b.E[0], y = p[1] - b.E[1], z = p[2] - b.E[2];
  return [x * b.R[0] + y * b.R[1] + z * b.R[2], x * b.U[0] + y * b.U[1] + z * b.U[2], x * b.F[0] + y * b.F[1] + z * b.F[2]];
}

function projetar3(p) {
  const c = paraCamera3(p), b = C3.cb;
  if (c[2] < PERTO3) return null;
  return [b.cx + (b.f * c[0]) / c[2], b.cy - (b.f * c[1]) / c[2], c[2]];
}

function cortarPerto3(cs) {
  const out = [];
  for (let i = 0; i < cs.length; i++) {
    const a = cs[i], b = cs[(i + 1) % cs.length], ina = a[2] > PERTO3, inb = b[2] > PERTO3;
    if (ina) out.push(a);
    if (ina !== inb) {
      const k = (PERTO3 - a[2]) / (b[2] - a[2]);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, PERTO3]);
    }
  }
  return out;
}

function prepararFace3(f, forcar = false, porDentro = false) {
  const b = C3.cb, p0 = f.p[0];
  const frente = f.n[0] * (b.E[0] - p0[0]) + f.n[1] * (b.E[1] - p0[1]) + f.n[2] * (b.E[2] - p0[2]) > 0;
  // Por dentro: some o teto e as paredes viradas para a câmera; ficam as do fundo.
  if (porDentro) { if (f.teto || frente) return null; }
  else if (f.cull && !forcar && !frente) return null;
  const cs = f.p.map(paraCamera3);
  let dentro = 0;
  for (const c of cs) if (c[2] > PERTO3) dentro++;
  if (!dentro) return null;
  const pol = dentro === cs.length ? cs : cortarPerto3(cs);
  let z = 0, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const scr = pol.map((c) => {
    z += c[2];
    const sx = b.cx + (b.f * c[0]) / c[2], sy = b.cy - (b.f * c[1]) / c[2];
    if (sx < x0) x0 = sx; if (sx > x1) x1 = sx; if (sy < y0) y0 = sy; if (sy > y1) y1 = sy;
    return [sx, sy];
  });
  if (x1 < -20 || x0 > C3.W + 20 || y1 < -20 || y0 > C3.H + 20) return null;
  return { z: z / pol.length, scr, f, a: f.alfa || 0 };
}

function corNevoa3(f, z) {
  const k = Math.max(0, Math.min(0.78, (z - 42) / 90)), n = C3.noiteAgora ?? C3.noite;
  if (n >= 0.01) {
    // À noite tudo escurece e fica azulado; as janelas acesas puxam para o amarelo e as telas continuam iguais.
    // A cor fica guardada na face enquanto a noite e a distância não mudam.
    const nq = Math.round(n * 24), kq = Math.round(k * 24), chave = nq * 32 + kq;
    if (f._ch === chave) return f._cs;
    const nn = nq / 24, kk = kq / 24, c = f.c;
    const b = f.acesa ? c : f.luz ? c.map((v, i) => v + (LUZ_JANELA3[i] - v) * nn * 0.9) : [c[0] * (1 - 0.7 * nn), c[1] * (1 - 0.64 * nn), c[2] * (1 - 0.45 * nn)];
    const nev = NEVOA3.map((v, i) => v + (NEVOA_NOITE3[i] - v) * nn);
    f._ch = chave;
    return (f._cs = `rgb(${(b[0] + (nev[0] - b[0]) * kk) | 0},${(b[1] + (nev[1] - b[1]) * kk) | 0},${(b[2] + (nev[2] - b[2]) * kk) | 0})`);
  }
  if (k <= 0) return f.cs;
  const c = f.c;
  return `rgb(${(c[0] + (NEVOA3[0] - c[0]) * k) | 0},${(c[1] + (NEVOA3[1] - c[1]) * k) | 0},${(c[2] + (NEVOA3[2] - c[2]) * k) | 0})`;
}

function pintar3(ctx, item) {
  const { scr, f, z } = item;
  ctx.beginPath();
  ctx.moveTo(scr[0][0], scr[0][1]);
  for (let i = 1; i < scr.length; i++) ctx.lineTo(scr[i][0], scr[i][1]);
  ctx.closePath();
  const cor = corNevoa3(f, z);
  if (item.a) ctx.globalAlpha = item.a;
  ctx.fillStyle = cor;
  ctx.fill();
  if (!item.a) {
    ctx.strokeStyle = cor;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  if (f.dec) for (const d of f.dec) { const it = prepararFace3(d, true); if (it) { if (item.a) it.a = item.a; pintar3(ctx, it); } }
}

// ---------- Elementos que se mexem ----------
function octaedro3(p, s, ang, cor) {
  const T = [p[0], p[1] + s * 1.35, p[2]], B = [p[0], p[1] - s * 1.35, p[2]];
  const e = [0, 1, 2, 3].map((i) => [p[0] + Math.cos(ang + (i * Math.PI) / 2) * s, p[1], p[2] + Math.sin(ang + (i * Math.PI) / 2) * s]);
  const fs = [];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    fs.push(F3([e[j], e[i], T], cor, { cull: false, brilho: 0.32 }));
    fs.push(F3([e[i], e[j], B], cor, { cull: false, brilho: 0.12 }));
  }
  return fs;
}

function mover3(faces, dx, dy, dz) {
  return faces.map((f) => ({ ...f, p: f.p.map((q) => [q[0] + dx, q[1] + dy, q[2] + dz]), dec: null }));
}

function brilho3(lista, p, raio, cor, forca = 1) {
  const q = projetar3(p);
  if (!q) return;
  const r = (C3.cb.f * raio) / q[2];
  lista.push({ z: q[2] - 0.3, s: (ctx) => {
    const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r);
    g.addColorStop(0, `rgba(${cor},${0.85 * forca})`);
    g.addColorStop(0.35, `rgba(${cor},${0.35 * forca})`);
    g.addColorStop(1, `rgba(${cor},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(q[0] - r, q[1] - r, r * 2, r * 2);
  } });
}

function etapaAtual3() {
  const rota = ROTAS3D.find((r) => r.id === C3.percurso);
  return rota && C3.guia ? rota.etapas[C3.guia.etapa] : null;
}

function pacote3(lista, chave, p, cor, tam0 = 0.36) {
  // De longe, o pacote cresce um pouco para continuar visível.
  const tam = tam0 * Math.max(1, C3.cam.dist / 26);
  const bob = Math.sin(C3.t * 4 + chave.length) * 0.07;
  const q = [p[0], p[1] + bob, p[2]];
  const rastro = C3.rastros.get(chave) || [];
  const ult = rastro[0];
  if (!ult || Math.hypot(...V3.sub(ult, q)) > 0.14) { rastro.unshift(q); if (rastro.length > 16) rastro.pop(); }
  C3.rastros.set(chave, rastro);
  const c = rgb3(cor);
  for (const face of octaedro3(q, tam, C3.t * 2.2, c)) { const it = prepararFace3(face); if (it) lista.push(it); }
  brilho3(lista, q, tam * 2.6, c.join(","), 0.9);
  rastro.forEach((pt, i) => {
    if (i === 0) return;
    const s = projetar3(pt);
    if (!s) return;
    const r = Math.max(1, ((C3.cb.f * tam * 0.45) / s[2]) * (1 - i / 16));
    lista.push({ z: s[2], s: (ctx) => { ctx.fillStyle = `rgba(${c.join(",")},${0.55 * (1 - i / 16)})`; ctx.beginPath(); ctx.arc(s[0], s[1], r, 0, Math.PI * 2); ctx.fill(); } });
  });
}

// Pessoinha low-poly (Marina e outros moradores): pernas, braços, corpo, cabeça e cabelo.
// A frente da figura é o +z local; "passo" balança pernas e braços enquanto anda.
function figura3(x, z, ang, s, cores, passo = 0, y = 0) {
  const gira = rotaY3(x, z, ang);
  const map = (p) => gira([p[0] * s, p[1] * s + y, p[2] * s]);
  const op = { map }, balanco = Math.sin(passo) * 0.09, fs = [];
  for (const [lado, k] of [[-1, 1], [1, -1]]) {
    fs.push(...caixa3(lado * 0.13 - 0.06, 0, -0.06 + balanco * k, lado * 0.13 + 0.06, 0.46, 0.06 + balanco * k, cores.calca, op));
    fs.push(...caixa3(lado * 0.3 - 0.05, 0.56, -0.05 - balanco * k, lado * 0.3 + 0.05, 0.96, 0.05 - balanco * k, cores.roupa, op));
  }
  fs.push(...prisma3(0, 0, 0.42, 1.02, 0.27, 0.2, 6, cores.roupa, op));
  fs.push(...esfera3(0, 1.19, 0.03, 0.18, cores.pele, { seg: 6, aneis: 3, map }));
  fs.push(...esfera3(0, 1.27, -0.05, 0.21, cores.cabelo, { seg: 6, aneis: 3, achatar: 0.85, map }));
  return fs;
}

const CORES_MARINA3 = { roupa: "#e0a92e", calca: "#2e5e4e", pele: "#a8714f", cabelo: "#3b2418" };
// Por dentro dos lugares, a Marina fica menor (para caber entre as prateleiras); de longe, cresce um pouco.
const escalaMarina3 = () => (C3.dentro ? 0.68 : 0.85 * Math.max(1, C3.cam.dist / 28));

// A Marina caminha ao lado do pacote, um pouco atrás, sempre no chão.
function atualizarMarina3(dt) {
  const rota = rotaAtual3();
  const P = C3.guia;
  if (!rota || !P) { C3.marina = null; return; }
  // Dentro de um prédio, a Marina sobe até o andar da etapa.
  const e = rota.etapas[P.etapa], alvoY = e.piso || 0;
  const dAlvo = Math.max(0, P.d - 1.3);
  const q = pontoEm3(rota.caminho, dAlvo), q0 = pontoEm3(rota.caminho, Math.max(0, dAlvo - 0.5));
  let dx = q[0] - q0[0], dz = q[2] - q0[2];
  const L = Math.hypot(dx, dz);
  if (!C3.marina) C3.marina = { x: q[0], z: q[2], y: alvoY, ang: 0, passo: 0, perp: [1, 0], andando: false };
  const m = C3.marina;
  if (L > 1e-3) { dx /= L; dz /= L; m.perp = [-dz, dx]; }
  let ax = q[0] + m.perp[0] * 0.95, az = q[2] + m.perp[1] * 0.95;
  // Nas estações por dentro, ela espera num ponto livre, perto do que está sendo explicado.
  if (e.marina) [ax, az] = e.marina;
  const fx = ax - m.x, fz = az - m.z, dist = Math.hypot(fx, fz);
  if (dist > 9) { m.x = ax; m.z = az; m.y = alvoY; m.andando = false; return; }
  m.y += (alvoY - m.y) * Math.min(1, dt * 2.5);
  const passo = Math.max(VEL3 * C3.vel * 1.15, dist * 2.5) * dt;
  m.andando = dist > 0.08;
  if (m.andando) {
    const k = Math.min(1, passo / dist);
    m.x += fx * k; m.z += fz * k;
    m.ang = Math.atan2(-fx, fz);
    m.passo += dt * 11 * Math.max(0.6, C3.vel);
  } else if (e.marina) {
    // Parada na estação, ela olha para o pacote
    const p = pontoEm3(rota.caminho, P.d);
    m.ang = Math.atan2(-(p[0] - m.x), p[2] - m.z);
  }
}

// Caminhos dos dados desenhados na maquete, com a cor da fase de cada trecho.
function trechosRota3(r) {
  const tr = [];
  r.etapas.forEach((e, i) => { if (i) tr.push([r.caminho, r.caminho.paradasD[i - 1], r.caminho.paradasD[i], e.fase]); });
  if (r.secundario) tr.push([r.secundario, 0, r.secundario.total, "processamento"]);
  return tr;
}

function desenharFluxos3(lista) {
  const atual = ROTAS3D.find((r) => r.id === C3.percurso);
  const rotas = atual ? [atual] : rotasNormais3();
  const f = C3.cb.f;
  for (const r of rotas) {
    for (const [c, d0, d1, fase] of trechosRota3(r)) {
      const cor = COR_FASE3[fase];
      let ant = projetar3(pontoEm3(c, d0));
      for (let d = d0 + 0.7; ; d += 0.7) {
        const dd = Math.min(d, d1), q = projetar3(pontoEm3(c, dd));
        if (ant && q) {
          const a = ant, b = q, w = Math.max(2, (f * 0.13) / ((a[2] + b[2]) / 2));
          lista.push({ z: (a[2] + b[2]) / 2 - 0.05, s: (ctx) => {
            ctx.strokeStyle = `rgba(${cor},.5)`; ctx.lineWidth = w; ctx.lineCap = "round";
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.lineCap = "butt";
          } });
        }
        ant = q;
        if (dd >= d1) break;
      }
      // Setas que andam no sentido do fluxo
      const passo = 2.3, ini = d0 + ((C3.t * 1.7) % passo);
      for (let d = ini; d < d1 - 0.35; d += passo) {
        const a = projetar3(pontoEm3(c, d)), b = projetar3(pontoEm3(c, d + 0.35));
        if (!a || !b) continue;
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), tam = Math.max(5, (f * 0.3) / a[2]);
        lista.push({ z: a[2] - 0.1, s: (ctx) => {
          ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(ang);
          ctx.beginPath(); ctx.moveTo(tam, 0); ctx.lineTo(-tam * 0.7, tam * 0.65); ctx.lineTo(-tam * 0.35, 0); ctx.lineTo(-tam * 0.7, -tam * 0.65); ctx.closePath();
          ctx.fillStyle = `rgb(${cor})`; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        } });
      }
    }
  }
}

// Balão de fala da Marina, sobre a cabeça dela, com quebra de linha.
// ---------- Balão das etapas (a legenda sobre a maquete) ----------
const sobrepoe3 = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));

function retLegenda3() {
  const el = document.getElementById("c3d-legenda");
  return el && el.offsetWidth ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : null;
}

// Escolhe o canto (em cima ou embaixo, à esquerda ou à direita) onde o balão cobre menos nomes, menos a fala
// da Marina e menos o ponto da etapa. Só troca de canto quando a melhora é clara, para o balão não ficar pulando.
function posicionarLegenda3() {
  const el = document.getElementById("c3d-legenda");
  if (!el || !el.offsetWidth || !C3.obst) return;
  const agora = performance.now();
  if (agora - (C3.legAval || 0) < 250) return;
  C3.legAval = agora;
  const w = el.offsetWidth, h = el.offsetHeight, W = C3.W, H = C3.H, m = W < 600 ? 8 : 12;
  const ctrl = el.parentElement.querySelector(".c3d-controles");
  const cr = ctrl ? { x: ctrl.offsetLeft, y: ctrl.offsetTop, w: ctrl.offsetWidth, h: ctrl.offsetHeight } : null;
  const embaixo = (x) => { const r = { x, y: H - h - m, w, h }; if (cr && sobrepoe3(r, cr) > 0) r.y = cr.y - h - 8; return r; };
  const cantos = { tl: { x: m, y: m, w, h }, tr: { x: W - w - m, y: m, w, h }, bl: embaixo(m), br: embaixo(W - w - m) };
  // Leve preferência por ficar em cima, à esquerda (onde se começa a ler)
  const vies = { tl: 0, tr: 0.03, bl: 0.06, br: 0.08 }, area = w * h, nota = {};
  let melhor = null;
  for (const [k, r] of Object.entries(cantos)) {
    if (r.y < m || r.x < m - 0.5) continue;
    nota[k] = vies[k] * area + C3.obst.reduce((n, o) => n + sobrepoe3(r, o) * o.p, 0);
    if (!melhor || nota[k] < nota[melhor]) melhor = k;
  }
  if (!melhor) return;
  const atual = nota[C3.legPos] === undefined ? null : C3.legPos;
  if (!atual || (melhor !== atual && nota[melhor] < nota[atual] * 0.65 - area * 0.02 && agora - (C3.legTroca || 0) > 900)) {
    if (atual && melhor !== atual) C3.legTroca = agora;
    C3.legPos = melhor;
  }
  const r = cantos[C3.legPos];
  if (Math.abs(r.x - el.offsetLeft) > 0.5 || Math.abs(r.y - el.offsetTop) > 0.5) {
    el.style.left = r.x + "px";
    el.style.top = r.y + "px";
  }
}

function desenharBalao3(ctx) {
  const m = C3.marina, e = etapaAtual3();
  if (!m || !e || !e.fala || C3.guia.estado !== "parado") return;
  const s = escalaMarina3();
  const q = projetar3([m.x, m.y + 1.75 * s, m.z]);
  if (!q) return;
  const fonte = '600 12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.font = fonte;
  const maxW = Math.min(210, C3.W * 0.5), linhas = [];
  let linha = "";
  for (const palavra of e.fala.split(" ")) {
    const teste = linha ? linha + " " + palavra : palavra;
    if (ctx.measureText(teste).width > maxW && linha) { linhas.push(linha); linha = palavra; } else linha = teste;
  }
  if (linha) linhas.push(linha);
  const w = Math.max(...linhas.map((l) => ctx.measureText(l).width)) + 20, h = linhas.length * 16 + 12;
  // A fala fica centrada na cabeça da Marina ou puxada para um lado, onde cobrir menos nomes
  const cobre = (x0) => (C3.nomesTela || []).reduce((n, r) => n + sobrepoe3({ x: x0, y: Math.max(6, q[1] - h - 12), w, h }, r), 0);
  const xs = [q[0] - w / 2, q[0] - w + 22, q[0] - 22].map((v) => Math.max(6, Math.min(C3.W - w - 6, v)));
  const notas = xs.map((v, i) => cobre(v) + i * 40);
  const x = xs[notas.indexOf(Math.min(...notas))];
  let y = Math.max(6, q[1] - h - 12);
  C3.obst?.push({ x, y, w, h, p: 3 }, { x: q[0] - 18, y: q[1] - 6, w: 36, h: 70, p: 2 });
  const L = C3.legRet;
  if (L && sobrepoe3({ x, y, w, h }, L)) y = L.y < C3.H / 2 ? L.y + L.h + 6 : L.y - h - 6;
  if (C3.mapaRet && sobrepoe3({ x, y, w, h }, C3.mapaRet)) y = C3.mapaRet.y - h - 6;
  // Balão abaixo da cabeça (quando teve de descer): a ponta sai de cima
  const abaixo = y > q[1] - 4;
  ctx.fillStyle = "rgba(255,253,246,.97)";
  ctx.strokeStyle = "rgba(174,67,42,.9)";
  ctx.lineWidth = 1.5;
  pilula3(ctx, x, y, w, h, 10);
  ctx.fill(); ctx.stroke();
  const px = Math.max(x + 12, Math.min(x + w - 12, q[0]));
  if (abaixo) {
    ctx.beginPath(); ctx.moveTo(px - 6, y + 0.5); ctx.lineTo(q[0], Math.max(q[1] + 2, y - 10)); ctx.lineTo(px + 6, y + 0.5); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillRect(px - 5.5, y - 0.5, 11, 3);
  } else {
    ctx.beginPath(); ctx.moveTo(px - 6, y + h - 0.5); ctx.lineTo(q[0], Math.min(q[1] - 2, y + h + 10)); ctx.lineTo(px + 6, y + h - 0.5); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillRect(px - 5.5, y + h - 2.5, 11, 3);
  }
  ctx.fillStyle = "#163c32"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = fonte;
  linhas.forEach((l, i) => ctx.fillText(l, x + 10, y + 14 + i * 16));
}

// Posição de cada pacote na "Cidade viva" (dois por percurso, espalhados).
function posViva3(r, i, k, n = 2) {
  return (C3.t * VEL3 + (k * r.caminho.total) / n + i * 7) % r.caminho.total;
}

// A cancela abre quando o pacote autorizado para nela e fecha depois que ele passa.
function cancelaAberta3() {
  const ef = efeito3();
  if (ef === "intruso" || ef === "auditoria") return true;
  if (ef === "fechada") return false;
  const P = C3.guia, rota = rotaAtual3();
  if (rota && P) {
    const k = rota.etapas.findIndex((e) => e.cancela);
    if (k < 0) return false;
    return (P.etapa === k && P.estado === "parado" && P.espera < PAUSA3 - 1.2) || (P.etapa === k + 1 && P.d - rota.caminho.paradasD[k] < 2.5);
  }
  if (C3.percurso !== "viva") return false;
  return rotasNormais3().some((r, i) => {
    const k = r.etapas.findIndex((e) => e.cancela);
    return k >= 0 && [0, 1].some((j) => Math.abs(posViva3(r, i, j) - r.caminho.paradasD[k]) < 2.2);
  });
}

// O outro caminho da mesma família aparece pontilhado, para comparar (a parte em comum fica de fora).
function desenharAlternativa3(lista) {
  const rota = rotaAtual3();
  for (const o of irmas3(rota)) {
    if (o === rota) continue;
    const c = o.caminho;
    for (let d = c.paradasD[1] + 0.3; d < c.total; d += 0.6) {
      const q = projetar3(pontoEm3(c, d));
      if (!q) continue;
      const r = Math.max(1.6, (C3.cb.f * 0.07) / q[2]);
      lista.push({ z: q[2] - 0.05, s: (ctx) => { ctx.fillStyle = "rgba(22,60,50,.5)"; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, Math.PI * 2); ctx.fill(); } });
    }
  }
}

// Movimento do bairro da engenharia: trens, cápsulas no cano, fumaça e o que acontece lá dentro.
function engenharia3(lista, juntar) {
  const t = C3.t;
  // Trens de eventos: cada trilho (partição) tem o seu, em velocidades diferentes, sempre na ordem.
  const { xs, z0, z1 } = TRILHOS3D, cores = ["#ef8a3c", "#3d8fd6", "#2fae7d", "#d9a531"];
  xs.forEach((x, k) => {
    const s = (t * [1.5, 1.15, 1.8][k] + k * 4.3) % (z0 - z1 + 7.5);
    for (let w = 0; w < 4; w++) {
      const zc = z0 + 0.4 - s + w * 1.05;
      if (zc > z0 - 0.3 || zc < z1 + 0.3) continue;
      juntar(caixa3(x - 0.33, 0.12, zc - 0.45, x + 0.33, w ? 0.8 : 0.95, zc + 0.45, w ? cores[(w + k) % 4] : "#c84b3c", { topo: w ? undefined : "#e0715e" }));
    }
  });
  // Cápsulas de mudança correndo pelo cano de vidro, do banco até o lago
  const { mapa, L } = C3.cano;
  for (let i = 0; i < 5; i++) {
    const lx = -L / 2 + 0.25 + ((t * 0.2 + i / 5) % 1) * (L - 0.5);
    juntar(caixa3(lx - 0.13, 0.64, -0.1, lx + 0.13, 0.86, 0.1, "#2a9db0", { map: mapa, brilho: 0.2 }));
  }
  // Fumaça das chaminés da usina (mais volume de dados, mais trabalho)
  const nf = { pouco: 2, medio: 3, muito: 5 }[C3.volume];
  USINA3D.workers.forEach((x, i) => {
    for (let k = 0; k < nf; k++) {
      const f = (t * 0.35 + i * 0.27 + k / nf) % 1;
      const q = projetar3([x + f * 0.6, 5.5 + f * 2.2, USINA3D.z0 - 0.45 - f * 0.3]);
      if (!q) continue;
      const r = Math.max(2, (C3.cb.f * (0.22 + f * 0.5)) / q[2]);
      lista.push({ z: q[2], s: (ctx) => { ctx.fillStyle = `rgba(238,238,234,${0.7 * (1 - f)})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, Math.PI * 2); ctx.fill(); } });
    }
  });
  // Luz no alto da torre (no alarme, pisca rápido e forte)
  const ef = efeito3(), alarme = ef === "alarme" || ef === "auditoria";
  brilho3(lista, [TORRE3D[0], 9.45, TORRE3D[1]], alarme ? 1.5 : 0.55, "235,70,55", alarme ? 0.45 + 0.55 * Math.abs(Math.sin(t * 7)) : 0.3 + 0.7 * Math.abs(Math.sin(t * 2)));

  if (C3.dentro === "torre") {
    // DAG: cada nível de tarefas acende quando o anterior termina (verde = feito, amarelo = rodando).
    // No alarme, a limpeza (nível 1) fica vermelha e o resto espera.
    const [tx, tz] = TORRE3D, agora = alarme ? 1 : Math.floor((t * 0.9) % 6);
    DAG3D.nos.forEach(([nx, nz], i) => {
      const n = DAG3D.nivel[i];
      const cor = alarme && n === 1 ? (Math.sin(t * 7) > 0 ? "#e0533f" : "#7a2a20") : n < agora ? "#3fbf7f" : n === agora ? "#f2c037" : "#8a949c";
      juntar(caixa3(tx + nx - 0.08, 6.86, tz + nz - 0.08, tx + nx + 0.08, 7.0, tz + nz + 0.08, cor, { brilho: n <= agora ? 0.25 : 0 }));
      if (n === agora) brilho3(lista, [tx + nx, 7.05, tz + nz], 0.35, alarme ? "235,70,55" : "242,192,55", 0.6 + 0.4 * Math.sin(t * 8));
    });
  } else if (C3.dentro === "banco") {
    // Uma linha nova piscando na tabela e o papel do diário saindo da impressora rumo ao cano
    const [bx, bz] = BANCO3D;
    if (Math.sin(t * 4) > -0.2) juntar(caixa3(bx - 0.85, 1.14, bz - 0.9, bx + 0.85, 1.27, bz - 0.3, "#ffe39a", { brilho: 0.2 }));
    for (let i = 0; i < 3; i++) {
      const f = (t * 0.45 + i / 3) % 1, x = bx - 0.6 - f * 0.3, z = bz + 1.4 + f * 0.75;
      juntar(caixa3(x - 0.12, 0.72, z - 0.09, x + 0.12, 0.75, z + 0.09, "#fbf6ea"));
    }
  } else if (C3.dentro === "usina") {
    // Na etapa da falha, a última máquina pisca vermelho e depois refaz a parte dela (volta ao verde)
    const et = rotaAtual3()?.id === "dentro-spark" ? C3.guia?.etapa : -1, quebrada = et === 6 && (t * 0.5) % 3 < 1.4;
    USINA3D.workers.forEach((x, i) => {
      if (quebrada && i === 3) brilho3(lista, [x, 1.25, -18.1], 0.38, "224,83,63", Math.sin(t * 9) > 0 ? 1 : 0.35);
      else brilho3(lista, [x, 1.25, -18.1], 0.3, "120,220,150", 0.5 + 0.5 * Math.abs(Math.sin(t * 6 + i)));
    });
    // Shuffle: as fichas de cada cor vão para a máquina que junta aquela cor
    for (let k = 0; k < 6; k++) {
      const de = k % 4, para = (k + 1 + (k >> 2)) % 4, f = (t * 0.35 + k / 6) % 1;
      const x = USINA3D.workers[de] + (USINA3D.workers[para] - USINA3D.workers[de]) * f;
      juntar(caixa3(x - 0.08, 0.42, -17.55, x + 0.08, 0.57, -17.39, CORES_PART3[para], { brilho: 0.1 }));
    }
    // Máquinas extras: ligam com muito volume (ou na etapa da escala)
    if (C3.volume === "muito" || et === 5) [-17.06, -16.6].forEach((z, i) => {
      juntar(caixa3(13.7, 0.8, z - 0.08, 13.86, 0.86, z + 0.08, "#3fbf7f", { brilho: 0.3 }));
      brilho3(lista, [13.8, 0.95, z], 0.22, "120,220,150", 0.5 + 0.5 * Math.abs(Math.sin(t * 5 + i)));
    });
  } else if (C3.dentro === "mercado") {
    // Conferência: a luz verde (passa) e a vermelha (volta) se revezam; a catraca pisca verde
    const passa = (t * 0.6) % 2 > 0.6;
    brilho3(lista, passa ? [-2.6, 1.82, -8.54] : [-2.6, 1.82, -8.06], 0.3, passa ? "63,191,127" : "224,83,63", 0.9);
    brilho3(lista, [2.56, 1, -8.66], 0.22, "63,191,127", 0.5 + 0.5 * Math.abs(Math.sin(t * 3)));
  } else if (C3.dentro === "predio" && (etapaAtual3()?.piso || 0) > 4) {
    brilho3(lista, [16.6, 5.7, -11.55], 0.22, "63,191,127", 0.5 + 0.5 * Math.abs(Math.sin(t * 3)));
  } else if (C3.dentro === "oficina") {
    // Portão dos testes: vermelho volta para a bancada, verde segue
    const verde = (t * 0.5) % 3 > 0.7;
    juntar(caixa3(0.52, 2.1, -17.42, 0.68, 2.26, -17.18, verde ? "#3fbf7f" : "#e0533f", { brilho: 0.3 }));
    brilho3(lista, [0.6, 2.2, -17.3], 0.6, verde ? "63,191,127" : "224,83,63", 0.9);
    // O commit mais novo pisca no quadro do histórico
    brilho3(lista, [-0.6, 1, -19.36], 0.14, "61,143,214", 0.4 + 0.6 * Math.abs(Math.sin(t * 3)));
  }
}

// Um lugar visto por dentro vira um item só na pintura: andar por andar, de baixo para cima,
// primeiro o que é sólido por fora, depois as paredes do fundo, o piso e o que está lá dentro.
// Quando a etapa diz o andar (piso), os andares de cima somem, como numa maquete sem telhado.
function interior3(lista, g, piso) {
  const camadas = [];
  // O piso fica na ordem em que foi montado (a laje primeiro, as faixas por cima); o resto, por distância.
  const prep = (fs, porDentro, ordenar = true) => {
    const its = [];
    for (const f of fs) {
      const it = prepararFace3(f, false, porDentro);
      if (!it) continue;
      const o = f.iobj === undefined ? null : g.objs[f.iobj];
      if (o && o.a < 0.99) it.a = (it.a || 1) * o.a;
      its.push(it);
    }
    return ordenar ? its.sort((a, b) => b.z - a.z) : its;
  };
  for (const nv of g.niveis) {
    if (!nv || (piso !== undefined && nv.y0 > piso + 0.01)) continue;
    camadas.push(prep(nv.solido, false), prep(nv.casca, true), prep(nv.dentro.filter((f) => f.piso), false, false), prep(nv.dentro.filter((f) => !f.piso), false));
  }
  // À noite, lá dentro as luzes estão acesas: escurece bem menos que lá fora
  lista.push({ interior: true, z: paraCamera3(g.centro)[2] + g.raio, s: (ctx) => {
    C3.noiteAgora = C3.noite * 0.3;
    for (const c of camadas) for (const it of c) pintar3(ctx, it);
    C3.noiteAgora = undefined;
  } });
}

// "E se der errado?": o que muda na maquete em cada etapa das simulações de falha.
const CORES_INTRUSO3 = { roupa: "#4a4f57", calca: "#2b2e33", pele: "#c9a27e", cabelo: "#1d1f22" };
// Reprocessamento: os arquivos originais saem do lago e passam de novo pela esteira até o supermercado.
const REPROC3 = trajeto3(-13.6, 0.5, -3).ate(-10.3, 1.5, -2.8).ate(-3.1, 1.5, -7.4).ate(-1.4, 1.3, -5.6).ate(0, 1.2, -5.3).ate(0, 1.3, -7.6).fim();
// O intruso vem de fora, passa pela cancela aberta e chega ao cruzamento, onde estão os dados.
const INTRUSO3 = { de: [13.2, 6.82], ate: [6.9, 5.66], fora: [10.9, 6.4] };

function iconeSemSinal3(lista, p) {
  const q = projetar3(p);
  if (!q) return;
  const r = Math.max(9, (C3.cb.f * 0.5) / q[2]);
  lista.push({ z: q[2] - 1, s: (ctx) => {
    ctx.save();
    ctx.translate(q[0], q[1]);
    ctx.fillStyle = "#c8463a"; ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(1.5, r * 0.12);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Ondas do sinal de internet, cortadas por uma barra
    ctx.lineCap = "round";
    for (const k of [0.25, 0.48, 0.7]) { ctx.beginPath(); ctx.arc(0, r * 0.42, r * k, -Math.PI * 0.78, -Math.PI * 0.22); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 0.55); ctx.lineTo(r * 0.55, r * 0.55); ctx.stroke();
    ctx.restore();
  } });
}

function efeitos3(lista, juntar) {
  const ef = efeito3(), t = C3.t, piscar = 0.5 + 0.5 * Math.sin(t * 7);
  // A luz da câmera da cancela: acesa sempre; na auditoria, pisca forte
  brilho3(lista, [9.18, 2.15, 4.6], ef === "auditoria" ? 0.7 : 0.2, "235,70,55", ef === "auditoria" ? piscar : 0.6);
  if (!ef) return;
  const rota = rotaAtual3(), P = C3.guia;
  if (ef === "sem-sinal" || ef === "dobro") {
    // A cópia reenviada anda grudada no pacote original
    const p = pontoEm3(rota.caminho, P.d);
    pacote3(lista, "copia", [p[0] + 0.75, p[1] + 0.3, p[2] - 0.45], rota.cor, 0.3);
  }
  if (ef === "sem-sinal" && Math.sin(t * 4) > -0.4) iconeSemSinal3(lista, [-23, 2.2, 5.6]);
  if (ef === "regra") brilho3(lista, [0, 3.4, -8], 3.4, "224,83,63", 0.3 + 0.35 * piscar);
  if (ef === "corrigido") brilho3(lista, [0, 3.4, -8], 3.4, "63,191,127", 0.6);
  if (ef === "reprocessar") {
    for (let i = 0; i < 6; i++) pacote3(lista, "re" + i, pontoEm3(REPROC3, ((t * 0.3 + i / 6) % 1) * REPROC3.total), "#d9a531", 0.24);
  }
  if (ef === "intruso" || ef === "auditoria" || ef === "fechada") {
    const { de, ate, fora } = INTRUSO3, ang = Math.atan2(-(ate[0] - de[0]), ate[1] - de[1]);
    const s = 0.85 * Math.max(1, C3.cam.dist / 28);
    let x, z, a = ang, passo = 0;
    if (ef === "intruso") { const k = (t * 0.16) % 1; x = de[0] + (ate[0] - de[0]) * k; z = de[1] + (ate[1] - de[1]) * k; passo = t * 9; }
    else if (ef === "auditoria") { [x, z] = ate; brilho3(lista, [x, 1, z], 1.3, "235,70,55", 0.35 + 0.4 * piscar); }
    else { [x, z] = fora; a = ang + Math.PI; }
    juntar(figura3(x, z, a, s, CORES_INTRUSO3, passo));
    if (ef === "fechada") brilho3(lista, [8.8, 1, 6], 1.4, "63,191,127", 0.55);
  }
}

// ---------- Hora do dia e movimento da cidade ----------
// No ciclo, a noite chega e vai embora sozinha (um dia inteiro dura CICLO3 segundos do relógio da cidade).
function noiteCiclo3() {
  const u = (C3.t / CICLO3) % 1, bruto = 0.5 - 0.5 * Math.cos(u * Math.PI * 2);
  const k = Math.min(1, Math.max(0, (bruto - 0.3) / 0.4));
  return k * k * (3 - 2 * k);
}

function pontoRua3(r, d) {
  let i = 0;
  while (i < r.seg.length - 1 && d > r.seg[i]) { d -= r.seg[i]; i++; }
  const a = r.pts[i], b = r.pts[i + 1], k = Math.min(1, d / r.seg[i]);
  return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, dx: (b[0] - a[0]) / r.seg[i], dz: (b[1] - a[1]) / r.seg[i] };
}

const CORES_CARROS3D = ["#3d8fd6", "#e0b548", "#d2553c", "#2fae7d", "#8b5fbf", "#f4ecdc", "#46a07e"];
const CORES_LU3 = { roupa: "#d2553c", calca: "#5b4636", pele: "#8d5a3b", cabelo: "#d9d4cc" };
const CORES_MORADORES3 = [
  { roupa: "#3d8fd6", calca: "#2f3a44", pele: "#c9a27e", cabelo: "#3b2418" },
  { roupa: "#2fae7d", calca: "#4a4f57", pele: "#a8714f", cabelo: "#1d1f22" },
  { roupa: "#8b5fbf", calca: "#2e5e4e", pele: "#e0b48f", cabelo: "#b8861c" },
  { roupa: "#e0b548", calca: "#3d4148", pele: "#8d5a3b", cabelo: "#2b2e33" }
];

// Carros: a quantidade acompanha o volume de dados. De dia, carrinhos pequenos (eventos chegando um a um);
// à noite, poucos caminhões grandes, de faróis acesos (a carga em lote).
function carros3(lista, juntar) {
  const N = VOLUMES3D[C3.volume], noite = C3.noite > 0.5, n = noite ? Math.max(1, Math.round(N / 3)) : N, t = C3.t;
  for (let i = 0; i < n; i++) {
    const r = RUAS_CARROS3D[(i * 3) % RUAS_CARROS3D.length], vel = noite ? 1.1 : 1.6 + (i % 3) * 0.35;
    const u = (t * vel + i * 5.3) % (2 * r.total), volta = u > r.total, p = pontoRua3(r, volta ? 2 * r.total - u : u);
    const dx = volta ? -p.dx : p.dx, dz = volta ? -p.dz : p.dz;
    // Cada sentido anda de um lado da rua
    const map = rotaY3(p.x - dz * 0.36, p.z + dx * 0.36, Math.atan2(dz, dx));
    if (noite) {
      juntar(caixa3(0.3, 0.08, -0.24, 0.66, 0.62, 0.24, "#c84b3c", { map, topo: "#e0715e" }));
      juntar(caixa3(-0.66, 0.08, -0.26, 0.26, 0.74, 0.26, "#f1e6cc", { map }));
      brilho3(lista, map([0.74, 0.3, 0]), 0.5, "255,236,170", 0.8 * C3.noite);
    } else {
      juntar(caixa3(-0.42, 0.08, -0.22, 0.42, 0.34, 0.22, CORES_CARROS3D[i % CORES_CARROS3D.length], { map }));
      juntar(caixa3(-0.2, 0.34, -0.19, 0.2, 0.56, 0.19, "#dfe8ee", { map }));
    }
  }
}

// Gente na cidade: de dia, a Dona Lu na barraca com dois clientes e gente passeando nas lojas;
// à noite, a barraca fecha e sobra uma pessoa voltando para casa.
function moradores3(juntar) {
  const t = C3.t, dia = C3.noite < 0.5, s = 0.78;
  if (dia) {
    juntar(figura3(-22.55, 7.3, -Math.PI / 4, s, CORES_LU3));
    juntar(figura3(-21.2, 8.75, Math.PI, s, CORES_MORADORES3[0]));
    juntar(figura3(-20.45, 8.95, 2.85, s, CORES_MORADORES3[1]));
  }
  for (let i = 0; i < (dia ? 4 : 1); i++) {
    const L = 10.4, u = (t * (0.55 + i * 0.12) + i * 4.1) % (2 * L), volta = u > L;
    juntar(figura3(-11.2 + (volta ? 2 * L - u : u), 10.35 + (i % 2) * 0.3, volta ? Math.PI / 2 : -Math.PI / 2, s, CORES_MORADORES3[(i + 2) % 4], t * 9 + i));
  }
}

// O furgão do supermercado leva às lojas (os Data Marts) o recorte de cada uma: sempre sai do centro.
const ROTA_FURGAO3 = (() => {
  const pts = [[0, -4.5], [-1, 3], [-2, 9.5], [-10, 9.5]];
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  return { pts, seg, total: seg.reduce((a, b) => a + b, 0) };
})();
function furgao3(juntar) {
  if (C3.noite > 0.5) return;
  const r = ROTA_FURGAO3, u = (C3.t * 1.25) % (2 * r.total), volta = u > r.total, p = pontoRua3(r, volta ? 2 * r.total - u : u);
  const dx = volta ? -p.dx : p.dx, dz = volta ? -p.dz : p.dz;
  const map = rotaY3(p.x - dz * 0.36, p.z + dx * 0.36, Math.atan2(dz, dx));
  juntar(caixa3(0.28, 0.08, -0.25, 0.64, 0.58, 0.25, "#f2ead8", { map, topo: "#fbf6ea" }));
  juntar(caixa3(-0.72, 0.08, -0.28, 0.26, 0.8, 0.28, "#c2643f", { map, topo: "#d9825f" }));
}

function movimento3(lista, juntar) {
  carros3(lista, juntar);
  furgao3(juntar);
  moradores3(juntar);
  if (C3.noite > 0.05) for (const [x, z] of C3.cena.postes) brilho3(lista, [x, 1.86, z], 0.9, "255,214,130", 0.75 * C3.noite);
}

function dinamicos3(lista) {
  const t = C3.t, cena = C3.cena;
  const vd = C3.vistaDentro;
  // Por dentro, o que se mexe fora do lugar aberto e não está na frente dele é pintado antes dele
  const foraAtras = (f, it) => { if (!vd || it.z < vd.zPerto) return false; const [x0, , z0, x1, , z1] = vd.caixa, p = f.p[0]; return p[0] < x0 - 0.05 || p[0] > x1 + 0.05 || p[2] < z0 - 0.05 || p[2] > z1 + 0.05; };
  const juntar = (fs, a = 1) => { for (const f of fs) { const it = prepararFace3(f); if (it) { if (a < 1) it.a = a; if (foraAtras(f, it)) it.fundo = true; lista.push(it); } } };
  const nuvemEm = (faces, x, y, z, perto) => {
    const a = Math.max(0, Math.min(1, (Math.hypot(x - C3.cb.E[0], y - C3.cb.E[1], z - C3.cb.E[2]) - perto) / perto));
    if (a > 0.02) juntar(mover3(faces, x, y, z), a);
  };

  // Nuvem de chuva sobre o lago e nuvens altas girando em volta da ilha
  nuvemEm(cena.nuvemChuva, -15, 9.6 + Math.sin(t * 0.8) * 0.15, -3, 9);
  [[0, 37, 19], [2.4, 41, 17], [4.3, 35, 21]].forEach(([fase, r, y]) => {
    const ang = t * 0.025 + fase;
    nuvemEm(cena.nuvemAlta, Math.cos(ang) * r, y, Math.sin(ang) * r, 15);
  });

  // Gotas de chuva (algumas são "gotas de dado", que brilham)
  for (const g of C3.chuva) {
    const a = projetar3([g.x, g.y, g.z]), b = projetar3([g.x, g.y + 0.55, g.z]);
    if (!a || !b) continue;
    if (g.dado) {
      lista.push({ z: a[2], s: (ctx) => { ctx.fillStyle = "rgba(80,200,255,.95)"; const r = Math.max(1.5, (C3.cb.f * 0.09) / a[2]); ctx.fillRect(a[0] - r, a[1] - r, r * 2, r * 2); } });
    } else {
      lista.push({ z: a[2], s: (ctx) => { ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } });
    }
  }

  // Arquivos boiando no lago
  [[-16.6, -3.1, 0], [-14.1, -4.3, 1.7], [-17.2, -0.4, 3.1]].forEach(([x, z, f]) => {
    const y = 0.1 + Math.sin(t * 1.5 + f) * 0.06;
    juntar(caixa3(-0.3, 0, -0.22, 0.3, 0.32, 0.22, "#f4e2b8", { topo: "#e5c97f", map: (p) => rotaY3(x, z, f + t * 0.15)([p[0], p[1] + y, p[2]]) }));
  });

  // Fichas na esteira: as vermelhas (cópias e estorno) são desviadas para a caixa de descarte.
  // A esteira tem relógio próprio: quando trava, as fichas param onde estão.
  const { mapa, L } = C3.esteira;
  const ef = efeito3(), travada = ef === "esteira-parada" || ef === "alarme";
  let alarme = travada && Math.sin(t * 7) > 0;
  for (let i = 0; i < 7; i++) {
    const s = (C3.tEst * 0.11 + i / 7) % 1, rejeita = i % 3 === 1;
    let lz = 0, dy = 0;
    if (rejeita && s > 0.52) {
      const k = Math.min(1, (s - 0.52) / 0.07);
      lz = k * 1.65;
      dy = k >= 1 ? -Math.min(0.5, (s - 0.59) * 8) : 0;
      if (s > 0.66) continue;
    }
    if (rejeita && s > 0.46 && s < 0.56 && !travada) alarme = true;
    const lx = -L / 2 + 0.3 + s * (L - 0.6);
    juntar(caixa3(lx - 0.22, 0.7 + dy, lz - 0.2, lx + 0.22, 1.1 + dy, lz + 0.2, rejeita ? "#d0533f" : "#f2e6c9", { map: mapa, topo: rejeita ? "#e0715e" : "#fbf3df" }));
  }
  brilho3(lista, mapa([0, 2.35, 0]), travada ? 0.9 : 0.55, alarme ? "235,80,60" : travada ? "120,40,30" : "80,200,140", 0.9);

  // Cancela: sobe quando o produto de dados autorizado passa
  const { d, perp, a } = CANCELA3D, ang = C3.braco;
  const braco = (p) => {
    const x = p[0] * Math.cos(ang) - p[1] * Math.sin(ang), y = p[0] * Math.sin(ang) + p[1] * Math.cos(ang);
    return [a[0] + perp[0] * x + d[0] * p[2], 0.95 + y, a[1] + perp[2] * x + d[2] * p[2]];
  };
  for (let k = 0; k < 4; k++) juntar(caixa3(k * 0.5, -0.06, -0.06, (k + 1) * 0.5, 0.06, 0.06, k % 2 ? "#f6f1e7" : "#d2553c", { map: braco }));

  // Bandeiras dos bairros
  CASAS3D.forEach((bairro, i) => {
    const [mx, mz] = bairro.mastro, w = 0.35 * Math.sin(t * 2.2 + i * 2);
    const ponta = [mx + Math.cos(w) * 0.95, 2.28 + Math.sin(t * 3 + i) * 0.06, mz + Math.sin(w) * 0.95];
    juntar([F3([[mx, 2.55, mz], [mx, 2.02, mz], ponta], bairro.cor, { cull: false, brilho: 0.1 })]);
  });

  // Luz da antena
  brilho3(lista, [24, 8.25, -2], 0.7, "235,70,55", 0.35 + 0.65 * Math.abs(Math.sin(t * 2.5)));

  // Bairro da engenharia
  engenharia3(lista, juntar);

  // Pacotes de dados
  const rota = rotaAtual3();
  if (rota && C3.guia) {
    const P = C3.guia, parado = P.estado === "parado";
    // Por dentro, o pacote fica menor, do tamanho das caixas nas prateleiras
    const tamPacote = C3.dentro && rota.interno ? 0.2 : rota.secundario && P.etapa === rota.juntaEm && parado ? 0.46 : 0.36;
    pacote3(lista, rota.id, pontoEm3(rota.caminho, P.d), rota.cor, tamPacote);
    if (rota.secundario) {
      const k = rota.juntaEm, limite = rota.caminho.paradasD[k];
      const juntou = P.d >= limite - 0.01 && (P.etapa > k || parado);
      if (!juntou) pacote3(lista, "pedidos", pontoEm3(rota.secundario, Math.min(1, P.d / limite) * rota.secundario.total), "#ef8a3c", 0.3);
      if (P.etapa === k && parado) brilho3(lista, pontoEm3(rota.caminho, limite), 1.6 + Math.sin(t * 5) * 0.25, "120,220,150", 0.6);
    }
    // Na usina, o trabalho aparece dividido entre as máquinas
    const spark = rota.id === "dentro-spark", quebra = spark && P.etapa === 6 && (t * 0.5) % 3 < 1.4;
    if (C3.dentro === "usina" && parado && (!spark || P.etapa === 3 || P.etapa === 6))
      USINA3D.workers.forEach((x, i) => { if (!(quebra && i === 3)) pacote3(lista, "w" + i, [x, 1.65, -18.1], spark ? CORES_PART3[i] : rota.cor, 0.2); });
    desenharAlternativa3(lista);
  } else if (C3.percurso === "viva") {
    // De dia, mais cliques (streaming); à noite, mais lotes
    const noite = C3.noite > 0.5;
    rotasNormais3().forEach((r, i) => {
      const n = r.id === "clique" ? (noite ? 1 : 3) : r.familia === "lote" ? (noite ? 3 : 1) : 2;
      for (let k = 0; k < n; k++) pacote3(lista, r.id + k, pontoEm3(r.caminho, posViva3(r, i, k, n)), r.cor);
    });
  }
  movimento3(lista, juntar);
  efeitos3(lista, juntar);

  // A Marina acompanha o percurso escolhido
  if (C3.marina) {
    const m = C3.marina, s = escalaMarina3();
    juntar(figura3(m.x, m.z, m.ang, s, CORES_MARINA3, m.andando ? m.passo : 0, m.y));
  }
  if (C3.fluxos && !rotaAtual3()?.interno) desenharFluxos3(lista);
}

// Água do lago: a superfície ondula e muda de cor com a luz.
function desenharAgua3(ctx) {
  const t = C3.t, N = 18, centro = [-15, 0.06, -2];
  const borda = (k) => Array.from({ length: N }, (_, i) => {
    const th = (i / N) * Math.PI * 2, r = raioLago3(th) * k;
    const x = -15 + Math.cos(th) * r, z = -2 + Math.sin(th) * r;
    const y = k >= 1 ? 0.05 : 0.07 + Math.sin(t * 1.7 + x * 1.1 + z * 0.8) * 0.06 + Math.sin(t * 2.3 - x * 0.7 + z * 1.3) * 0.04;
    return [x, y, z];
  });
  const meio = borda(0.55), fora = borda(1);
  const fundo = rgb3("#3f93bf"), claro = rgb3("#9fdcec");
  const pintarAgua = (pts) => {
    let n = newell3(pts);
    if (n[1] < 0) { pts = [...pts].reverse(); n = n.map((v) => -v); }
    const k = Math.max(0, Math.min(1, (V3.dot(n, LUZ3) - 0.74) / 0.09));
    const c = fundo.map((v, i) => v + (claro[i] - v) * k);
    const it = prepararFace3({ p: pts, n, c, cs: `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`, cull: false });
    if (it) pintar3(ctx, it);
  };
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    pintarAgua([centro, meio[i], meio[j]]);
    pintarAgua([meio[i], fora[i], fora[j]]);
    pintarAgua([meio[i], fora[j], meio[j]]);
  }
  for (const r of C3.respingos) {
    const raio = 0.15 + r.t * 0.9;
    const pts = Array.from({ length: 10 }, (_, i) => projetar3([r.x + Math.cos((i / 10) * Math.PI * 2) * raio, 0.12, r.z + Math.sin((i / 10) * Math.PI * 2) * raio]));
    if (pts.some((p) => !p)) continue;
    ctx.strokeStyle = `rgba(255,255,255,${0.75 * (1 - r.t / 0.7)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.stroke();
  }
}

function desenharAnel3(ctx) {
  const e = etapaAtual3();
  if (!e) return;
  const [x, z, r0] = e.anel, r = r0 + Math.sin(C3.t * 3) * 0.12;
  const pts = Array.from({ length: 28 }, (_, i) => projetar3([x + Math.cos((i / 28) * Math.PI * 2) * r, 0.08, z + Math.sin((i / 28) * Math.PI * 2) * r]));
  if (pts.some((p) => !p)) return;
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath();
  ctx.fillStyle = "rgba(174,67,42,.14)";
  ctx.fill();
  ctx.strokeStyle = "rgba(174,67,42,.85)";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([7, 5]);
  ctx.lineDashOffset = -C3.t * 18;
  ctx.stroke();
  ctx.setLineDash([]);
}

// ---------- Rótulos ----------
function pilula3(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function desenharRotulos3(ctx) {
  C3.rotulos = [];
  // O que o balão das etapas deve evitar cobrir (nomes, a fala da Marina, o ponto da etapa), com o peso de cada um
  C3.obst = [];
  // Onde cada nome foi desenhado (a fala da Marina tenta não cobrir nenhum)
  C3.nomesTela = [];
  const L = C3.legRet = retLegenda3(), RM = C3.mapaRet = retMapa3();
  if (RM) C3.obst.push({ x: RM.x, y: RM.y, w: RM.w, h: RM.h, p: 6 });
  const e = etapaAtual3();
  if (e?.foco && C3.percurso !== "desafio") { const q = projetar3(e.foco); if (q) C3.obst.push({ x: q[0] - 45, y: q[1] - 45, w: 90, h: 90, p: 4 }); }
  const grupo = e?.lugar;
  // Com a câmera bem perto (estações por dentro), só aparecem os rótulos junto da estação da etapa.
  const perto = !!e && e.dist < 10;
  // Na visão de uma nuvem, a segunda linha mostra o serviço equivalente no lugar do conceito.
  const nv = VISOES3D.indexOf(C3.visao) - 1;
  // No desafio, só os nomes dos lugares (são as respostas); depois de responder, o certo fica verde e o errado, vermelho.
  const D = C3.percurso === "desafio" ? C3.desafio : null;
  const certo = D && !D.fim && D.resposta ? textos3D.desafio[D.ordem[D.i]].lugar : null;
  const corDesafio = (id) => (certo ? (id === certo ? "#2f8f5b" : id === D.resposta ? "#b8392b" : undefined) : undefined);
  const itens = [
    ...LUGARES3D.map((l) => ({ ...l, grande: true, destaque: l.id === grupo, cor: corDesafio(l.id),
      ...(nv >= 0 && l.nuvens ? { sub: l.nuvens[nv], subCor: COR_NUVEM3[C3.visao] } : {}) })),
    ...(D ? [] : DETALHES3D.filter((d) => (d.dentro ? C3.dentro === d.dentro && (d.andar === undefined || d.andar === (e.piso || 0))
      && (perto ? Math.hypot(d.p[0] - e.foco[0], d.p[2] - e.foco[2]) < 1.1 : !d.estacao)
      : (d.grupo === grupo || C3.cam.dist < 23) && !(C3.dentro === d.grupo && e.piso !== undefined && d.p[1] > e.piso + 2.2)))
      .map((d) => ({ ...d, grande: false })))
  ];
  // O painel da barraca: 12 antes de resolver, 9 depois; nas falhas, mostra o que a falha causa.
  const ef = efeito3();
  const painel = ef === "sem-sinal" || ef === "dobro" ? 0 : ef === "atrasado" ? 2 : ef === "idempotente" ? 1 : C3.resolvido ? 1 : 0;
  const feira = itens.find((l) => l.id === "feira");
  feira.sub = textos3D.painelFeira[painel];
  feira.subCor = ["#ffc2b3", "#9ff0c8", "#ffe39a"][painel];
  const projetados = itens.map((l) => ({ l, q: projetar3(l.p) })).filter((x) => x.q).sort((a, b) => b.q[2] - a.q[2]);
  const fonte = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  for (const { l, q } of projetados) {
    ctx.font = `700 ${l.grande ? 12.5 : 11}px ${fonte}`;
    const w1 = ctx.measureText(l.nome).width;
    ctx.font = `600 11px ${fonte}`;
    const w2 = l.sub ? ctx.measureText(l.sub).width : 0;
    const w = Math.max(w1, w2) + 18, h = l.sub ? 36 : 22;
    const x = q[0] - w / 2;
    let y = q[1] - h - (l.grande ? 12 : 6);
    C3.obst.push({ x, y, w, h, p: l.destaque ? 2 : 1 });
    // Se o balão das etapas cobre o nome, o nome desce (ou sobe) para fora dele, ainda ligado ao seu ponto
    if (L && sobrepoe3({ x, y, w, h }, L)) y = L.y < C3.H / 2 ? L.y + L.h + 4 : L.y - h - 4;
    if (RM && sobrepoe3({ x, y, w, h }, RM)) y = RM.y - h - 4;
    ctx.strokeStyle = "rgba(22,60,50,.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(q[0], q[1]);
    ctx.lineTo(q[0], y + h <= q[1] ? y + h : y);
    ctx.stroke();
    ctx.fillStyle = "rgba(22,60,50,.9)";
    ctx.beginPath();
    ctx.arc(q[0], q[1], 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = l.cor || (l.destaque ? "#ae432a" : l.grande ? "rgba(22,60,50,.9)" : "rgba(255,253,246,.94)");
    pilula3(ctx, x, y, w, h, 8);
    ctx.fill();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${l.grande ? 12.5 : 11}px ${fonte}`;
    ctx.fillStyle = l.grande || l.cor ? "#fff" : "#163c32";
    ctx.fillText(l.nome, q[0], y + (l.sub ? 12 : h / 2 + 0.5));
    if (l.sub) {
      ctx.font = `600 11px ${fonte}`;
      ctx.fillStyle = l.subCor || (l.destaque ? "#ffe2c9" : "#ffe39a");
      ctx.fillText(l.sub, q[0], y + 26);
    }
    C3.nomesTela.push({ x, y, w, h });
    if (l.termo) C3.rotulos.push({ x, y, w, h, termo: l.termo, lugar: l.grande ? l.id : null });
  }
}

// ---------- Lógica a cada quadro ----------
function novaGota3(g = {}) {
  const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 3;
  return Object.assign(g, { x: -15 + Math.cos(a) * r, z: -2.6 + Math.sin(a) * r, y: 8.2 + Math.random() * 1.2, v: 7 + Math.random() * 3, dado: Math.random() < 0.24 });
}

function irParaEtapa3(i) {
  const rota = ROTAS3D.find((r) => r.id === C3.percurso);
  if (!rota) return;
  C3.guia = { etapa: i, d: rota.caminho.paradasD[i], estado: "parado", espera: i === 0 ? PAUSA3 + 1 : PAUSA3 };
  C3.rastros.clear();
  if (rota.familia === "lote" && i === rota.etapas.length - 1) C3.resolvido = true;
  atualizarPainel3D();
  C3.sujo = true;
}

function logica3(dtReal) {
  // A velocidade escolhida acelera ou desacelera a cidade; a câmera continua no ritmo normal.
  const dt = dtReal * C3.vel;
  // Hora do dia: a noite chega e vai embora aos poucos
  const alvoNoite = C3.hora === "noite" ? 1 : C3.hora === "ciclo" ? noiteCiclo3() : 0, nAntes = C3.noite;
  C3.noite = REDUZIR3 ? alvoNoite : C3.noite + (alvoNoite - C3.noite) * Math.min(1, dtReal * 1.6);
  if (Math.abs(C3.noite - alvoNoite) < 0.003) C3.noite = alvoNoite;
  if (C3.noite !== nAntes) C3.sujo = true;
  if (C3.tocando) {
    C3.t += dt;
    // A esteira só anda quando não está travada; no reprocessamento, corre mais rápido.
    const ef = efeito3();
    if (ef !== "esteira-parada" && ef !== "alarme") C3.tEst += dt * (ef === "reprocessar" ? 2.5 : 1);
    for (const g of C3.chuva) {
      g.y -= g.v * dt;
      if (g.y < 0.1) {
        if (C3.respingos.length < 40) C3.respingos.push({ x: g.x, z: g.z, t: 0 });
        novaGota3(g);
      }
    }
    C3.respingos = C3.respingos.filter((r) => (r.t += dt) < 0.7);
    const rota = ROTAS3D.find((r) => r.id === C3.percurso);
    const P = C3.guia;
    if (rota && P) {
      if (P.estado === "parado") {
        P.espera -= dt;
        if (P.espera <= 0) {
          if (P.etapa >= rota.etapas.length - 1) irParaEtapa3(0);
          else { P.etapa++; P.estado = "andando"; atualizarPainel3D(); }
        }
      } else {
        const alvo = rota.caminho.paradasD[P.etapa];
        P.d = Math.min(alvo, P.d + VEL3 * dt);
        if (P.d >= alvo - 1e-6) {
          P.estado = "parado";
          P.espera = PAUSA3;
          if (rota.familia === "lote" && P.etapa === rota.etapas.length - 1) { C3.resolvido = true; }
        }
      }
    }
  }
  atualizarMarina3(C3.tocando ? dt : 0);
  // Cancela e lugar visto por dentro
  const P = C3.guia;
  const abrir = cancelaAberta3();
  C3.dentro = etapaAtual3()?.dentro || null;
  C3.braco += ((abrir ? 1.35 : 0) - C3.braco) * Math.min(1, dt * 4);

  // Câmera: segue a etapa atual (ou passeia pela cidade inteira no modo livre)
  const e = etapaAtual3();
  const rota = ROTAS3D.find((r) => r.id === C3.percurso);
  if (e) {
    const ondeEsta = pontoEm3(rota.caminho, P.d);
    C3.desejo.alvo = P.estado === "andando" ? V3.lerp(e.foco, ondeEsta, 0.55) : e.foco;
    C3.desejo.dist = e.dist;
  } else if (C3.percurso === "desafio" && C3.desafio?.foco) {
    // Depois de responder, a câmera vai até o lugar certo
    const [x, y, z] = C3.desafio.foco;
    C3.desejo.alvo = [x, Math.max(0, y - 2.5), z];
    C3.desejo.dist = 28;
  } else {
    C3.desejo.alvo = [1, 0, 1.5];
    C3.desejo.dist = 60;
  }
  const k = 1 - Math.exp(-dtReal * 1.8);
  const cam = C3.cam, antes = [cam.yaw, cam.pitch, cam.dist, ...cam.alvo];
  cam.alvo = V3.lerp(cam.alvo, C3.desejo.alvo, k);
  // Tela em pé (celular) mostra menos dos lados: a câmera recua um pouco.
  const aspecto = C3.W / Math.max(1, C3.H), recuo = aspecto < 1.1 ? 1 + (1.1 - aspecto) * 0.6 : 1;
  // (por dentro, a câmera de rua não chega tão perto: a Marina taparia a estação)
  const zoomModo = C3.dentro && e?.dist < 10 ? Math.max(0.85, CAMERAS3D[C3.camModo].zoom) : CAMERAS3D[C3.camModo].zoom;
  cam.dist += (C3.desejo.dist * C3.zoom * zoomModo * recuo - cam.dist) * k;
  // Nas estações por dentro, a câmera olha mais de cima (de lado, as prateleiras escondem a estação)
  const pitchAlvo = C3.dentro && e?.dist < 10 ? Math.max(C3.desejo.pitch, 0.8) : C3.desejo.pitch;
  cam.pitch += (pitchAlvo - cam.pitch) * k;
  // Nas estações por dentro, a câmera se vira para o melhor ângulo quando a etapa começa e fica parada ali
  // (quem quiser pode girar com o dedo ou o mouse).
  const chave = C3.percurso + ":" + (P ? P.etapa : ""), agora = performance.now();
  if (chave !== C3.chaveYaw) { C3.chaveYaw = chave; C3.yawAte = agora + 3200; }
  if (e?.yaw !== undefined) {
    if (agora < C3.yawAte && agora - C3.ultimaInteracao > 600) cam.yaw += Math.atan2(Math.sin(e.yaw - cam.yaw), Math.cos(e.yaw - cam.yaw)) * k;
  } else if (C3.girar && C3.tocando && agora - C3.ultimaInteracao > 3500) cam.yaw += dtReal * (e ? 0.05 : 0.09);
  const depois = [cam.yaw, cam.pitch, cam.dist, ...cam.alvo];
  if (antes.some((v, i) => Math.abs(v - depois[i]) > 1e-4)) C3.sujo = true;
}

// O que atrapalha a vista fica transparente: as árvores entre a câmera e o que a etapa mostra e, na visão
// por dentro, tudo o que está na frente do lugar aberto. O que está ao lado ou atrás do lugar aberto é
// pintado antes dele, para nada de fora (uma árvore, uma esteira) aparecer atravessando as paredes.
function transparencias3() {
  const cena = C3.cena, b = C3.cb, e = etapaAtual3();
  const agora = performance.now();
  const k = REDUZIR3 ? 1 : Math.min(1, ((agora - (C3.tAlfa || agora)) / 1000) * 7);
  C3.tAlfa = agora;
  const g = C3.dentro ? cena.grupos[C3.dentro] : null;
  C3.vistaDentro = null;
  if (g) {
    const [x0, y0, z0, x1, y1, z1] = g.caixa;
    let zPerto = Infinity, zLonge = -Infinity, sx0 = Infinity, sy0 = Infinity, sx1 = -Infinity, sy1 = -Infinity;
    for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) {
      const c = paraCamera3([x, y, z]);
      zPerto = Math.min(zPerto, c[2]); zLonge = Math.max(zLonge, c[2]);
      const z2 = Math.max(c[2], PERTO3), sx = b.cx + (b.f * c[0]) / z2, sy = b.cy - (b.f * c[1]) / z2;
      sx0 = Math.min(sx0, sx); sx1 = Math.max(sx1, sx); sy0 = Math.min(sy0, sy); sy1 = Math.max(sy1, sy);
    }
    C3.vistaDentro = { caixa: g.caixa, zPerto, zLonge, tela: [sx0, sy0, sx1, sy1] };
  }
  const vd = C3.vistaDentro, foco = !g && e?.foco ? projetar3(e.foco) : null;
  let mexeu = false;
  const avaliar = (o) => {
    const c = paraCamera3(o.c);
    let alvo = 1;
    o.fundo = false;
    if (Math.hypot(c[0], c[1], c[2]) < o.r * 0.95) alvo = 0;
    else if (c[2] > PERTO3) {
      const sx = b.cx + (b.f * c[0]) / c[2], sy = b.cy - (b.f * c[1]) / c[2], sr = (b.f * o.r) / c[2];
      if (vd) {
        const t = vd.tela;
        if (c[2] + o.r * 0.3 >= vd.zPerto) o.fundo = true;
        else if (sx + sr > t[0] && sx - sr < t[2] && sy + sr > t[1] && sy - sr < t[3]) alvo = 0.2;
      } else if (foco && o.arvore && c[2] < foco[2] - 1 && Math.hypot(sx - foco[0], sy - foco[1]) < sr + 50) alvo = 0.3;
    }
    if (Math.abs(alvo - o.a) > 0.01) { o.a += (alvo - o.a) * k; mexeu = true; } else o.a = alvo;
  };
  cena.objs.forEach(avaliar);
  for (const [id, gr] of Object.entries(cena.grupos)) if (id !== C3.dentro) avaliar(gr.obj);
  // Por dentro, de perto: os móveis entre a câmera e a estação da etapa ficam transparentes
  if (g) {
    const fq = e?.foco && e.dist < 10 ? projetar3(e.foco) : null;
    for (const o of g.objs) {
      let alvo = 1;
      if (fq && Math.hypot(o.c[0] - e.foco[0], o.c[2] - e.foco[2]) > 0.7) {
        const c = paraCamera3(o.c);
        if (c[2] > PERTO3 && c[2] < fq[2] - 0.3) {
          const sx = b.cx + (b.f * c[0]) / c[2], sy = b.cy - (b.f * c[1]) / c[2], sr = (b.f * o.r) / c[2];
          if (Math.abs(sx - fq[0]) < sr + 70 && Math.abs(sy - fq[1]) < sr + 60) alvo = 0.25;
        }
      }
      if (Math.abs(alvo - o.a) > 0.01) { o.a += (alvo - o.a) * k; mexeu = true; } else o.a = alvo;
    }
  }
  if (mexeu) C3.sujo = true;
}

// Junta uma face estática à pintura, com a transparência e a camada do objeto a que ela pertence
function juntarFace3(lista, f, o) {
  const it = prepararFace3(f);
  if (!it) return;
  if (o) {
    if (o.a < 0.99) it.a = (it.a || 1) * o.a;
    if (o.fundo) it.fundo = true;
  }
  lista.push(it);
}

// Céu da noite, com estrelas presas ao céu (giram junto com a câmera)
function ceuNoite3(ctx) {
  const n = C3.noite, b = C3.cb;
  ctx.globalAlpha = n;
  ctx.fillStyle = C3.ceuNoite;
  ctx.fillRect(0, 0, C3.W, C3.H);
  if (!C3.estrelas) {
    const rnd = semente3(7);
    C3.estrelas = Array.from({ length: 110 }, () => {
      const a = rnd() * Math.PI * 2, e = 0.06 + rnd() * 1.2;
      return { d: [Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a)], r: 0.6 + rnd() * 1.1 };
    });
  }
  ctx.fillStyle = "#fff8e6";
  for (const st of C3.estrelas) {
    const d = st.d, z = d[0] * b.F[0] + d[1] * b.F[1] + d[2] * b.F[2];
    if (z <= 0.05) continue;
    const x = b.cx + (b.f * (d[0] * b.R[0] + d[1] * b.R[1] + d[2] * b.R[2])) / z;
    const y = b.cy - (b.f * (d[0] * b.U[0] + d[1] * b.U[1] + d[2] * b.U[2])) / z;
    if (x < 0 || x > C3.W || y < 0 || y > C3.H) continue;
    ctx.globalAlpha = n * (0.45 + 0.55 * Math.sin(C3.t * 1.3 + st.r * 9) ** 2);
    ctx.fillRect(x - st.r / 2, y - st.r / 2, st.r, st.r);
  }
  ctx.globalAlpha = 1;
}

// ---------- Minimapa ("Você está aqui") ----------
const MAPA_R3 = 30;
function retMapa3() {
  if (!C3.mapa || !C3.W) return null;
  const s = Math.round(Math.max(84, Math.min(140, C3.W * 0.19))), m = C3.W < 600 ? 8 : 12, h = s + 16;
  const r = { x: m, y: C3.H - h - m, w: s, h, s };
  const ctrl = document.querySelector("#c3d-palco .c3d-controles");
  if (ctrl) {
    const cr = { x: ctrl.offsetLeft, y: ctrl.offsetTop, w: ctrl.offsetWidth, h: ctrl.offsetHeight };
    if (sobrepoe3(r, cr) > 0) r.y = cr.y - h - 8;
  }
  return r;
}

// O fundo do mapa (mar, ilha, lago, ruas e lugares) é desenhado uma vez só
function baseMapa3(s) {
  const c = document.createElement("canvas");
  c.width = c.height = Math.round(s * C3.dpr);
  const g = c.getContext("2d");
  g.scale(C3.dpr, C3.dpr);
  const P = (x, z) => [s / 2 + (x / MAPA_R3) * (s / 2), s / 2 + (z / MAPA_R3) * (s / 2)];
  pilula3(g, 0, 0, s, s, 12);
  g.fillStyle = "#9fd0dc";
  g.fill();
  g.save();
  g.clip();
  g.fillStyle = "#e8d8a6";
  g.beginPath(); g.arc(s / 2, s / 2, (28.6 / MAPA_R3) * (s / 2), 0, Math.PI * 2); g.fill();
  g.fillStyle = "#9ccb74";
  g.beginPath(); g.arc(s / 2, s / 2, (26.8 / MAPA_R3) * (s / 2), 0, Math.PI * 2); g.fill();
  g.fillStyle = "#5aa9cf";
  g.beginPath();
  for (let i = 0; i < 24; i++) { const th = (i / 24) * Math.PI * 2, r = raioLago3(th), [x, y] = P(-15 + Math.cos(th) * r, -2 + Math.sin(th) * r); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
  g.closePath(); g.fill();
  g.strokeStyle = "#737983"; g.lineWidth = Math.max(1.5, s / 70); g.lineCap = "round"; g.lineJoin = "round";
  for (const pts of [...ESTRADAS3D, ...VIELAS3D]) { g.beginPath(); pts.forEach(([x, z], i) => { const [a, b] = P(x, z); if (i) g.lineTo(a, b); else g.moveTo(a, b); }); g.stroke(); }
  g.fillStyle = "#163c32";
  for (const l of LUGARES3D) { if (l.id === "nuvem") continue; const [a, b] = P(l.p[0], l.p[2]); g.beginPath(); g.arc(a, b, Math.max(2, s / 55), 0, Math.PI * 2); g.fill(); }
  g.restore();
  return c;
}

function desenharMapa3(ctx) {
  const R = retMapa3();
  if (!R) return;
  const s = R.s, b = C3.cb, P = (x, z) => [s / 2 + (x / MAPA_R3) * (s / 2), s / 2 + (z / MAPA_R3) * (s / 2)];
  if (!C3.mapaBase || C3.mapaBase.s !== s || C3.mapaBase.dpr !== C3.dpr) C3.mapaBase = { c: baseMapa3(s), s, dpr: C3.dpr };
  ctx.save();
  ctx.translate(R.x, R.y);
  ctx.shadowColor = "rgba(22,60,50,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.drawImage(C3.mapaBase.c, 0, 0, s, s);
  ctx.shadowColor = "transparent";
  ctx.save();
  pilula3(ctx, 0, 0, s, s, 12);
  ctx.clip();
  if (C3.noite > 0.01) { ctx.fillStyle = `rgba(13,26,54,${0.45 * C3.noite})`; ctx.fillRect(0, 0, s, s); }
  // O que a câmera vê: os cantos da tela levados até o chão (até o horizonte, no máximo 70 m)
  const cantos = [[0, 0], [C3.W, 0], [C3.W, C3.H], [0, C3.H]].map(([sx, sy]) => {
    const ux = (sx - b.cx) / b.f, uy = (b.cy - sy) / b.f;
    const d = [0, 1, 2].map((i) => b.F[i] + b.R[i] * ux + b.U[i] * uy), hz = Math.hypot(d[0], d[2]) || 1;
    let k = d[1] < -0.01 ? -b.E[1] / d[1] : Infinity;
    if (k * hz > 70) k = 70 / hz;
    return P(b.E[0] + d[0] * k, b.E[2] + d[2] * k);
  });
  ctx.fillStyle = "rgba(174,67,42,.2)"; ctx.strokeStyle = "rgba(174,67,42,.9)"; ctx.lineWidth = 1.4;
  ctx.beginPath(); cantos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); ctx.stroke();
  const [ex, ey] = P(b.E[0], b.E[2]);
  ctx.fillStyle = "#ae432a"; ctx.beginPath(); ctx.arc(ex, ey, 3.2, 0, Math.PI * 2); ctx.fill();
  // O pacote da etapa, pulsando
  const rota = rotaAtual3();
  if (rota && C3.guia) {
    const q = pontoEm3(rota.caminho, C3.guia.d), [px, py] = P(q[0], q[2]);
    ctx.fillStyle = rota.cor; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(px, py, 3 + Math.abs(Math.sin(C3.t * 3)) * 2.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(22,60,50,.35)"; ctx.lineWidth = 1;
  pilula3(ctx, 0.5, 0.5, s - 1, s - 1, 12); ctx.stroke();
  // Legenda: o ponto vermelho é a câmera (você)
  ctx.font = '700 10.5px system-ui, -apple-system, "Segoe UI", sans-serif';
  const txt = t("Você está aqui"), w = Math.min(s, ctx.measureText(txt).width + 22);
  ctx.fillStyle = "rgba(255,253,246,.94)"; pilula3(ctx, 0, s + 3, w, 13, 6.5); ctx.fill();
  ctx.fillStyle = "#ae432a"; ctx.beginPath(); ctx.arc(8, s + 9.5, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#163c32"; ctx.textAlign = "left"; ctx.textBaseline = "middle";
  ctx.fillText(txt, 15, s + 10, s - 18);
  ctx.restore();
}

function desenhar3() {
  const { ctx, W, H } = C3;
  ctx.setTransform(C3.dpr, 0, 0, C3.dpr, 0, 0);
  ctx.fillStyle = C3.ceu;
  ctx.fillRect(0, 0, W, H);
  prepararCamera3();
  if (C3.noite > 0.01) ceuNoite3(ctx);
  for (const f of C3.cena.chao) { const it = prepararFace3(f); if (it) pintar3(ctx, it); }
  desenharAgua3(ctx);
  if (!C3.dentro) desenharAnel3(ctx);
  transparencias3();
  const lista = [], objs = C3.cena.objs;
  for (const f of C3.cena.est) juntarFace3(lista, f, objs[f.obj]);
  for (const [id, g] of Object.entries(C3.cena.grupos)) {
    if (C3.dentro === id) { interior3(lista, g, etapaAtual3()?.piso); continue; }
    for (const nv of g.niveis) for (const f of [...nv.solido, ...nv.casca]) juntarFace3(lista, f, g.obj);
  }
  dinamicos3(lista);
  // Por dentro: o que está mais longe que o lugar aberto também vai para o fundo (pintado antes dele)
  const vd = C3.vistaDentro;
  if (vd) for (const it of lista) if (!it.interior && it.z > vd.zLonge) it.fundo = true;
  lista.sort((a, b) => (b.fundo ? 1 : 0) - (a.fundo ? 1 : 0) || b.z - a.z);
  for (const it of lista) { if (it.s) it.s(ctx); else pintar3(ctx, it); }
  desenharRotulos3(ctx);
  desenharBalao3(ctx);
  desenharMapa3(ctx);
  posicionarLegenda3();
}

function quadro3(agora) {
  if (!C3.ativo) return;
  const dt = Math.min(0.05, (agora - (C3.ultimo || agora)) / 1000);
  C3.ultimo = agora;
  if (C3.visivel && !document.hidden && C3.W > 0) {
    logica3(dt);
    if (C3.tocando || C3.sujo) { desenhar3(); C3.sujo = false; }
  }
  C3.raf = requestAnimationFrame(quadro3);
}

// ---------- Página ----------
function nomeVisao3(v) {
  return { cidade: t("Cidade"), ms: "Microsoft", gcp: "Google Cloud", aws: "AWS" }[v];
}

function nomeHora3(h) {
  return { dia: t("Dia"), noite: t("Noite"), ciclo: t("Dia e noite") }[h];
}
function nomeVolume3(v) {
  return { pouco: t("Pouco"), medio: t("Médio"), muito: t("Muito") }[v];
}
// O que a hora do dia e o volume de dados querem dizer nos dados
function notaAmbiente3() {
  const hora = {
    dia: t("De dia, a barraca vende e cada clique chega pela antena na mesma hora (streaming): muitos carrinhos pequenos, um atrás do outro."),
    noite: t("À noite, a barraca fecha, mas a esteira e a torre trabalham de luzes acesas: é a hora da carga em lote (batch), com poucos caminhões grandes levando as vendas do dia inteiro de uma vez."),
    ciclo: t("O dia passa sozinho, em 90 segundos: de dia, streaming (muitos carrinhos pequenos); à noite, carga em lote (poucos caminhões grandes).")
  }[C3.hora];
  const volume = {
    pouco: t("Pouco volume: ruas tranquilas e pouca fumaça na usina."),
    medio: t("Volume médio: o movimento de um dia comum."),
    muito: t("Muito volume: ruas cheias e a usina trabalhando a todo vapor. É nessa hora que se aumenta o cluster Spark.")
  }[C3.volume];
  return `${hora} ${volume}`;
}

function botaoVel3() {
  return `<button type="button" data-c3="vel" aria-label="${t("Velocidade: {v}", { v: C3.vel + "×" })}"><b>${String(C3.vel).replace(".", IDIOMA_ATUAL === "en" ? "." : ",")}×</b><span>${t("Velocidade")}</span></button>`;
}

function botaoCam3() {
  const nome = { passeio: t("Câmera: passeio"), cima: t("Câmera: de cima"), rua: t("Câmera: nível da rua") }[C3.camModo];
  return `<button type="button" data-c3="cam" aria-label="${nome}">${icon("photo")}<span>${nome}</span></button>`;
}

function botoesRotas3(lista) {
  return lista.map(([id, nome, cor]) => `<button type="button" data-c3-percurso="${id}" aria-pressed="${C3.percurso === id}" style="--cor:${cor}"><i aria-hidden="true"></i>${nome}</button>`).join("");
}

function renderCidade3D() {
  const principais = ROTAS3D.filter((r) => !r.grupo && (!r.familia || r.id === r.familia)).map((r) => [r.id, r.nome, r.cor]);
  const mais = ROTAS3D.filter((r) => r.grupo === "mais").map((r) => [r.id, r.nome, r.cor]);
  // Por dentro: o botão leva o nome do lugar e o conceito (Supermercado · Data Warehouse)
  const dentroL = ROTAS3D.filter((r) => r.grupo === "dentro").map((r) => [r.id, textos3D.lugares[r.casa].join(" · "), r.cor]);
  const falhas = ROTAS3D.filter((r) => r.grupo === "falha").map((r) => [r.id, r.nome, r.cor]);
  return `<section class="c3d">
    <div class="section-lead c3d-lead"><div class="eyebrow">${icon("cube")} ${t("Cidade em 3D")}</div>
      <h1 tabindex="-1">${t("O caminho dos dados, em 3D")}<span class="title-dot">.</span></h1>
      <p>${t("Uma maquete da cidade para ver os dados andando, parada por parada. Cada etapa explica a analogia da cidade, o que acontece de verdade com os dados e o serviço equivalente na Microsoft, no Google Cloud e na AWS.")}</p></div>
    <div class="c3d-layout">
      <div class="c3d-esquerda">
      <div class="c3d-palco" id="c3d-palco">
        <canvas id="c3d-canvas" tabindex="0" role="img" aria-label="${t("Maquete 3D da Cidade dos Dados com o lago, o supermercado, o prédio do Lakehouse, as lojas, os bairros e as estradas. Use as setas do teclado para girar e mais ou menos para aproximar.")}"></canvas>
        <div class="c3d-legenda" id="c3d-legenda" aria-hidden="true"></div>
        <div class="c3d-controles" role="group" aria-label="${t("Controles da maquete")}">
          <button type="button" data-c3="tocar">${icon(C3.tocando ? "pause" : "play")}<span>${C3.tocando ? t("Pausar") : t("Continuar")}</span></button>
          ${botaoVel3()}
          ${botaoCam3()}
          <button type="button" data-c3="girar" aria-pressed="${C3.girar}">${icon("rotate")}<span>${t("Girar sozinho")}</span></button>
          <button type="button" data-c3="centro">${icon("target")}<span>${t("Centralizar")}</span></button>
          <button type="button" data-c3="menos" aria-label="${t("Afastar")}">−</button>
          <button type="button" data-c3="mais" aria-label="${t("Aproximar")}">+</button>
        </div>
      </div>
      <p class="c3d-dica">${t("Arraste para girar · role ou use dois dedos para aproximar · toque no nome de um lugar para ver o conceito")}</p>
      </div>
      <aside class="c3d-painel">
        <div class="c3d-ver">
          <h2 class="c3d-h3">${t("Ver a cidade como")}</h2>
          <div class="c3d-visoes" role="group" aria-label="${t("Nomes na maquete")}">${VISOES3D.map((v) => `<button type="button" data-c3-visao="${v}" aria-pressed="${C3.visao === v}">${nomeVisao3(v)}</button>`).join("")}</div>
          <div class="c3d-chips">
            <button type="button" class="c3d-chip" data-c3="fluxos" aria-pressed="${C3.fluxos}">${icon("route")} ${t("Mostrar os fluxos dos dados")}</button>
            <button type="button" class="c3d-chip" data-c3="mapa" aria-pressed="${C3.mapa}">${icon("map")} ${t("Mostrar o minimapa")}</button>
          </div>
        </div>
        <div class="c3d-ver c3d-amb">
          <h2 class="c3d-h3">${t("Hora e movimento")}</h2>
          <div class="c3d-amb-linha"><span id="c3d-hora-rot">${t("Hora do dia")}</span>
            <div class="c3d-visoes c3d-tres" role="group" aria-labelledby="c3d-hora-rot">${HORAS3D.map((h) => `<button type="button" data-c3-hora="${h}" aria-pressed="${C3.hora === h}">${nomeHora3(h)}</button>`).join("")}</div></div>
          <div class="c3d-amb-linha"><span id="c3d-volume-rot">${t("Volume de dados")}</span>
            <div class="c3d-visoes c3d-tres" role="group" aria-labelledby="c3d-volume-rot">${Object.keys(VOLUMES3D).map((v) => `<button type="button" data-c3-volume="${v}" aria-pressed="${C3.volume === v}">${nomeVolume3(v)}</button>`).join("")}</div></div>
          <p class="c3d-amb-nota" id="c3d-amb-nota" aria-live="polite">${notaAmbiente3()}</p>
        </div>
        <h2>${t("Escolha um percurso")}</h2>
        <div class="c3d-percursos" role="group" aria-label="${t("Percursos")}">${botoesRotas3(principais)}</div>
        <h2 class="c3d-h3">${t("Por dentro dos lugares")}</h2>
        <div class="c3d-percursos" role="group" aria-label="${t("Por dentro dos lugares")}">${botoesRotas3(dentroL)}</div>
        ${mais.length ? `<h2 class="c3d-h3">${t("Mais caminhos")}</h2><div class="c3d-percursos" role="group" aria-label="${t("Mais caminhos")}">${botoesRotas3(mais)}</div>` : ""}
        <h2 class="c3d-h3">${t("E se der errado?")}</h2>
        <div class="c3d-percursos" role="group" aria-label="${t("E se der errado?")}">${botoesRotas3(falhas)}</div>
        <h2 class="c3d-h3">${t("Ver tudo e praticar")}</h2>
        <div class="c3d-percursos" role="group" aria-label="${t("Ver tudo e praticar")}">${botoesRotas3([["viva", t("Cidade viva"), "#163c32"], ["desafio", t("Desafio na maquete"), "#d9a531"]])}</div>
        <div id="c3d-etapas" aria-live="polite"></div>
      </aside>
    </div>
  </section>`;
}

// A fase vem como código (entrada, processamento, saida): a classe usa o código e o rótulo vem traduzido.
function classeFase3(fase) {
  return "fase-" + fase;
}

function nomeFase3(fase) {
  return { entrada: t("Entrada"), processamento: t("Processamento"), saida: t("Saída"), problema: t("Problema"), sintoma: t("Sintoma"), solucao: t("Solução") }[fase];
}

// Quadro da nuvem escolhida (na visão "Cidade", mostra a Microsoft, como no resto do site).
function quadroNuvem3(et) {
  const v = C3.visao === "cidade" ? "ms" : C3.visao;
  const rotulo = { ms: t("No ambiente Microsoft:"), gcp: t("No Google Cloud:"), aws: t("Na AWS:") }[v];
  return `<p class="c3d-ms c3d-nuvem-${v}"><strong>${rotulo}</strong> ${comGlossario(et[v])}</p>`;
}

// Primeira frase da explicação "Nos dados", mostrada no cabeçalho da maquete.
function resumo3(texto) {
  const m = texto.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : texto;
}

function legendaFases3() {
  const fases = rotaAtual3()?.grupo === "falha" ? ["problema", "sintoma", "solucao"] : ["entrada", "processamento", "saida"];
  return C3.fluxos ? `<span class="c3d-fases">${fases.map((f) => `<i style="--c:rgb(${COR_FASE3[f]})"></i>${nomeFase3(f)}`).join(" ")}</span>` : "";
}

// ---------- Desafio na maquete ----------
// Perguntas sorteadas, respondidas tocando no lugar certo da maquete (ou nos botões do painel).
// O jogo em andamento e o recorde ficam salvos no navegador.
const DESAFIO3 = "cidade-dos-dados-3d-desafio";
const TOTAL_DESAFIO3 = 10;

function embaralhar3(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function opcoesDesafio3(k) {
  const certo = textos3D.desafio[k].lugar;
  return embaralhar3([certo, ...embaralhar3(LUGARES3D.map((l) => l.id).filter((id) => id !== certo)).slice(0, 3)]);
}

function novoDesafio3() {
  const ordem = embaralhar3(textos3D.desafio.map((_, i) => i)).slice(0, TOTAL_DESAFIO3);
  C3.desafio = { ordem, i: 0, acertos: 0, resposta: null, opcoes: opcoesDesafio3(ordem[0]), melhor: C3.desafio?.melhor || 0, fim: false, foco: null };
  salvarDesafio3();
}

function lerDesafio3() {
  try {
    const d = JSON.parse(localStorage.getItem(DESAFIO3) || "null");
    const ids = LUGARES3D.map((l) => l.id);
    if (d && Array.isArray(d.ordem) && d.ordem.length && d.ordem.every((k) => textos3D.desafio[k]) && d.i < d.ordem.length && d.opcoes?.every((id) => ids.includes(id))) C3.desafio = { ...d, foco: null };
  } catch { /* sem jogo salvo */ }
}

function salvarDesafio3() {
  try { const { foco, ...d } = C3.desafio; localStorage.setItem(DESAFIO3, JSON.stringify(d)); } catch { /* navegador sem armazenamento */ }
}

function responderDesafio3(id) {
  const D = C3.desafio;
  if (!D || D.fim || D.resposta) return;
  const q = textos3D.desafio[D.ordem[D.i]];
  D.resposta = id;
  if (id === q.lugar) D.acertos++;
  D.foco = LUGARES3D.find((l) => l.id === q.lugar).p;
  salvarDesafio3();
  atualizarPainel3D();
  document.getElementById("c3d-retorno")?.focus({ preventScroll: true });
  C3.sujo = true;
}

function proximaDesafio3() {
  const D = C3.desafio;
  if (!D) return;
  if (D.i >= D.ordem.length - 1) { D.fim = true; D.melhor = Math.max(D.melhor || 0, D.acertos); }
  else { D.i++; D.resposta = null; D.opcoes = opcoesDesafio3(D.ordem[D.i]); }
  D.foco = null;
  salvarDesafio3();
  atualizarPainel3D();
  document.querySelector(".c3d-pergunta, .c3d-desafio h3")?.focus({ preventScroll: true });
  C3.sujo = true;
}

const estrelas3 = (n, total) => (n >= total * 0.9 ? 3 : n >= total * 0.7 ? 2 : n >= total * 0.5 ? 1 : 0);

function htmlEstrelas3(n) {
  return `<span class="c3d-estrelas" role="img" aria-label="${t("{n} de 3 estrelas", { n })}">${[0, 1, 2].map((i) => `<i class="${i < n ? "on" : ""}" aria-hidden="true">★</i>`).join("")}</span>`;
}

function painelDesafio3(caixa, legenda) {
  const D = C3.desafio, total = D.ordem.length;
  const nomeL = (id) => LUGARES3D.find((l) => l.id === id).nome;
  if (D.fim) {
    const n = estrelas3(D.acertos, total);
    const msg = [t("Que tal fazer os percursos primeiro e tentar de novo depois?"), t("Bom começo! Faça os percursos e tente de novo."), t("Muito bom! Reveja os lugares que errou."), t("Excelente! Você já conhece a cidade de cor.")][n];
    caixa.innerHTML = `<div class="c3d-desafio c3d-fim">
      <h3 tabindex="-1">${t("Desafio na maquete")}</h3>
      ${htmlEstrelas3(n)}
      <p class="c3d-placar">${t("Você acertou {n} de {total}.", { n: D.acertos, total })}</p>
      <p>${msg}</p>
      <p class="c3d-recorde">${t("Seu recorde: {n} de {total}.", { n: D.melhor, total })}</p>
      <div class="c3d-nav"><button type="button" class="button primary" data-c3="desafio-novo">${t("Jogar de novo")} ${icon("arrow")}</button></div></div>`;
    if (legenda) legenda.innerHTML = `<b>${t("Desafio na maquete")}</b> · ${t("Você acertou {n} de {total}.", { n: D.acertos, total })}`;
    return;
  }
  const q = textos3D.desafio[D.ordem[D.i]], acertou = D.resposta === q.lugar;
  const classe = (id) => (D.resposta ? (id === q.lugar ? "certa" : id === D.resposta ? "errada" : "") : "");
  caixa.innerHTML = `<div class="c3d-desafio">
    <div class="c3d-desafio-topo"><span>${t("Pergunta {n} de {total}", { n: D.i + 1, total })}</span><span>${t("Acertos: {n}", { n: D.acertos })}</span></div>
    <div class="c3d-progresso" aria-hidden="true"><i style="width:${((D.i + (D.resposta ? 1 : 0)) / total) * 100}%"></i></div>
    <p class="c3d-pergunta" tabindex="-1">${q.pergunta}</p>
    <p class="c3d-var-nota">${t("Toque no lugar certo na maquete ou escolha abaixo.")}</p>
    <div class="c3d-opcoes" role="group" aria-label="${t("Respostas")}">${D.opcoes.map((id) => `<button type="button" data-c3-resposta="${id}" class="${classe(id)}" ${D.resposta ? "disabled" : ""}>${nomeL(id)}</button>`).join("")}</div>
    ${D.resposta ? `<div class="c3d-retorno ${acertou ? "certo" : "errado"}" id="c3d-retorno" tabindex="-1"><strong>${acertou ? t("Certo!") : t("Quase! A resposta é: {lugar}.", { lugar: nomeL(q.lugar) })}</strong> ${comGlossario(q.porque)}</div>
    <div class="c3d-nav"><button type="button" class="button primary" data-c3="desafio-proxima">${D.i >= total - 1 ? t("Ver resultado") : t("Próxima pergunta")} ${icon("arrow")}</button></div>` : ""}
  </div>`;
  if (legenda) legenda.innerHTML = `<b>${t("Desafio na maquete")}</b> · ${t("Pergunta {n} de {total}", { n: D.i + 1, total })}`;
}

// Lojas × bairros, lado a lado: o que é, o que seria na vida real, quem cuida, de onde vêm os dados...
function comparacao3(atual) {
  const C = textos3D.comparar;
  return `<details class="c3d-compara" open><summary>${C.titulo}</summary>
    <dl>${C.linhas.map(([q, a, b]) => `<div class="c3d-cmp-linha"><dt>${q}</dt>
      <dd class="${atual === "marts" ? "atual" : ""}"><span>${C.colunas[0]}</span>${a}</dd>
      <dd class="${atual === "mesh" ? "atual" : ""}"><span>${C.colunas[1]}</span>${b}</dd></div>`).join("")}</dl>
    <p class="c3d-var-nota">${C.nota}</p></details>`;
}

function atualizarPainel3D() {
  const caixa = document.getElementById("c3d-etapas");
  if (!caixa) return;
  const rota = rotaAtual3();
  const marcado = rota?.grupo === "dentro" ? rota.id : rota?.familia || C3.percurso;
  document.querySelectorAll("[data-c3-percurso]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c3Percurso === marcado)));
  const legenda = document.getElementById("c3d-legenda");
  if (C3.percurso === "desafio" && C3.desafio) { painelDesafio3(caixa, legenda); return; }
  if (!rota) {
    caixa.innerHTML = `<div class="c3d-viva"><p><strong>${t("Cidade viva")}:</strong> ${t("todos os percursos rodando ao mesmo tempo, como numa empresa de verdade.")}</p>
      <ul>${rotasNormais3().map((r) => `<li style="--cor:${r.cor}"><i aria-hidden="true"></i><span><strong>${r.nome}${r.variante ? ` (${r.variante})` : ""}.</strong> ${r.sub}</span></li>`).join("")}</ul>
      <p>${t("Escolha um percurso acima para acompanhar passo a passo.")}</p></div>`;
    if (legenda) legenda.innerHTML = `<b>${t("Cidade viva")}</b> · ${t("todos os percursos ao mesmo tempo")}${legendaFases3()}`;
    return;
  }
  const P = C3.guia;
  const e = rota.etapas[P.etapa];
  const irmas = irmas3(rota);
  const variantes = irmas.length > 1 ? `<div class="c3d-variantes"><h3 class="c3d-h3">${t("Por onde os dados passam?")}</h3>
      <div class="c3d-visoes c3d-var" role="group" aria-label="${t("Por onde os dados passam?")}">${irmas.map((r) => `<button type="button" data-c3-variante="${r.id}" aria-pressed="${r.id === rota.id}">${r.variante}</button>`).join("")}</div>
      <p class="c3d-var-nota">${t("A linha pontilhada na maquete mostra o outro caminho. As etapas se correspondem: troque de caminho a qualquer momento para comparar.")}</p></div>` : "";
  const cmp = rota.familia === "marts" ? comparacao3(rota.id) : "";
  caixa.innerHTML = `${variantes}${cmp}<p class="c3d-sub">${rota.sub}</p>
    <ol class="c3d-lista">${rota.etapas.map((et, i) => `<li class="${i === P.etapa ? "atual" : i < P.etapa ? "feita" : ""}">
      <button type="button" data-c3-etapa="${i}" ${i === P.etapa ? 'aria-current="step"' : ""}><span class="fase ${classeFase3(et.fase)}">${nomeFase3(et.fase)}</span><strong>${et.titulo}</strong><small>${et.onde}${et.dentro ? ` <em class="c3d-dentro">${t("Por dentro")}</em>` : ""}</small></button>
      ${i === P.etapa ? `<div class="c3d-texto">
        <p class="c3d-cidade"><strong>${t("Na cidade:")}</strong> ${comGlossario(et.cidade)}</p>
        <p class="c3d-dados"><strong>${t("Nos dados:")}</strong> ${comGlossario(et.dados)}</p>
        ${quadroNuvem3(et)}
        <button type="button" class="text-button" data-termo="${et.termo}">${icon("bulb")} ${t("Entender o conceito")}</button></div>` : ""}
    </li>`).join("")}</ol>
    <div class="c3d-nav"><button type="button" class="button quiet" data-c3="anterior" ${P.etapa === 0 ? "disabled" : ""}>${icon("back")} ${t("Anterior")}</button><button type="button" class="button primary" data-c3="proxima">${P.etapa === rota.etapas.length - 1 ? t("Recomeçar") : t("Próxima")} ${icon("arrow")}</button></div>`;
  if (legenda) legenda.innerHTML = `<span class="c3d-leg-topo"><span class="fase ${classeFase3(e.fase)}">${nomeFase3(e.fase)}</span> <b>${t("Etapa {n} de {total}", { n: P.etapa + 1, total: rota.etapas.length })}:</b> ${e.titulo}</span><span class="c3d-leg-resumo">${resumo3(e.dados)}</span>${legendaFases3()}`;
  // No painel lateral com rolagem própria, mantém a etapa atual à vista (sem mexer na página).
  const painel = caixa.closest(".c3d-painel"), atual = caixa.querySelector("li.atual");
  if (painel && atual && painel.scrollHeight > painel.clientHeight + 4) {
    const topo = atual.getBoundingClientRect().top - painel.getBoundingClientRect().top;
    if (topo < 0 || topo + atual.offsetHeight > painel.clientHeight) painel.scrollTo({ top: painel.scrollTop + topo - 12, behavior: "smooth" });
  }
}

function ajustarTamanho3() {
  const palco = document.getElementById("c3d-palco");
  if (!palco || !C3.canvas) return;
  C3.dpr = Math.min(2, window.devicePixelRatio || 1);
  C3.W = palco.clientWidth;
  C3.H = palco.clientHeight;
  C3.canvas.width = Math.round(C3.W * C3.dpr);
  C3.canvas.height = Math.round(C3.H * C3.dpr);
  const g = C3.ctx.createLinearGradient(0, 0, 0, C3.H);
  g.addColorStop(0, "#a9d3e6");
  g.addColorStop(0.55, "#dcedee");
  g.addColorStop(1, "#f1ead4");
  C3.ceu = g;
  const gn = C3.ctx.createLinearGradient(0, 0, 0, C3.H);
  gn.addColorStop(0, "#0d1a36");
  gn.addColorStop(0.55, "#22335a");
  gn.addColorStop(1, "#3a4466");
  C3.ceuNoite = gn;
  C3.sujo = true;
}

function iniciarCidade3D() {
  const canvas = document.getElementById("c3d-canvas");
  if (!canvas) return;
  C3.canvas = canvas;
  C3.ctx = canvas.getContext("2d");
  if (!C3.cena) C3.cena = montarCidade3D();
  if (!C3.chuva.length) C3.chuva = Array.from({ length: 48 }, () => { const g = novaGota3(); g.y = Math.random() * 9; return g; });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches && !C3.jaIniciou) { C3.tocando = false; C3.girar = false; }
  C3.jaIniciou = true;
  C3.cam = { yaw: -1.25, pitch: 1.05, dist: 82, alvo: [0, 0, 1] };
  C3.desejo.pitch = CAMERAS3D[C3.camModo].pitch;
  C3.zoom = 1;
  if (C3.percurso === "desafio" && !C3.desafio) { lerDesafio3(); if (!C3.desafio) novoDesafio3(); }
  if (rotaAtual3()) irParaEtapa3(0);
  else atualizarPainel3D();
  ajustarTamanho3();
  C3.ro = new ResizeObserver(ajustarTamanho3);
  C3.ro.observe(document.getElementById("c3d-palco"));
  C3.io = new IntersectionObserver(([en]) => { C3.visivel = en.isIntersecting; });
  C3.io.observe(canvas);

  const ponteiros = new Map();
  let arrasto = null, pinca = null;
  const tocarRotulo = (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return [...C3.rotulos].reverse().find((l) => x >= l.x && x <= l.x + l.w && y >= l.y && y <= l.y + l.h);
  };
  canvas.addEventListener("pointerdown", (e) => {
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    canvas.setPointerCapture(e.pointerId);
    if (ponteiros.size === 1) arrasto = { x: e.clientX, y: e.clientY, yaw: C3.cam.yaw, pitch: C3.cam.pitch, moveu: false };
    if (ponteiros.size === 2) {
      const [a, b] = [...ponteiros.values()];
      pinca = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom: C3.zoom };
      if (arrasto) arrasto.moveu = true;
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!ponteiros.has(e.pointerId)) {
      canvas.style.cursor = tocarRotulo(e) ? "pointer" : "grab";
      return;
    }
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    C3.ultimaInteracao = performance.now();
    if (ponteiros.size === 2 && pinca) {
      const [a, b] = [...ponteiros.values()];
      C3.zoom = Math.max(0.45, Math.min(1.9, (pinca.zoom * pinca.d) / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y))));
      C3.sujo = true;
      return;
    }
    if (!arrasto) return;
    const dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y;
    if (!arrasto.moveu && Math.hypot(dx, dy) > 4) arrasto.moveu = true;
    if (arrasto.moveu) {
      canvas.style.cursor = "grabbing";
      C3.cam.yaw = arrasto.yaw - dx * 0.008;
      C3.cam.pitch = Math.max(0.2, Math.min(1.32, arrasto.pitch + dy * 0.005));
      C3.desejo.pitch = C3.cam.pitch;
      C3.sujo = true;
    }
  });
  const soltar = (e) => {
    if (!ponteiros.has(e.pointerId)) return;
    ponteiros.delete(e.pointerId);
    if (ponteiros.size < 2) pinca = null;
    if (ponteiros.size === 0 && arrasto) {
      if (!arrasto.moveu && e.type === "pointerup") {
        const alvo = tocarRotulo(e);
        // No desafio, tocar no nome de um lugar é responder; fora dele, abre o conceito.
        if (alvo && C3.percurso === "desafio" && C3.desafio && !C3.desafio.fim) { if (alvo.lugar) responderDesafio3(alvo.lugar); }
        else if (alvo) abrirTermo(alvo.termo);
      }
      arrasto = null;
      canvas.style.cursor = "grab";
    }
  };
  canvas.addEventListener("pointerup", soltar);
  canvas.addEventListener("pointercancel", soltar);
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    C3.zoom = Math.max(0.45, Math.min(1.9, C3.zoom * Math.exp(e.deltaY * 0.0012)));
    C3.ultimaInteracao = performance.now();
    C3.sujo = true;
  }, { passive: false });
  canvas.addEventListener("keydown", (e) => {
    const passos = { ArrowLeft: () => (C3.cam.yaw += 0.12), ArrowRight: () => (C3.cam.yaw -= 0.12), ArrowUp: () => (C3.desejo.pitch = Math.min(1.32, C3.desejo.pitch + 0.08)), ArrowDown: () => (C3.desejo.pitch = Math.max(0.2, C3.desejo.pitch - 0.08)), "+": () => (C3.zoom = Math.max(0.45, C3.zoom * 0.85)), "=": () => (C3.zoom = Math.max(0.45, C3.zoom * 0.85)), "-": () => (C3.zoom = Math.min(1.9, C3.zoom * 1.18)) };
    if (!passos[e.key]) return;
    e.preventDefault();
    passos[e.key]();
    C3.ultimaInteracao = performance.now();
    C3.sujo = true;
  });

  C3.ativo = true;
  C3.ultimo = 0;
  cancelAnimationFrame(C3.raf);
  C3.raf = requestAnimationFrame(quadro3);
}

function pararCidade3D() {
  C3.ativo = false;
  cancelAnimationFrame(C3.raf);
  C3.ro?.disconnect();
  C3.io?.disconnect();
  C3.ro = C3.io = null;
}

document.addEventListener("click", (event) => {
  const botao = event.target.closest("button");
  if (!botao || !document.getElementById("c3d-canvas")) return;
  const d = botao.dataset;
  if (d.c3Percurso) {
    const r = ROTAS3D.find((o) => o.id === d.c3Percurso);
    // No grupo "Por dentro", cada botão vai direto ao seu lugar (e passa a ser o caminho lembrado da família)
    if (r?.grupo === "dentro" && r.familia) C3.variantes[r.familia] = r.id;
    C3.percurso = r?.familia && r.grupo !== "dentro" ? C3.variantes[r.familia] || r.id : d.c3Percurso;
    C3.rastros.clear();
    C3.marina = null;
    if (C3.percurso === "desafio") {
      C3.guia = null;
      if (!C3.desafio) { lerDesafio3(); if (!C3.desafio) novoDesafio3(); }
      C3.desafio.foco = null;
      atualizarPainel3D();
    } else if (C3.percurso === "viva") { C3.guia = null; atualizarPainel3D(); }
    else irParaEtapa3(0);
  } else if (d.c3Visao) {
    C3.visao = d.c3Visao;
    document.querySelectorAll("[data-c3-visao]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c3Visao === C3.visao)));
    salvarPrefs3();
    atualizarPainel3D();
    C3.sujo = true;
  } else if (d.c3Variante) {
    const r = ROTAS3D.find((o) => o.id === d.c3Variante);
    if (!r || r.id === C3.percurso) return;
    const etapa = Math.min(C3.guia?.etapa || 0, r.etapas.length - 1);
    C3.percurso = r.id;
    C3.variantes[r.familia] = r.id;
    C3.rastros.clear();
    C3.marina = null;
    irParaEtapa3(etapa);
    document.querySelector(`[data-c3-variante="${r.id}"]`)?.focus();
  } else if (d.c3Hora || d.c3Volume) {
    if (d.c3Hora) C3.hora = d.c3Hora;
    else C3.volume = d.c3Volume;
    document.querySelectorAll("[data-c3-hora]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c3Hora === C3.hora)));
    document.querySelectorAll("[data-c3-volume]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c3Volume === C3.volume)));
    const nota = document.getElementById("c3d-amb-nota");
    if (nota) nota.textContent = notaAmbiente3();
    salvarPrefs3();
    C3.sujo = true;
  } else if (d.c3Etapa) {
    irParaEtapa3(Number(d.c3Etapa));
  } else if (d.c3Resposta) {
    responderDesafio3(d.c3Resposta);
  } else if (d.c3 === "desafio-proxima") {
    proximaDesafio3();
  } else if (d.c3 === "desafio-novo") {
    novoDesafio3();
    atualizarPainel3D();
    document.querySelector(".c3d-pergunta")?.focus({ preventScroll: true });
    C3.sujo = true;
  } else if (d.c3) {
    const rota = ROTAS3D.find((r) => r.id === C3.percurso);
    const acao = d.c3;
    if (acao === "tocar") {
      C3.tocando = !C3.tocando;
      botao.innerHTML = `${icon(C3.tocando ? "pause" : "play")}<span>${C3.tocando ? t("Pausar") : t("Continuar")}</span>`;
    } else if (acao === "girar") {
      C3.girar = !C3.girar;
      botao.setAttribute("aria-pressed", String(C3.girar));
    } else if (acao === "mapa") {
      C3.mapa = !C3.mapa;
      botao.setAttribute("aria-pressed", String(C3.mapa));
      salvarPrefs3();
      C3.sujo = true;
    } else if (acao === "fluxos") {
      C3.fluxos = !C3.fluxos;
      botao.setAttribute("aria-pressed", String(C3.fluxos));
      salvarPrefs3();
      atualizarPainel3D();
    } else if (acao === "vel") {
      C3.vel = VELOCIDADES3D[(VELOCIDADES3D.indexOf(C3.vel) + 1) % VELOCIDADES3D.length];
      botao.outerHTML = botaoVel3();
      document.querySelector('[data-c3="vel"]')?.focus();
      salvarPrefs3();
    } else if (acao === "cam") {
      const modos = Object.keys(CAMERAS3D);
      C3.camModo = modos[(modos.indexOf(C3.camModo) + 1) % modos.length];
      C3.zoom = 1;
      C3.desejo.pitch = CAMERAS3D[C3.camModo].pitch;
      botao.outerHTML = botaoCam3();
      document.querySelector('[data-c3="cam"]')?.focus();
      salvarPrefs3();
    } else if (acao === "centro") {
      C3.zoom = 1;
      C3.desejo.pitch = CAMERAS3D[C3.camModo].pitch;
    } else if (acao === "mais") C3.zoom = Math.max(0.45, C3.zoom * 0.8);
    else if (acao === "menos") C3.zoom = Math.min(1.9, C3.zoom * 1.25);
    else if (acao === "proxima" && rota && C3.guia) irParaEtapa3(C3.guia.etapa >= rota.etapas.length - 1 ? 0 : C3.guia.etapa + 1);
    else if (acao === "anterior" && rota && C3.guia) irParaEtapa3(Math.max(0, C3.guia.etapa - 1));
    C3.ultimaInteracao = acao === "centro" ? -1e9 : performance.now();
    C3.sujo = true;
  }
});
