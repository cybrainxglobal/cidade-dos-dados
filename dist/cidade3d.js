// Cidade dos Dados em 3D: uma maquete low-poly desenhada em <canvas> 2D, sem bibliotecas.
// Pacotes de dados percorrem a cidade em três percursos: o lote do caixa (ETL), os cliques em
// tempo real (Lakehouse) e um produto de dados que cruza as estradas (Mesh + Fabric).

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
  return { p, n, c, cs: `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`, cull: op.cull !== false, dec: null };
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
      ds.push(F3([P(u0, a), P(u1, a), P(u1, b), P(u0, b)], cor, { cull: false }));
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
  { id: "antena", p: [24, 9.6, -2], termo: "streaming" }
];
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
  { grupo: "estradas", p: [8.4, 1.7, 4.6], termo: "permissao" }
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

const ROTAS3D = [
  { id: "lote", cor: "#ef8a3c",
    caminho: trajeto3(-19.4, 0.6, 7.3).ate(-15, 0.55, 5.8).ate(-12, 0.55, 4).ate(-11.4, 0.6, 2.7).ate(-12.9, 0.6, 0.6).parada()
      .ate(-10.3, 1.05, -2.8).ate(-6.7, 1.05, -5.1).parada()
      .ate(-3.1, 1.05, -7.4).ate(-1.4, 1, -5.6).ate(0, 0.95, -5.3).parada()
      .ate(0, 0.55, -4.9).ate(0, 0.55, -4.5).ate(-1, 0.55, 3).ate(-2, 0.55, 9.5).ate(-2, 0.6, 10.6).parada()
      .ate(-2, 0.55, 9.5).ate(-10, 0.55, 9.5).ate(-15, 0.55, 8.8).ate(-18.3, 0.6, 8.9).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "feira", anel: [-21.1, 7, 2.4], foco: [-19.5, 1.2, 7.4], dist: 22, termo: "lote" },
      { fase: "entrada", lugar: "lago", anel: [-15, -2, 5.4], foco: [-13.5, 0.5, -0.8], dist: 24, termo: "data-lake" },
      { fase: "processamento", lugar: "esteira", anel: [-6.7, -5.1, 1.9], foco: [-6.5, 0.8, -5], dist: 19, termo: "etl" },
      { fase: "processamento", lugar: "mercado", anel: [0, -8, 4.2], foco: [0, 1.5, -7.2], dist: 22, termo: "data-warehouse" },
      { fase: "saida", lugar: "lojas", anel: [-2, 12.5, 2], foco: [-3, 1, 11.2], dist: 19, termo: "data-mart" },
      { fase: "saida", lugar: "feira", anel: [-19.3, 9.4, 1.6], foco: [-19, 1.6, 8.6], dist: 17, termo: "power-bi" }
    ] },
  { id: "clique", cor: "#3d8fd6",
    caminho: trajeto3(24, 8.4, -2).arco(17.3, 1.1, -11, 4).parada()
      .ate(17.3, 3.45, -11).parada()
      .ate(17.3, 5.8, -11).parada()
      .ate(17.3, 7.6, -11).arco(15.2, 0.55, -6.6, 3).ate(15.4, 0.55, 0).ate(14.2, 0.55, 7).ate(12.3, 0.6, 10.6).parada().fim(),
    etapas: [
      { fase: "entrada", lugar: "antena", anel: [24, -2, 1.7], foco: [20, 4, -6], dist: 30, termo: "streaming" },
      { fase: "entrada", lugar: "predio", anel: [15, -11, 3.2], foco: [16, 1.6, -10.4], dist: 20, termo: "camadas" },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 3.2], foco: [16, 3.4, -10.4], dist: 20, termo: "spark" },
      { fase: "processamento", lugar: "predio", anel: [15, -11, 3.2], foco: [16, 5.4, -10.4], dist: 21, termo: "agregado" },
      { fase: "saida", lugar: "bairros", anel: [11.6, 11, 2.8], foco: [12.5, 1, 9.6], dist: 21, termo: "direct-lake" }
    ] },
  { id: "produto", cor: "#2fae7d",
    caminho: trajeto3(17.6, 0.6, 9.9).ate(14.2, 0.55, 7).ate(11, 0.6, 6.42).parada()
      .ate(9.4, 0.6, 6.12).parada()
      .ate(6, 0.6, 5.5).parada()
      .ate(1.5, 0.55, 8.4).ate(-2, 0.55, 9.5).ate(-6, 0.55, 9.5).ate(-6, 0.6, 10.6).parada().fim(),
    secundario: trajeto3(0, 0.95, -5.3).ate(0, 0.55, -4.9).ate(0, 0.55, -4.5).ate(3.2, 0.55, 0.5).ate(6, 0.6, 5.5).fim(),
    etapas: [
      { fase: "entrada", lugar: "bairros", anel: [19.3, 9.4, 2.8], foco: [17.5, 1, 9], dist: 20, termo: "data-mesh" },
      { fase: "processamento", lugar: "estradas", anel: [11, 5.1, 1.3], foco: [10.6, 1, 5.8], dist: 16, termo: "catalogo" },
      { fase: "processamento", lugar: "estradas", anel: [8.8, 6, 1.4], foco: [8.8, 0.8, 6], dist: 15, termo: "permissao" },
      { fase: "processamento", lugar: "estradas", anel: [6, 5.5, 2.4], foco: [6, 0.8, 5.5], dist: 17, termo: "data-fabric" },
      { fase: "saida", lugar: "lojas", anel: [-6, 12.5, 2], foco: [-5, 1, 10.8], dist: 19, termo: "linhagem" }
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
  r.etapas.forEach((e, i) => Object.assign(e, tx.etapas[i]));
});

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
  marina: null
};
const VEL3 = 3.6;
const PAUSA3 = 3.6;
const PREFS3 = "cidade-dos-dados-3d";
// Visões: a cidade (conceitos) ou o serviço equivalente em cada nuvem.
const VISOES3D = ["cidade", "ms", "gcp", "aws"];
const COR_NUVEM3 = { ms: "#9fd3ff", gcp: "#b9f0a8", aws: "#ffc27a" };
// Fases do caminho dos dados: as mesmas cores das etiquetas do painel, um pouco mais vivas.
const COR_FASE3 = { entrada: "47,127,208", processamento: "224,122,46", saida: "35,160,110" };
// Câmeras: inclinação e distância relativa.
const CAMERAS3D = { passeio: { pitch: 0.62, zoom: 1 }, cima: { pitch: 1.28, zoom: 1.12 }, rua: { pitch: 0.2, zoom: 0.62 } };
const VELOCIDADES3D = [1, 2, 0.5];

