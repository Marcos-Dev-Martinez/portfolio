// ═══════════════════════════════════════════════════════════════
// TARJETAS DE PROYECTO IGUAL DE GRANDES
// El CSS ya iguala las filas de cada cuadrícula (grid-auto-rows: 1fr),
// pero hay dos cuadrículas (las webs y «Hechos con IA»). Esto mide la
// tarjeta más alta de las dos y se lo pone de mínimo a todas, para que
// midan lo mismo. Solo con varias columnas: en el móvil cada tarjeta
// mide lo suyo, para no dejar huecos.
// ═══════════════════════════════════════════════════════════════

export function iniciarTarjetas() {
  const tarjetas = [...document.querySelectorAll('.projects-grid > .project-card')];
  if (tarjetas.length < 2) return;
  const variasColumnas = window.matchMedia('(min-width: 769px)');

  const igualar = () => {
    tarjetas.forEach((t) => { t.style.minHeight = ''; });
    if (!variasColumnas.matches) return;
    const alto = Math.max(...tarjetas.map((t) => t.offsetHeight));
    tarjetas.forEach((t) => { t.style.minHeight = `${alto}px`; });
  };

  let pendiente = 0;
  const pedir = () => {
    cancelAnimationFrame(pendiente);
    pendiente = requestAnimationFrame(igualar);
  };

  igualar();
  document.fonts?.ready.then(pedir);       // las fuentes cambian dónde parte el texto
  addEventListener('resize', pedir);
  variasColumnas.addEventListener('change', pedir);
}
