// CLAUDE: el personaje del workshop. Una claqueta naranja con ojos.
// tomi({blind, plugs, phones, glasses, mood, arm, item, look})
function claudeChar(o = {}) {
  const O = '#FF6A2B', D = '#151515', L = '#B8421A';
  const look = o.look || 0; // -1 izquierda, 1 derecha
  const px = look * 4;
  let s = `<svg viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" style="overflow:visible">`;
  // sombra
  s += `<ellipse cx="100" cy="240" rx="58" ry="7" fill="#000" opacity=".25"/>`;
  // piernas
  s += `<rect x="72" y="196" width="14" height="34" rx="7" fill="${L}"/><rect x="114" y="196" width="14" height="34" rx="7" fill="${L}"/>`;
  s += `<ellipse cx="76" cy="232" rx="14" ry="7" fill="${L}"/><ellipse cx="124" cy="232" rx="14" ry="7" fill="${L}"/>`;
  // brazos
  const armL = `<path d="M42 140 Q20 150 22 176" stroke="${L}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  let armR = `<path d="M158 140 Q180 150 178 176" stroke="${L}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  if (o.arm === 'wave') armR = `<path d="M158 136 Q186 118 184 82" stroke="${L}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="184" cy="76" r="10" fill="${L}"/>`;
  if (o.arm === 'point') armR = `<path d="M158 136 Q190 130 214 112" stroke="${L}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="216" cy="110" r="9" fill="${L}"/>`;
  if (o.arm === 'hold') armR = `<path d="M158 150 Q178 162 168 180" stroke="${L}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s += armL + armR;
  // diadema de audífonos, detrás del cuerpo
  if (o.phones) s += `<path d="M30 120 Q30 8 100 8 Q170 8 170 120" stroke="${L}" stroke-width="10" fill="none"/>`;
  // cuerpo
  s += `<rect x="38" y="78" width="124" height="124" rx="30" fill="${O}"/>`;
  s += `<rect x="38" y="78" width="124" height="124" rx="30" fill="url(#g)" opacity=".35"/>`;
  s += `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  // claqueta (sombrero)
  s += `<g transform="rotate(-14 44 74)"><rect x="40" y="44" width="124" height="28" rx="6" fill="${D}"/>`;
  for (let i = 0; i < 5; i++) s += `<polygon points="${54 + i * 24},44 ${66 + i * 24},44 ${56 + i * 24},72 ${44 + i * 24},72" fill="#f2f0ec"/>`;
  s += `<circle cx="46" cy="72" r="5" fill="#888"/></g>`;
  s += `<rect x="38" y="72" width="124" height="12" rx="4" fill="${D}"/>`;
  // ojos
  if (!o.blind) {
    s += `<circle cx="78" cy="128" r="17" fill="#fff"/><circle cx="122" cy="128" r="17" fill="#fff"/>`;
    s += `<circle cx="${80 + px}" cy="130" r="8" fill="${D}"/><circle cx="${124 + px}" cy="130" r="8" fill="${D}"/>`;
    s += `<circle cx="${83 + px}" cy="126" r="2.6" fill="#fff"/><circle cx="${127 + px}" cy="126" r="2.6" fill="#fff"/>`;
  }
  if (o.glasses) s += `<circle cx="78" cy="128" r="21" fill="none" stroke="${D}" stroke-width="5"/><circle cx="122" cy="128" r="21" fill="none" stroke="${D}" stroke-width="5"/><path d="M99 128 h2" stroke="${D}" stroke-width="5"/>`;
  if (o.blind) s += `<rect x="34" y="114" width="132" height="28" rx="6" fill="${D}"/><path d="M166 126 l18 -10 M166 130 l16 12" stroke="${D}" stroke-width="7" stroke-linecap="round"/>`;
  // cachetes
  s += `<circle cx="62" cy="158" r="7" fill="#ff9a6e"/><circle cx="138" cy="158" r="7" fill="#ff9a6e"/>`;
  // boca
  const m = o.mood || 'happy';
  if (m === 'happy') s += `<path d="M86 160 Q100 174 114 160" stroke="${D}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (m === 'sad') s += `<path d="M88 170 Q100 160 112 170" stroke="${D}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (m === 'wow') s += `<ellipse cx="100" cy="166" rx="8" ry="10" fill="${D}"/>`;
  if (m === 'flat') s += `<path d="M88 166 H112" stroke="${D}" stroke-width="5" stroke-linecap="round"/>`;
  // tapones / audífonos
  if (o.plugs) s += `<circle cx="36" cy="134" r="8" fill="#d9d4cc" stroke="${D}" stroke-width="3"/><circle cx="164" cy="134" r="8" fill="#d9d4cc" stroke="${D}" stroke-width="3"/>`;
  if (o.phones) s += `<rect x="22" y="112" width="22" height="40" rx="9" fill="${D}"/><rect x="156" y="112" width="22" height="40" rx="9" fill="${D}"/>`;
  // objetos
  if (o.item === 'book') s += `<g transform="translate(140 166) rotate(-8)"><rect width="46" height="34" rx="3" fill="#f2f0ec" stroke="${D}" stroke-width="4"/><path d="M23 0 V34" stroke="${D}" stroke-width="3"/><path d="M6 10 H18 M6 18 H18 M28 10 H40 M28 18 H40" stroke="#999" stroke-width="2"/></g>`;
  if (o.item === 'wrench') s += `<g transform="translate(150 150) rotate(30)"><rect x="0" y="0" width="10" height="46" rx="4" fill="#bdb8b0"/><circle cx="5" cy="0" r="12" fill="#bdb8b0"/><rect x="0" y="-14" width="10" height="12" fill="${O}"/></g>`;
  if (o.item === 'question') s += `<text x="178" y="70" font-family="Montserrat" font-weight="800" font-size="46" fill="#f2f0ec">?</text>`;
  if (o.item === 'star') s += `<text x="170" y="74" font-size="40">✨</text>`;
  s += `</svg>`;
  return s;
}

