// The snow scene, built as one SVG string. Pure vector, slow motion only.

const W = 1600
const H = 1000

// A small fixed random, so the snow sits in the same places on every load.
function rand(seed: number): () => number {
  let s = seed

  return () => {
    s = (s * 1103515245 + 12345) % 2147483648

    return s / 2147483648
  }
}

function flakes(count: number): string {
  const next = rand(1225)
  const out: string[] = []

  for (let i = 0; i < count; i++) {
    const x = Math.round(next() * W)
    const y = Math.round(next() * H)
    const r = (2.2 + next() * 4.2).toFixed(1)
    const seconds = Math.round(38 + next() * 44)
    const delay = Math.round(next() * 30)
    const opacity = (0.55 + next() * 0.45).toFixed(2)
    const style = `animation-duration:${seconds}s;animation-delay:-${delay}s`

    // Two copies one screen apart, so the fall loops with no jump.
    out.push(
      `<g class="fall" style="${style}" opacity="${opacity}">` +
        `<circle class="flake" cx="${x}" cy="${y}" r="${r}"/>` +
        `<circle class="flake" cx="${x}" cy="${y - H}" r="${r}"/>` +
        `</g>`,
    )
  }

  return out.join('')
}

function lights(): string {
  const colors = ['#d8434f', '#e8b84a', '#3f9d6b', '#e8b84a']
  const out: string[] = []
  const count = 22

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const x = Math.round(t * W)
    // The wire sags between pegs: four gentle swags across the top.
    const u = (t * 4) % 1
    const y = Math.round(6 + 4 * u * (1 - u) * 28)
    const color = colors[i % colors.length]
    const delay = (i % 4) * 2

    out.push(
      `<circle class="bulb" cx="${x}" cy="${y + 7}" r="6" fill="${color}" style="animation-delay:-${delay}s"/>`,
    )
  }

  return out.join('')
}

function wire(): string {
  const parts: string[] = ['M0 6']
  const swag = W / 4

  for (let i = 0; i < 4; i++) {
    const x0 = i * swag

    parts.push(`Q${x0 + swag / 2} 62 ${x0 + swag} 6`)
  }

  return `<path class="wire" d="${parts.join(' ')}" fill="none" stroke-width="2"/>`
}

// One reindeer, facing right, its body centered near x 0.
function deer(x: number, hasRedNose: boolean): string {
  const nose = hasRedNose ? `<circle cx="37" cy="9" r="3.2" fill="#e0353f"/>` : ''

  return (
    `<g transform="translate(${x} 0)">` +
    `<ellipse class="deer" cx="0" cy="30" rx="20" ry="8"/>` +
    `<path class="deer" d="M12 28 L22 10 L36 8 L36 14 L26 16 L20 32 Z"/>` +
    `<path class="deerline" d="M-14 34 L-24 50 M-8 36 L-12 52 M10 36 L18 50 M16 34 L28 46" fill="none" stroke-width="3" stroke-linecap="round"/>` +
    `<path class="deerline" d="M24 10 L20 -4 M22 3 L14 -2 M22 3 L28 -4" fill="none" stroke-width="2" stroke-linecap="round"/>` +
    `<path class="deer" d="M-20 28 L-27 22 L-19 25 Z"/>` +
    nose +
    `</g>`
  )
}

// Santa's sleigh and two reindeer. It rests in the upper right, and crosses slowly.
function santa(): string {
  return (
    `<g transform="translate(0 170)">` +
    `<g class="fly" transform="translate(1180 0)">` +
    `<g class="bob">` +
    `<path class="rein" d="M84 26 L150 28 M84 26 L222 28" fill="none" stroke-width="1.5"/>` +
    deer(150, false) +
    deer(222, true) +
    `<circle class="sack" cx="20" cy="20" r="14"/>` +
    `<circle cx="48" cy="20" r="13" fill="#c62f3b"/>` +
    `<circle cx="54" cy="3" r="7" fill="#f1c9a5"/>` +
    `<path d="M47 1 Q52 -12 64 -9 L60 2 Z" fill="#c62f3b"/>` +
    `<circle cx="65" cy="-9" r="3" fill="#ffffff"/>` +
    `<path d="M49 6 Q55 16 61 5 Z" fill="#ffffff"/>` +
    `<path class="sleigh" d="M0 24 Q0 46 20 46 H72 Q86 46 86 32 V20 H68 V32 H20 Q12 32 12 22 Z"/>` +
    `<path class="runner" d="M-6 56 H80 Q94 56 94 44 M18 46 V56 M66 46 V56" fill="none" stroke-width="3" stroke-linecap="round"/>` +
    `</g>` +
    `</g>` +
    `</g>`
  )
}

