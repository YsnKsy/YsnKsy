// Writes assets/banner-dark.svg and assets/banner-light.svg.
// Run: node scripts/build-banner.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
mkdirSync(join(root, 'assets'), { recursive: true });

const themes = {
  dark: {
    bg: '#0F1A26', bg2: '#13263A', grid: '#1B3047', accent: '#3DD9C1',
    accent2: '#7C9CFF', text: '#E8F1F5', muted: '#8AA4B8', block: '#132536',
  },
  light: {
    bg: '#F5FAF9', bg2: '#E3F2EF', grid: '#DCEAE7', accent: '#0E7C6B',
    accent2: '#3B5BDB', text: '#0F1A26', muted: '#4A6275', block: '#FFFFFF',
  },
};

const W = 1200;
const H = 360;
const mono = "ui-monospace,'SF Mono','JetBrains Mono',Menlo,Consolas,monospace";
const sans = "-apple-system,'Segoe UI',Inter,Helvetica,Arial,sans-serif";

const roles = [
  'Rust cores · React Native over JSI · WebAssembly',
  'Bitcoin · EVM · Solana · Cosmos · Stellar · Tron',
  'Keys stay on the device. Signing stays offline.',
];

const hashes = ['0x3f9a…c1e7', '0xa41d…07b2', '0x9be0…5f3c', '0x07c2…e9d4'];

function blocks(t) {
  const x0 = 770;
  const y0 = 84;
  const bw = 160;
  const bh = 74;
  const gap = 56;
  const rowGap = 46;
  const out = [];
  // 2 x 2 chain: A -> B (right), B -> C (down), C -> D (left)
  const pos = [
    [x0, y0],
    [x0 + gap + bw, y0],
    [x0 + gap + bw, y0 + rowGap + bh],
    [x0, y0 + rowGap + bh],
  ];
  const links = [
    `M${pos[0][0] + bw} ${pos[0][1] + bh / 2} H${pos[1][0]}`,
    `M${pos[1][0] + bw / 2} ${pos[1][1] + bh} V${pos[2][1]}`,
    `M${pos[2][0]} ${pos[2][1] + bh / 2} H${pos[3][0] + bw}`,
  ];
  links.forEach((d, i) => {
    out.push(`<path d="${d}" class="link"/>`);
    out.push(`<path d="${d}" class="pulse" style="animation-delay:${i * 0.8}s"/>`);
  });
  pos.forEach(([x, y], i) => {
    out.push(`<g class="blk" style="animation-delay:${0.3 + i * 0.35}s">
  <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" class="card"/>
  <rect x="${x}" y="${y}" width="4" height="${bh}" rx="2" fill="${i % 2 ? t.accent2 : t.accent}"/>
  <text x="${x + 16}" y="${y + 24}" class="lbl">block #${18_204_311 + i}</text>
  <text x="${x + 16}" y="${y + 46}" class="hash">${hashes[i]}</text>
  <rect x="${x + 16}" y="${y + 56}" width="${60 + ((i * 23) % 50)}" height="5" rx="2.5" class="bar"/>
  <circle cx="${x + bw - 18}" cy="${y + 20}" r="4" class="led" style="animation-delay:${i * 0.5}s"/>
</g>`);
  });
  return out.join('\n');
}

