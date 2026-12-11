// Logo de Zahra Abed House : une fleur (« zahra ») au trait + « Zahra Abed » en écriture + « HOUSE ».
//   node photos-demo/logo.mjs   (puis node photos-demo/icones.mjs pour les icônes de l'application)
// Polices Windows : Vivaldi (écriture) et Century Gothic ; le PNG produit ne dépend plus des polices.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
const www = fileURLToPath(new URL('../../www/', import.meta.url));

const L = 600, H = 465;
// Fleur à 6 pétales au trait, avec tige et deux feuilles
function fleur(cx, cy, couleur) {
  const petales = Array.from({ length: 6 }, (_, i) => {
    const a = i * 60;
    return `<path transform="rotate(${a} ${cx} ${cy})" d="M ${cx} ${cy - 10} C ${cx - 30} ${cy - 40}, ${cx - 20} ${cy - 78}, ${cx} ${cy - 82} C ${cx + 20} ${cy - 78}, ${cx + 30} ${cy - 40}, ${cx} ${cy - 10} Z"/>`;
  }).join('');
  return `<g fill="none" stroke="${couleur}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
    ${petales}
    <circle cx="${cx}" cy="${cy}" r="9" fill="${couleur}" stroke="none"/>
  </g>`;
}

function svg(couleur) {
  const cx = L / 2, cy = 112;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}" viewBox="0 0 ${L} ${H}">
    ${fleur(cx, cy, couleur)}
    <text x="${cx}" y="318" text-anchor="middle" font-family="Vivaldi, 'Edwardian Script ITC', cursive"
      font-size="112" fill="${couleur}">Zahra Abed</text>
    <g stroke="${couleur}" stroke-width="2.5" stroke-linecap="round">
      <line x1="${cx - 200}" y1="${394}" x2="${cx - 105}" y2="${394}"/>
      <line x1="${cx + 105}" y1="${394}" x2="${cx + 200}" y2="${394}"/>
    </g>
    <text x="${cx + 6}" y="406" text-anchor="middle" font-family="'Century Gothic', 'Segoe UI', sans-serif"
      font-size="34" letter-spacing="12" fill="${couleur}">HOUSE</text>
  </svg>`;
}

const MAUVE_FONCE = '#5f474c';
await sharp(Buffer.from(svg(MAUVE_FONCE))).png().toFile(`${www}img/logo.png`);
await sharp(Buffer.from(svg('#ffffff'))).png().toFile(`${www}img/logo-blanc.png`);
// Icône carrée (fond rose poudré), comme img/icone.png
const logo = await sharp(`${www}img/logo.png`).resize({ width: 210, height: 210, fit: 'inside' }).toBuffer();
await sharp({ create: { width: 256, height: 256, channels: 4, background: { r: 252, g: 216, b: 218, alpha: 1 } } })
  .composite([{ input: logo, gravity: 'center' }]).flatten({ background: '#fcd8da' }).png().toFile(`${www}img/icone.png`);
console.log('✔ logo dans www/img');