// An original two-ball snowman in a knit hat and scarf, walking along the snow.
// Feet are at (0, 0) in its own drawing; it faces right.
function snowman(): string {
  return (
    `<g transform="translate(360 856) scale(1.2)">` +
    `<g class="walk">` +
    `<g class="hop">` +
    `<ellipse class="foot footA" cx="-12" cy="-3" rx="11" ry="5"/>` +
    `<ellipse class="foot footB" cx="14" cy="-3" rx="11" ry="5"/>` +
    `<circle class="snowbody" cx="0" cy="-34" r="32" stroke-width="2"/>` +
    `<circle class="snowbody" cx="2" cy="-88" r="24" stroke-width="2"/>` +
    `<path class="stick" d="M-26 -50 L-52 -66 M-42 -60 L-46 -74 M26 -52 L54 -70 M44 -64 L50 -78" fill="none" stroke-width="3" stroke-linecap="round"/>` +
    `<circle class="coal" cx="0" cy="-44" r="3"/>` +
    `<circle class="coal" cx="0" cy="-30" r="3"/>` +
    `<circle class="coal" cx="0" cy="-16" r="3"/>` +
    `<path d="M-20 -66 Q2 -58 24 -68 L24 -60 Q2 -50 -20 -58 Z" fill="#2f8a5f"/>` +
    `<path d="M-14 -62 L-22 -36 L-12 -36 L-6 -60 Z" fill="#2f8a5f"/>` +
    `<path d="M-15 -100 Q2 -134 22 -102 Z" fill="#c62f3b"/>` +
    `<rect x="-17" y="-104" width="40" height="7" rx="3" fill="#e9e3d6"/>` +
    `<circle cx="5" cy="-122" r="6" fill="#f6f2ec"/>` +
    `<circle class="coal" cx="-2" cy="-92" r="2.6"/>` +
    `<circle class="coal" cx="11" cy="-92" r="2.6"/>` +
    `<path d="M14 -86 L36 -82 L14 -80 Z" fill="#e47a2e"/>` +
    `<path class="smile" d="M-3 -77 Q6 -71 14 -77" fill="none" stroke-width="2" stroke-linecap="round"/>` +
    `</g>` +
    `</g>` +
    `</g>`
  )
}

// A decorated fir standing on the snow path: star, gold garland, baubles.
function tree(x: number, y: number, size: number): string {
  const baubles: Array<[number, number, string]> = [
    [-48, -30, '#d8434f'], [-12, -24, '#e8b84a'], [30, -34, '#4f8fc0'], [56, -26, '#d8434f'],
    [-34, -82, '#4f8fc0'], [6, -78, '#d8434f'], [36, -86, '#e8b84a'],
    [-18, -130, '#e8b84a'], [18, -134, '#d8434f'],
  ]
  const balls = baubles
    .map(([bx, by, color], i) =>
      `<circle class="bauble" cx="${bx}" cy="${by}" r="5.5" fill="${color}" style="animation-delay:-${(i % 3) * 3}s"/>`,
    )
    .join('')

  return (
    `<g transform="translate(${x} ${y}) scale(${size})">` +
    `<rect x="-9" y="-18" width="18" height="18" fill="#6b4a2f"/>` +
    `<path class="pine" d="M-80 -18 L0 -100 L80 -18 Z"/>` +
    `<path class="pine" d="M-62 -70 L0 -145 L62 -70 Z"/>` +
    `<path class="pine" d="M-44 -120 L0 -190 L44 -120 Z"/>` +
    `<path class="garland" d="M-60 -40 Q0 -18 60 -46 M-44 -92 Q0 -72 46 -98 M-28 -140 Q0 -126 28 -146" fill="none" stroke-width="3" stroke-linecap="round"/>` +
    balls +
    `<path class="star" d="M0 -214 L6 -202 L19 -201 L9 -192 L12 -179 L0 -186 L-12 -179 L-9 -192 L-19 -201 L-6 -202 Z"/>` +
    `</g>`
  )
}

