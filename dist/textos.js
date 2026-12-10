// Idioma da interface. O index.html escolhe o idioma (português, inglês ou espanhol) antes de
// carregar os outros scripts e grava em window.IDIOMA.
// Textos curtos da interface: t("texto em português") devolve a tradução de traducoes.js.
// Conteúdos longos (paradas, cenários, quiz, exercícios, glossário, mapa mental, missões e 3D)
// ficam em dados/<idioma>/, com a mesma estrutura nos três idiomas.

const IDIOMA_ATUAL = ["pt", "en", "es"].includes(window.IDIOMA) ? window.IDIOMA : "pt";
const IDIOMA_COLUNA = { en: 0, es: 1 }[IDIOMA_ATUAL];
const IDIOMA_KEY = "cidade-dos-dados-idioma";
const TEXTOS = {};
const textosFaltando = new Set();

function t(texto, vars) {
  let s = texto;
  if (IDIOMA_COLUNA !== undefined) {
    const traducao = TEXTOS[texto];
    if (traducao) s = traducao[IDIOMA_COLUNA];
    else textosFaltando.add(texto);
  }
  return vars ? s.replace(/\{(\w+)\}/g, (marca, nome) => (nome in vars ? vars[nome] : marca)) : s;
}

function trocarIdioma(idioma) {
  if (idioma === IDIOMA_ATUAL) return;
  try { localStorage.setItem(IDIOMA_KEY, idioma); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.delete("lang");
    location.href = url.href;
  } else {
    location.reload();
  }
}