function lerPrefs3() {
  try {
    const p = JSON.parse(localStorage.getItem(PREFS3) || "{}");
    if (VISOES3D.includes(p.visao)) C3.visao = p.visao;
    if (typeof p.fluxos === "boolean") C3.fluxos = p.fluxos;
    if (VELOCIDADES3D.includes(p.vel)) C3.vel = p.vel;
    if (CAMERAS3D[p.camModo]) C3.camModo = p.camModo;
  } catch { /* sem preferências salvas */ }
}

lerPrefs3();

function salvarPrefs3() {
  try { localStorage.setItem(PREFS3, JSON.stringify({ visao: C3.visao, fluxos: C3.fluxos, vel: C3.vel, camModo: C3.camModo })); } catch { /* navegador sem armazenamento */ }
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
const VIELAS3D = [[[14.2, 7], [12.2, 10.9]], [[14.2, 7], [17.6, 9.9]], [[14.2, 7], [16.2, 13.4]]];
const ESTEIRA3D = { a: [-10.3, -2.8], b: [-3.1, -7.4] };
const CASAS3D = [
  { cor: "#d8794f", mastro: [12.1, 11.1], casas: [[11.2, 9.9], [10.4, 12], [12.9, 12.3]] },
  { cor: "#4b9e7e", mastro: [19.4, 9.9], casas: [[18.4, 8.4], [20.3, 9.3], [18.8, 10.9]] },
  { cor: "#d4a634", mastro: [16.3, 15.3], casas: [[15.2, 14.4], [17.4, 14.6], [16.4, 16.4]] }
];
const CANCELA3D = (() => {
  const d = V3.norm([6 - 14.2, 0, 5.5 - 7]), perp = [-d[2], 0, d[0]];
  const p = [8.8, 0, 7 + (8.8 - 14.2) * (1.5 / 8.2)];
  return { d, perp, a: [p[0] - perp[0], p[2] - perp[2]], b: [p[0] + perp[0], p[2] + perp[2]] };
})();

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
  const push = (fs) => { est.push(...fs); return fs; };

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

  // Supermercado (Data Warehouse)
  {
    const m = push(caixa3(-3, 0, -10, 3, 2.6, -6, "#efe3c8", { topo: "#d6cbb1" }));
    janelas3(m[1], { cols: 4, cor: "#2f5560", mx: 0.1, my: 0.16 });
    janelas3(m[3], { cols: 3, cor: "#2f5560", v0: 0.3, v1: 0.85 });
    janelas3(m[4], { cols: 3, cor: "#2f5560", v0: 0.3, v1: 0.85 });
    push(caixa3(-3.12, 2.6, -10.12, 3.12, 2.95, -5.88, "#c2643f"));
    push(caixa3(-1.5, 2.95, -6.05, 1.5, 3.75, -5.88, "#c2643f"));
    est.push(chao3([[-2.3, 1.95, -5.95], [2.3, 1.95, -5.95], [2.3, 1.62, -5.25], [-2.3, 1.62, -5.25]], "#e7a07e"));
    push(caixa3(-1.2, 2.95, -9.4, -0.2, 3.35, -8.4, "#c9c2b1"));
  }

  // Prédio do Lakehouse: bronze, prata e ouro, com o elevador de vidro
  {
    const andares = [[0, 2.2, "#b5834f", "#5c3f24"], [2.35, 4.55, "#c3c9d1", "#41535e"], [4.7, 6.9, "#e0b548", "#5e4a1c"]];
    for (const [y0, y1, cor, vidro] of andares) {
      const fs = push(caixa3(13, y0, -13, 17, y1, -9, cor));
      [1, 2, 3, 4].forEach((i) => janelas3(fs[i], { cols: 3, cor: vidro, mx: 0.16, my: 0.2 }));
      push(caixa3(12.85, y1, -13.15, 17.15, y1 + 0.15, -8.85, "#ece6d8"));
    }
    push(caixa3(13.8, 7.05, -12.3, 15.3, 7.75, -10.9, "#d9d3c4"));
    for (const [x, z] of [[17.05, -11.55], [17.55, -11.55], [17.05, -10.45], [17.55, -10.45]]) push(caixa3(x - 0.05, 0, z - 0.05, x + 0.05, 7.6, z + 0.05, "#7fb6c9"));
    for (const y of [2.25, 4.6, 7.6]) push(caixa3(17, y - 0.05, -11.6, 17.6, y + 0.05, -10.4, "#9fd0e0"));
  }

  // Lojas especializadas (Data Marts)
  for (const [x, cor, escura] of [[-10, "#d9a531", "#b8861c"], [-6, "#d8794f", "#b85c36"], [-2, "#46a07e", "#2f7d60"]]) {
    const w = push(caixa3(x - 1.3, 0, 11.4, x + 1.3, 1.7, 13.6, "#f4ecdc"));
    janelas3(w[2], { cols: 2, cor: "#3b4a4f", v0: 0.18, v1: 0.82, mx: 0.12, my: 0.05 });
    janelas3(w[1], { cols: 2, cor: "#3b4a4f", v0: 0.3, v1: 0.8 });
    push(telhado3(x - 1.5, 11.2, x + 1.5, 13.8, 1.7, 0.9, escura, { empena: "#f4ecdc" }));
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
  }

  // Estradas inteligentes (Data Fabric): placa e postes da cancela
  push(caixa3(10.94, 0, 4.94, 11.06, 2.1, 5.06, "#5b6066"));
  push(caixa3(10.25, 1.55, 4.95, 11.75, 1.95, 5.05, "#b54a6b"));
  push(caixa3(10.45, 1.05, 4.95, 11.55, 1.38, 5.05, "#f2ead8"));
  for (const [x, z] of [CANCELA3D.a, CANCELA3D.b]) push(caixa3(x - 0.13, 0, z - 0.13, x + 0.13, 1.05, z + 0.13, "#3d4148", { topo: "#d2553c" }));

  // Antena do site e do app
  push(caixa3(23.3, 0, -2.7, 24.7, 0.4, -1.3, "#9aa1a8"));
  [[0.4, 2.3, 0.6, 0.48], [2.3, 4.2, 0.48, 0.36], [4.2, 6.1, 0.36, 0.25], [6.1, 8, 0.25, 0.14]].forEach(([y0, y1, r0, r1], i) => push(prisma3(24, -2, y0, y1, r0, r1, 4, i % 2 ? "#f2efe8" : "#c84b3c", { rot: Math.PI / 4 })));
  push(esfera3(24.55, 6.6, -2, 0.45, "#e9ecef", { seg: 6, aneis: 3, achatar: 0.5 }));

  // Árvores e pedras, longe das ruas e das construções
  const livres = [[-15, -2, 6.8], [0, -8, 4.8], [15, -11, 4], [-10, 12.5, 2.4], [-6, 12.5, 2.4], [-2, 12.5, 2.4], [6, 5.5, 3.3], [-21, 7.6, 3.2], [24, -2, 1.8], [11, 5, 1.2], [-12.2, 1.6, 2]];
  CASAS3D.forEach((b) => b.casas.forEach(([x, z]) => livres.push([x, z, 1.7])));
  const todasRuas = [...ESTRADAS3D, ...VIELAS3D, [ESTEIRA3D.a, ESTEIRA3D.b]];
  const longe = (x, z, folga) => livres.every(([lx, lz, r]) => Math.hypot(x - lx, z - lz) > r + folga) &&
    todasRuas.every((pts) => pts.slice(1).every((p, i) => distSeg3(x, z, pts[i], p) > 1.6 + folga));
  let arvores = 0;
  for (let tent = 0; tent < 900 && arvores < 58; tent++) {
    const a = rnd() * Math.PI * 2, r = 2 + Math.sqrt(rnd()) * 22.5, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!longe(x, z, 0)) continue;
    const s = 0.8 + rnd() * 0.5;
    livres.push([x, z, 1.1 * s]);
    push(prisma3(x, z, 0, 0.55 * s, 0.14 * s, 0.11 * s, 5, "#7a5a3a"));
    if (rnd() < 0.55) {
      push(prisma3(x, z, 0.45 * s, 1.9 * s, 0.95 * s, 0, 7, rnd() < 0.5 ? "#3f8a57" : "#4a9a62", { rot: rnd() }));
      push(prisma3(x, z, 1.35 * s, 2.6 * s, 0.68 * s, 0, 7, "#55a56b", { rot: rnd() }));
    } else {
      push(esfera3(x, 1.3 * s, z, 0.85 * s, rnd() < 0.5 ? "#5aa86a" : "#6fb46e", { seg: 7, aneis: 4, rot: rnd() }));
    }
    arvores++;
  }
  for (let k = 0, pedras = 0; k < 300 && pedras < 10; k++) {
    const a = rnd() * Math.PI * 2, r = 23 + rnd() * 2.6, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!longe(x, z, -0.6)) continue;
    push(esfera3(x, 0.15, z, 0.5 + rnd() * 0.5, rnd() < 0.5 ? "#a9a49a" : "#bdb7ab", { seg: 5, aneis: 3, achatar: 0.6, rot: rnd() }));
    pedras++;
  }

  // Nuvens (modelos que se movem a cada quadro)
  const nuvem = (bolas) => bolas.flatMap(([x, y, z, r]) => esfera3(x, y, z, r, "#f7f8f9", { seg: 7, aneis: 4, brilho: 0.08 }));
  const nuvemChuva = nuvem([[0, 0, 0, 1.8], [1.6, -0.3, 0.4, 1.3], [-1.7, -0.3, -0.3, 1.4], [0.4, 0.9, -0.4, 1.3], [-0.8, -0.5, 1.1, 1.1], [0.9, -0.4, -1.2, 1.1]]);
  const nuvemAlta = nuvem([[0, 0, 0, 1.5], [1.4, -0.2, 0.2, 1.1], [-1.3, -0.25, 0, 1.15], [0.2, 0.7, 0, 1]]);
  return { chao, est, nuvemChuva, nuvemAlta };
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