export const snowScene = (count: number): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
  `<style>` +
  `.sky{fill:#f1ece4}` +
  `.flake{fill:#8fa9b8}` +
  `.wire{stroke:#5d6a62}` +
  `.hill{fill:#e4ded3}` +
  `.pine{fill:#2f6b4f}` +
  `@media (prefers-color-scheme: dark){` +
  `.sky{fill:#10201a}` +
  `.flake{fill:#f4f1ea}` +
  `.wire{stroke:#3a4a42}` +
  `.hill{fill:#18291f}` +
  `.pine{fill:#1f4a35}` +
  `}` +
  `.deer{fill:#7a4b2a}.deerline{stroke:#7a4b2a}.rein{stroke:#7a4b2a}` +
  `.sack{fill:#2f6b4f}.sleigh{fill:#9c2230}.runner{stroke:#b8860b}` +
  `@media (prefers-color-scheme: dark){` +
  `.deer{fill:#c49a6c}.deerline{stroke:#c49a6c}.rein{stroke:#c49a6c}` +
  `.sack{fill:#3f9d6b}.sleigh{fill:#c62f3b}.runner{stroke:#e8b84a}` +
  `}` +
  `.snowbody{fill:#ffffff;stroke:#a9bcc6}.foot{fill:#ffffff;stroke:#a9bcc6;stroke-width:1.5}` +
  `.stick{stroke:#6b4a2f}.coal{fill:#2b2a28}.smile{stroke:#2b2a28}` +
  `@media (prefers-color-scheme: dark){` +
  `.snowbody{fill:#eef2f0;stroke:#c9d4cf}.foot{fill:#eef2f0;stroke:#c9d4cf}` +
  `.stick{stroke:#a07a55}` +
  `}` +
  `.garland{stroke:#d4a53c}.star{fill:#e8b84a}` +
  `.bauble{opacity:.9;animation:glow 9s ease-in-out infinite}` +
  `.walk{animation:walk 110s linear infinite}` +
  `.hop{animation:hop 1.6s ease-in-out infinite}` +
  `.footA{animation:stepA 1.6s ease-in-out infinite}` +
  `.footB{animation:stepB 1.6s ease-in-out infinite}` +
  `@keyframes walk{from{transform:translateX(-520px)}to{transform:translateX(1420px)}}` +
  `@keyframes hop{0%{transform:translateY(0)}25%{transform:translateY(-4px)}50%{transform:translateY(0)}75%{transform:translateY(-4px)}100%{transform:translateY(0)}}` +
  `@keyframes stepA{0%{transform:translateY(0)}25%{transform:translateY(-5px)}50%{transform:translateY(0)}100%{transform:translateY(0)}}` +
  `@keyframes stepB{0%{transform:translateY(0)}50%{transform:translateY(0)}75%{transform:translateY(-5px)}100%{transform:translateY(0)}}` +
  `.fly{animation:fly 75s linear infinite}` +
  `.bob{animation:bob 6s ease-in-out infinite}` +
  `@keyframes fly{from{transform:translate(-420px,90px)}to{transform:translate(1900px,-60px)}}` +
  `@keyframes bob{0%{transform:translateY(-7px)}50%{transform:translateY(7px)}100%{transform:translateY(-7px)}}` +
  `.fall{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}` +
  `.bulb{opacity:.85;animation:glow 8s ease-in-out infinite}` +
  `@keyframes fall{from{transform:translateY(0)}to{transform:translateY(${H}px)}}` +
  `@keyframes glow{0%{opacity:.55}50%{opacity:.95}100%{opacity:.55}}` +
  `</style>` +
  `<rect class="sky" x="0" y="0" width="${W}" height="${H}"/>` +
  `<path class="hill" d="M0 930 Q260 860 520 925 T1040 915 T1600 900 V1000 H0 Z"/>` +
  `<path class="hill" d="M0 858 Q400 836 800 854 T1600 846 V872 Q1200 884 800 872 T0 874 Z"/>` +
  tree(150, 862, 1) +
  tree(1480, 856, 0.85) +
  santa() +
  snowman() +
  flakes(count) +
  wire() +
  lights() +
  `</svg>`