// Onda de audio de ejemplo
function wave(n = 140, seed = 3, silences = []) {
  let x = seed, s = '';
  const r = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  for (let i = 0; i < n; i++) {
    const quiet = silences.some(([a, b]) => i >= a && i <= b);
    const h = quiet ? 2 + r() * 3 : 8 + r() * 46 * (0.6 + 0.4 * Math.sin(i / 6));
    s += `<rect x="${i * 7}" y="${30 - h / 2}" width="4" height="${h}" rx="2" fill="${quiet ? '#444' : '#FF6A2B'}"/>`;
  }
  return `<svg viewBox="0 0 ${n * 7} 60" preserveAspectRatio="none" style="width:100%;height:100%">${s}</svg>`;
}

// Barra de progreso de los 4 problemas
function tracker(done) {
  const items = [['Ver', 'cuadros'], ['Escuchar', 'voz y sonido'], ['Programa', 'dónde edita'], ['Contexto', 'tus reglas']];
  return items.map(([a, b], i) => {
    const ok = i < done, cur = i === done;
    return `<div class="tk ${ok ? 'ok' : ''} ${cur ? 'cur' : ''}"><span class="dot">${ok ? '✓' : i + 1}</span><b>${a}</b>${ok ? '<em>' + b + '</em>' : ''}</div>`;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-c]').forEach(el => { el.innerHTML = claudeChar(JSON.parse(el.dataset.c || '{}')); });
  document.querySelectorAll('[data-wave]').forEach(el => { const c = JSON.parse(el.dataset.wave); el.innerHTML = wave(c.n, c.seed, c.sil || []); });
  document.querySelectorAll('[data-track]').forEach(el => { el.innerHTML = tracker(+el.dataset.track); });
});