function prepararFace3(f, forcar = false) {
  const b = C3.cb, p0 = f.p[0];
  if (f.cull && !forcar && f.n[0] * (b.E[0] - p0[0]) + f.n[1] * (b.E[1] - p0[1]) + f.n[2] * (b.E[2] - p0[2]) <= 0) return null;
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
  return { z: z / pol.length, scr, f };
}

function corNevoa3(f, z) {
  const k = Math.max(0, Math.min(0.78, (z - 42) / 90));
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
  if (f.dec) for (const d of f.dec) { const it = prepararFace3(d, true); if (it) pintar3(ctx, it); }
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

// A Marina caminha ao lado do pacote, um pouco atrás, sempre no chão.
function atualizarMarina3(dt) {
  const rota = ROTAS3D.find((r) => r.id === C3.percurso);
  const P = C3.guia;
  if (!rota || !P) { C3.marina = null; return; }
  const dAlvo = Math.max(0, P.d - 1.3);
  const q = pontoEm3(rota.caminho, dAlvo), q0 = pontoEm3(rota.caminho, Math.max(0, dAlvo - 0.5));
  let dx = q[0] - q0[0], dz = q[2] - q0[2];
  const L = Math.hypot(dx, dz);
  if (!C3.marina) C3.marina = { x: q[0], z: q[2], ang: 0, passo: 0, perp: [1, 0], andando: false };
  const m = C3.marina;
  if (L > 1e-3) { dx /= L; dz /= L; m.perp = [-dz, dx]; }
  const ax = q[0] + m.perp[0] * 0.95, az = q[2] + m.perp[1] * 0.95;
  const fx = ax - m.x, fz = az - m.z, dist = Math.hypot(fx, fz);
  if (dist > 9) { m.x = ax; m.z = az; m.andando = false; return; }
  const passo = Math.max(VEL3 * C3.vel * 1.15, dist * 2.5) * dt;
  m.andando = dist > 0.08;
  if (m.andando) {
    const k = Math.min(1, passo / dist);
    m.x += fx * k; m.z += fz * k;
    m.ang = Math.atan2(fx, fz);
    m.passo += dt * 11 * Math.max(0.6, C3.vel);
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
  const rotas = atual ? [atual] : ROTAS3D;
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
function desenharBalao3(ctx) {
  const m = C3.marina, e = etapaAtual3();
  if (!m || !e || !e.fala || C3.guia.estado !== "parado") return;
  const s = 0.85 * Math.max(1, C3.cam.dist / 28);
  const q = projetar3([m.x, 1.75 * s, m.z]);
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
  const x = Math.max(6, Math.min(C3.W - w - 6, q[0] - w / 2)), y = Math.max(6, q[1] - h - 12);
  ctx.fillStyle = "rgba(255,253,246,.97)";
  ctx.strokeStyle = "rgba(174,67,42,.9)";
  ctx.lineWidth = 1.5;
  pilula3(ctx, x, y, w, h, 10);
  ctx.fill(); ctx.stroke();
  const px = Math.max(x + 12, Math.min(x + w - 12, q[0]));
  ctx.beginPath(); ctx.moveTo(px - 6, y + h - 0.5); ctx.lineTo(q[0], Math.min(q[1] - 2, y + h + 10)); ctx.lineTo(px + 6, y + h - 0.5); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillRect(px - 5.5, y + h - 2.5, 11, 3);
  ctx.fillStyle = "#163c32"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = fonte;
  linhas.forEach((l, i) => ctx.fillText(l, x + 10, y + 14 + i * 16));
}

function dinamicos3(lista) {
  const t = C3.t, cena = C3.cena;
  const juntar = (fs, a = 1) => { for (const f of fs) { const it = prepararFace3(f); if (it) { if (a < 1) it.a = a; lista.push(it); } } };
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

  // Fichas na esteira: as vermelhas (cópias e estorno) são desviadas para a caixa de descarte
  const { mapa, L } = C3.esteira;
  let alarme = false;
  for (let i = 0; i < 7; i++) {
    const s = (t * 0.11 + i / 7) % 1, rejeita = i % 3 === 1;
    let lz = 0, dy = 0;
    if (rejeita && s > 0.52) {
      const k = Math.min(1, (s - 0.52) / 0.07);
      lz = k * 1.65;
      dy = k >= 1 ? -Math.min(0.5, (s - 0.59) * 8) : 0;
      if (s > 0.66) continue;
    }
    if (rejeita && s > 0.46 && s < 0.56) alarme = true;
    const lx = -L / 2 + 0.3 + s * (L - 0.6);
    juntar(caixa3(lx - 0.22, 0.7 + dy, lz - 0.2, lx + 0.22, 1.1 + dy, lz + 0.2, rejeita ? "#d0533f" : "#f2e6c9", { map: mapa, topo: rejeita ? "#e0715e" : "#fbf3df" }));
  }
  brilho3(lista, mapa([0, 2.35, 0]), 0.55, alarme ? "235,80,60" : "80,200,140", 0.9);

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

  // Pacotes de dados
  const rota = ROTAS3D.find((r) => r.id === C3.percurso);
  if (rota && C3.guia) {
    const P = C3.guia;
    pacote3(lista, rota.id, pontoEm3(rota.caminho, P.d), rota.cor, P.etapa === 3 && rota.id === "produto" && P.estado === "parado" ? 0.46 : 0.36);
    if (rota.secundario) {
      const limite = rota.caminho.paradasD[3];
      const juntou = P.d >= limite - 0.01 && (P.etapa > 3 || P.estado === "parado");
      if (!juntou) pacote3(lista, "pedidos", pontoEm3(rota.secundario, (P.d / limite) * rota.secundario.total), "#ef8a3c", 0.3);
      if (P.etapa === 3 && P.estado === "parado") brilho3(lista, [6, 1, 5.5], 1.6 + Math.sin(t * 5) * 0.25, "120,220,150", 0.6);
    }
  } else if (C3.percurso === "viva") {
    for (const r of ROTAS3D) {
      for (let k = 0; k < 2; k++) {
        const dd = (t * VEL3 + (k * r.caminho.total) / 2 + r.cor.length * 3) % r.caminho.total;
        pacote3(lista, r.id + k, pontoEm3(r.caminho, dd), r.cor);
      }
    }
  }

  // A Marina acompanha o percurso escolhido
  if (C3.marina) {
    const m = C3.marina, s = 0.85 * Math.max(1, C3.cam.dist / 28);
    juntar(figura3(m.x, m.z, m.ang, s, CORES_MARINA3, m.andando ? m.passo : 0));
  }
  if (C3.fluxos) desenharFluxos3(lista);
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
  const e = etapaAtual3();
  const grupo = e?.lugar;
  // Na visão de uma nuvem, a segunda linha mostra o serviço equivalente no lugar do conceito.
  const nv = VISOES3D.indexOf(C3.visao) - 1;
  const itens = [
    ...LUGARES3D.map((l) => ({ ...l, grande: true, destaque: l.id === grupo,
      ...(nv >= 0 && l.nuvens ? { sub: l.nuvens[nv], subCor: COR_NUVEM3[C3.visao] } : {}) })),
    ...DETALHES3D.filter((d) => d.grupo === grupo || C3.cam.dist < 23).map((d) => ({ ...d, grande: false }))
  ];
  const feira = itens.find((l) => l.id === "feira");
  feira.sub = textos3D.painelFeira[C3.resolvido ? 1 : 0];
  feira.subCor = C3.resolvido ? "#9ff0c8" : "#ffc2b3";
  const projetados = itens.map((l) => ({ l, q: projetar3(l.p) })).filter((x) => x.q).sort((a, b) => b.q[2] - a.q[2]);
  const fonte = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  for (const { l, q } of projetados) {
    ctx.font = `700 ${l.grande ? 12.5 : 11}px ${fonte}`;
    const w1 = ctx.measureText(l.nome).width;
    ctx.font = `600 11px ${fonte}`;
    const w2 = l.sub ? ctx.measureText(l.sub).width : 0;
    const w = Math.max(w1, w2) + 18, h = l.sub ? 36 : 22;
    const x = q[0] - w / 2, y = q[1] - h - (l.grande ? 12 : 6);
    ctx.strokeStyle = "rgba(22,60,50,.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(q[0], q[1]);
    ctx.lineTo(q[0], y + h);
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
    if (l.termo) C3.rotulos.push({ x, y, w, h, termo: l.termo });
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
  if (rota.id === "lote" && i === rota.etapas.length - 1) C3.resolvido = true;
  atualizarPainel3D();
  C3.sujo = true;
}

function logica3(dtReal) {
  // A velocidade escolhida acelera ou desacelera a cidade; a câmera continua no ritmo normal.
  const dt = dtReal * C3.vel;
  if (C3.tocando) {
    C3.t += dt;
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
          if (rota.id === "lote" && P.etapa === rota.etapas.length - 1) { C3.resolvido = true; }
        }
      }
    }
  }
  atualizarMarina3(C3.tocando ? dt : 0);
  // Cancela
  const P = C3.guia;
  const abrir = C3.percurso === "produto" && P && ((P.etapa === 2 && P.estado === "parado" && P.espera < PAUSA3 - 1.2) || P.etapa === 3)
    || (C3.percurso === "viva" && ROTAS3D[2] && [0, 1].some((k) => {
      const r = ROTAS3D[2].caminho, dd = (C3.t * VEL3 + (k * r.total) / 2 + ROTAS3D[2].cor.length * 3) % r.total;
      return Math.abs(dd - r.paradasD[2]) < 2.2;
    }));
  C3.braco += ((abrir ? 1.35 : 0) - C3.braco) * Math.min(1, dt * 4);

  // Câmera: segue a etapa atual (ou passeia pela cidade inteira no modo livre)
  const e = etapaAtual3();
  const rota = ROTAS3D.find((r) => r.id === C3.percurso);
  if (e) {
    const ondeEsta = pontoEm3(rota.caminho, P.d);
    C3.desejo.alvo = P.estado === "andando" ? V3.lerp(e.foco, ondeEsta, 0.55) : e.foco;
    C3.desejo.dist = e.dist;
  } else {
    C3.desejo.alvo = [1, 0, 1.5];
    C3.desejo.dist = 60;
  }
  const k = 1 - Math.exp(-dtReal * 1.8);
  const cam = C3.cam, antes = [cam.yaw, cam.pitch, cam.dist, ...cam.alvo];
  cam.alvo = V3.lerp(cam.alvo, C3.desejo.alvo, k);
  // Tela em pé (celular) mostra menos dos lados: a câmera recua um pouco.
  const aspecto = C3.W / Math.max(1, C3.H), recuo = aspecto < 1.1 ? 1 + (1.1 - aspecto) * 0.6 : 1;
  cam.dist += (C3.desejo.dist * C3.zoom * CAMERAS3D[C3.camModo].zoom * recuo - cam.dist) * k;
  cam.pitch += (C3.desejo.pitch - cam.pitch) * k;
  if (C3.girar && C3.tocando && performance.now() - C3.ultimaInteracao > 3500) cam.yaw += dtReal * (e ? 0.05 : 0.09);
  const depois = [cam.yaw, cam.pitch, cam.dist, ...cam.alvo];
  if (antes.some((v, i) => Math.abs(v - depois[i]) > 1e-4)) C3.sujo = true;
}

function desenhar3() {
  const { ctx, W, H } = C3;
  ctx.setTransform(C3.dpr, 0, 0, C3.dpr, 0, 0);
  ctx.fillStyle = C3.ceu;
  ctx.fillRect(0, 0, W, H);
  prepararCamera3();
  for (const f of C3.cena.chao) { const it = prepararFace3(f); if (it) pintar3(ctx, it); }
  desenharAgua3(ctx);
  desenharAnel3(ctx);
  const lista = [];
  for (const f of C3.cena.est) { const it = prepararFace3(f); if (it) lista.push(it); }
  dinamicos3(lista);
  lista.sort((a, b) => b.z - a.z);
  for (const it of lista) { if (it.s) it.s(ctx); else pintar3(ctx, it); }
  desenharRotulos3(ctx);
  desenharBalao3(ctx);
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
  const principais = ROTAS3D.filter((r) => r.grupo !== "mais").map((r) => [r.id, r.nome, r.cor]);
  const mais = ROTAS3D.filter((r) => r.grupo === "mais").map((r) => [r.id, r.nome, r.cor]);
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
          <button type="button" class="c3d-chip" data-c3="fluxos" aria-pressed="${C3.fluxos}">${icon("route")} ${t("Mostrar os fluxos dos dados")}</button>
        </div>
        <h2>${t("Escolha um percurso")}</h2>
        <div class="c3d-percursos" role="group" aria-label="${t("Percursos")}">${botoesRotas3(principais)}</div>
        ${mais.length ? `<h2 class="c3d-h3">${t("Mais caminhos")}</h2><div class="c3d-percursos" role="group" aria-label="${t("Mais caminhos")}">${botoesRotas3(mais)}</div>` : ""}
        <div class="c3d-percursos c3d-extra" role="group" aria-label="${t("Ver tudo junto")}">${botoesRotas3([["viva", t("Cidade viva"), "#163c32"]])}</div>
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
  return { entrada: t("Entrada"), processamento: t("Processamento"), saida: t("Saída") }[fase];
}

// Quadro da nuvem escolhida (na visão "Cidade", mostra a Microsoft, como no resto do site).
function quadroNuvem3(et) {
  const v = C3.visao === "cidade" ? "ms" : C3.visao;
  const rotulo = { ms: t("No ambiente Microsoft:"), gcp: t("No Google Cloud:"), aws: t("Na AWS:") }[v];
  return `<p class="c3d-ms c3d-nuvem-${v}"><strong>${rotulo}</strong> ${comGlossario(et[v])}</p>`;
}

function legendaFases3() {
  return C3.fluxos ? `<span class="c3d-fases">${["entrada", "processamento", "saida"].map((f) => `<i style="--c:rgb(${COR_FASE3[f]})"></i>${nomeFase3(f)}`).join(" ")}</span>` : "";
}

function atualizarPainel3D() {
  const caixa = document.getElementById("c3d-etapas");
  if (!caixa) return;
  document.querySelectorAll("[data-c3-percurso]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c3Percurso === C3.percurso)));
  const legenda = document.getElementById("c3d-legenda");
  const rota = ROTAS3D.find((r) => r.id === C3.percurso);
  if (!rota) {
    caixa.innerHTML = `<div class="c3d-viva"><p><strong>${t("Cidade viva")}:</strong> ${t("todos os percursos rodando ao mesmo tempo, como numa empresa de verdade.")}</p>
      <ul>${ROTAS3D.map((r) => `<li style="--cor:${r.cor}"><i aria-hidden="true"></i><span><strong>${r.nome}.</strong> ${r.sub}</span></li>`).join("")}</ul>
      <p>${t("Escolha um percurso acima para acompanhar passo a passo.")}</p></div>`;
    if (legenda) legenda.innerHTML = `<b>${t("Cidade viva")}</b> · ${t("todos os percursos ao mesmo tempo")}${legendaFases3()}`;
    return;
  }
  const P = C3.guia;
  const e = rota.etapas[P.etapa];
  caixa.innerHTML = `<p class="c3d-sub">${rota.sub}</p>
    <ol class="c3d-lista">${rota.etapas.map((et, i) => `<li class="${i === P.etapa ? "atual" : i < P.etapa ? "feita" : ""}">
      <button type="button" data-c3-etapa="${i}" ${i === P.etapa ? 'aria-current="step"' : ""}><span class="fase ${classeFase3(et.fase)}">${nomeFase3(et.fase)}</span><strong>${et.titulo}</strong><small>${et.onde}</small></button>
      ${i === P.etapa ? `<div class="c3d-texto">
        <p class="c3d-cidade"><strong>${t("Na cidade:")}</strong> ${comGlossario(et.cidade)}</p>
        <p class="c3d-dados"><strong>${t("Nos dados:")}</strong> ${comGlossario(et.dados)}</p>
        ${quadroNuvem3(et)}
        <button type="button" class="text-button" data-termo="${et.termo}">${icon("bulb")} ${t("Entender o conceito")}</button></div>` : ""}
    </li>`).join("")}</ol>
    <div class="c3d-nav"><button type="button" class="button quiet" data-c3="anterior" ${P.etapa === 0 ? "disabled" : ""}>${icon("back")} ${t("Anterior")}</button><button type="button" class="button primary" data-c3="proxima">${P.etapa === rota.etapas.length - 1 ? t("Recomeçar") : t("Próxima")} ${icon("arrow")}</button></div>`;
  if (legenda) legenda.innerHTML = `<span class="fase ${classeFase3(e.fase)}">${nomeFase3(e.fase)}</span> <b>${t("Etapa {n} de {total}", { n: P.etapa + 1, total: rota.etapas.length })}:</b> ${e.titulo}${legendaFases3()}`;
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
  if (C3.percurso !== "viva") irParaEtapa3(0);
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
        if (alvo) abrirTermo(alvo.termo);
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
    C3.percurso = d.c3Percurso;
    C3.rastros.clear();
    C3.marina = null;
    if (C3.percurso === "viva") { C3.guia = null; atualizarPainel3D(); }
    else irParaEtapa3(0);
  } else if (d.c3Visao) {
    C3.visao = d.c3Visao;
    document.querySelectorAll("[data-c3-visao]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.c3Visao === C3.visao)));
    salvarPrefs3();
    atualizarPainel3D();
    C3.sujo = true;
  } else if (d.c3Etapa) {
    irParaEtapa3(Number(d.c3Etapa));
  } else if (d.c3) {
    const rota = ROTAS3D.find((r) => r.id === C3.percurso);
    const acao = d.c3;
    if (acao === "tocar") {
      C3.tocando = !C3.tocando;
      botao.innerHTML = `${icon(C3.tocando ? "pause" : "play")}<span>${C3.tocando ? t("Pausar") : t("Continuar")}</span>`;
    } else if (acao === "girar") {
      C3.girar = !C3.girar;
      botao.setAttribute("aria-pressed", String(C3.girar));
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