function svg(name, t) {
  const roleLines = roles
    .map(
      (r, i) =>
        `<text x="72" y="236" class="role" style="animation-delay:${i * 4}s">${r}</text>`,
    )
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
<title id="title">Yassine Kassy — Senior Software Engineer</title>
<desc id="desc">Systems architecture and blockchain. Rust cores for React Native and WebAssembly; keys stay on the device, signing stays offline.</desc>
<defs>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
    <path d="M32 0H0V32" fill="none" stroke="${t.grid}" stroke-width="1"/>
  </pattern>
  <radialGradient id="glow" cx="72%" cy="45%" r="55%">
    <stop offset="0" stop-color="${t.accent}" stop-opacity="${name === 'dark' ? 0.22 : 0.14}"/>
    <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="fade" x1="0" x2="1">
    <stop offset="0" stop-color="${t.bg}" stop-opacity="1"/>
    <stop offset=".45" stop-color="${t.bg}" stop-opacity=".55"/>
    <stop offset="1" stop-color="${t.bg}" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="name" x1="0" x2="1">
    <stop offset="0" stop-color="${t.text}"/>
    <stop offset=".6" stop-color="${t.text}"/>
    <stop offset="1" stop-color="${t.accent}"/>
  </linearGradient>
  <clipPath id="type"><rect x="72" y="262" height="40" width="0">
    <animate attributeName="width" values="0;490;490;0" keyTimes="0;.35;.9;1" dur="8s" repeatCount="indefinite"/>
  </rect></clipPath>
</defs>
<style>
  .lbl{font:600 11px ${mono};fill:${t.muted};letter-spacing:.04em}
  .hash{font:600 15px ${mono};fill:${t.text}}
  .card{fill:${t.block};stroke:${t.grid};stroke-width:1.5}
  .bar{fill:${t.accent};opacity:.35}
  .link{stroke:${t.muted};stroke-opacity:.45;stroke-width:2;fill:none;stroke-dasharray:4 6}
  .pulse{stroke:${t.accent};stroke-width:2.5;fill:none;stroke-linecap:round;stroke-dasharray:14 110;stroke-dashoffset:124;animation:run 2.4s linear infinite}
  .blk{opacity:0;animation:pop .7s cubic-bezier(.2,.8,.2,1) forwards}
  .led{fill:${t.accent};animation:blink 2s ease-in-out infinite}
  .hello{font:600 15px ${mono};fill:${t.accent};letter-spacing:.08em}
  .nm{font:800 64px ${sans};fill:url(#name);letter-spacing:-.02em}
  .sub{font:500 21px ${sans};fill:${t.muted}}
  .role{font:500 16px ${mono};fill:${t.text};opacity:0;animation:cycle 12s infinite}
  .prompt{font:600 16px ${mono};fill:${t.accent}}
  .cmd{font:500 16px ${mono};fill:${t.muted}}
  .cur{fill:${t.accent};opacity:.8;animation:blink 1s steps(1) infinite}
  .corner{fill:none;stroke:${t.accent};stroke-width:3;stroke-linecap:square}
  @keyframes run{to{stroke-dashoffset:0}}
  @keyframes pop{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  @keyframes blink{0%,100%{opacity:1}50%{opacity:.15}}
  @keyframes cycle{0%{opacity:0}3%,30%{opacity:1}33%,100%{opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}.blk,.role:first-of-type{opacity:1}}
</style>
<rect width="${W}" height="${H}" rx="18" fill="${t.bg}"/>
<rect width="${W}" height="${H}" rx="18" fill="url(#grid)"/>
<rect width="${W}" height="${H}" rx="18" fill="url(#glow)"/>
${blocks(t)}
<rect width="700" height="${H}" fill="url(#fade)"/>
<path class="corner" d="M24 54V24h30M${W - 54} 24h30v30M${W - 24} ${H - 54}v30h-30M54 ${H - 24}H24v-30"/>
<text x="72" y="96" class="hello">&gt; HELLO, WORLD — I'M</text>
<text x="68" y="160" class="nm">Yassine Kassy</text>
<text x="72" y="196" class="sub">Senior Software Engineer · Systems Architecture &amp; Blockchain</text>
${roleLines}
<g clip-path="url(#type)">
  <text x="72" y="288" class="prompt">$</text>
  <text x="92" y="288" class="cmd">cargo build --release --target aarch64-apple-ios</text>
</g>
<rect x="72" y="275" width="9" height="17" class="cur">
  <animate attributeName="x" values="72;564;564;72" keyTimes="0;.35;.9;1" dur="8s" repeatCount="indefinite"/>
</rect>
</svg>
`;
}

for (const [name, t] of Object.entries(themes)) {
  writeFileSync(join(root, 'assets', `banner-${name}.svg`), svg(name, t));
}
console.log('assets/banner-{dark,light}.svg written');
