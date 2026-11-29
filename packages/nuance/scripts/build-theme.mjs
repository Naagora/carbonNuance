/**
 * Gera o tema da Nuance a partir das variáveis do Figma.
 *
 * Entrada:
 *   tokens/figma-brand.tsv  – coleção "Brand primitives" (exportada do Figma)
 *   tokens/figma-theme.tsv  – coleção "Theme" nos modos White, Gray 10, Gray 90 e Gray 100
 * Base:
 *   @carbon/themes – temas oficiais white, g10, g90 e g100 (e tokens de componente)
 * Saída:
 *   src/theme/_overrides.generated.scss – só os tokens cujo valor no Figma difere do Carbon
 *   src/theme/tokens.generated.ts       – valores resolvidos, usados nos testes
 *   tokens/theme-report.md              – o que foi sobrescrito e o que ficou de fora
 *
 * Uso: node scripts/build-theme.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as carbonThemes from '@carbon/themes';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MODES = ['white', 'g10', 'g90', 'g100'];
const MODE_LABEL = { white: 'White', g10: 'Gray 10', g90: 'Gray 90', g100: 'Gray 100' };
const COMPONENT_TOKEN_KEYS = {
  white: ['whiteTheme', 'white'],
  g10: ['g10'],
  g90: ['g90'],
  g100: ['g100'],
};

/** Tokens que não existem no Carbon e são próprios do tema da Nuance. */
const NUANCE_TOKENS = new Set(['logo-primary', 'logo-accent']);

function readTsv(file) {
  return fs
    .readFileSync(path.join(root, file), 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.trim() && !line.startsWith('#'))
    .map((line) => line.split('\t'));
}

// ---------------------------------------------------------------------------
// Cores
// ---------------------------------------------------------------------------

function toRgba(value) {
  if (typeof value !== 'string') return null;
  const v = value.trim().toLowerCase();
  let m = v.match(/^#([0-9a-f]{3})$/);
  if (m) {
    const [r, g, b] = m[1].split('').map((c) => parseInt(c + c, 16));
    return { r, g, b, a: 1 };
  }
  m = v.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/);
  if (m) {
    const n = parseInt(m[1], 16);
    return {
      r: (n >> 16) & 255,
      g: (n >> 8) & 255,
      b: n & 255,
      a: m[2] ? parseInt(m[2], 16) / 255 : 1,
    };
  }
  m = v.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/);
  if (m) {
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  }
  if (v === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  return null;
}

function sameColor(a, b) {
  const x = toRgba(a);
  const y = toRgba(b);
  if (!x || !y) return false;
  // Cores totalmente transparentes são iguais, seja qual for o RGB.
  if (x.a === 0 && y.a === 0) return true;
  // RGB exato. O alfa do Figma vem em 8 bits (#rrggbbaa); a tolerância é de 1/255.
  return x.r === y.r && x.g === y.g && x.b === y.b && Math.abs(x.a - y.a) <= 1 / 255;
}

// ---------------------------------------------------------------------------
// Figma
// ---------------------------------------------------------------------------

const brand = new Map(); // gray-100 -> { hex, cssVar }
for (const [, hex, codeSyntax] of readTsv('tokens/figma-brand.tsv')) {
  const name = codeSyntax.match(/--brand-([a-z0-9-]+)/)[1];
  brand.set(name, { hex: hex.toLowerCase(), cssVar: `--brand-${name}` });
}

function slug(text) {
  return text.trim().toLowerCase().replace(/\s+/g, '-');
}

/** Nome do token do Carbon a partir do caminho da variável no Figma. */
/**
 * Variáveis cujo nome no Figma difere do nome do token no Carbon só na ordem ou
 * na grafia. O mapeamento aparece no relatório para conferência.
 */
const NAME_ALIASES = {
  'notification-info-background': 'notification-background-info',
  'notification-success-background': 'notification-background-success',
  'notification-error-background': 'notification-background-error',
  'notification-warning-background': 'notification-background-warning',
  'support-undefined': 'support-caution-undefined',
  'status-yellow-stroke': 'status-yellow-outline',
  'status-orange-stroke': 'status-orange-outline',
};
const aliasUsed = [];

function carbonName(figmaPath) {
  const parts = figmaPath.split('/');
  const leaf = parts[parts.length - 1].trim();
  let name;
  if (parts[0] === 'Tag' && parts.length === 3) {
    // Tag/Blue/tag-background -> tag-background-blue
    // Tag/Blue/tag-border-operational -> tag-border-blue (borda da tag operacional no Carbon)
    name = `${slug(leaf).replace(/^tag-border-operational$/, 'tag-border')}-${slug(parts[1])}`;
  } else {
    name = slug(leaf).replace(/^text--/, 'text-');
  }
  if (NAME_ALIASES[name]) {
    aliasUsed.push([figmaPath, NAME_ALIASES[name]]);
    return NAME_ALIASES[name];
  }
  if (/^Tag\/.+\/tag-border-operational$/.test(figmaPath)) aliasUsed.push([figmaPath, name]);
  return name;
}

function resolveFigma(value) {
  if (value.startsWith('b:')) {
    const b = brand.get(value.slice(2));
    if (!b) throw new Error(`Variável de marca desconhecida: ${value}`);
    return { hex: b.hex, css: `var(${b.cssVar}, ${b.hex})`, brand: value.slice(2) };
  }
  return { hex: value.toLowerCase(), css: value.toLowerCase(), brand: null };
}

const figma = readTsv('tokens/figma-theme.tsv').map(([figmaPath, ...values]) => ({
  figmaPath,
  token: carbonName(figmaPath),
  values: Object.fromEntries(MODES.map((mode, i) => [mode, resolveFigma(values[i])])),
}));

// ---------------------------------------------------------------------------
// Carbon
// ---------------------------------------------------------------------------

const { formatTokenName } = carbonThemes;

function themeMap(mode) {
  const map = new Map();
  for (const [key, value] of Object.entries(carbonThemes[mode])) {
    if (typeof value === 'string' && toRgba(value)) map.set(formatTokenName(key), value);
  }
  return map;
}

function componentMap(mode) {
  const map = new Map();
  const groups = [
    carbonThemes.buttonTokens,
    carbonThemes.notificationTokens,
    carbonThemes.tagTokens,
    carbonThemes.statusTokens,
    carbonThemes.contentSwitcherTokens,
  ].filter(Boolean);
  for (const group of groups) {
    for (const [key, byTheme] of Object.entries(group)) {
      if (!byTheme || typeof byTheme !== 'object') continue;
      const k = COMPONENT_TOKEN_KEYS[mode].find((name) => name in byTheme);
      if (k && toRgba(byTheme[k])) map.set(formatTokenName(key), byTheme[k]);
    }
  }
  return map;
}

const carbon = Object.fromEntries(
  MODES.map((mode) => [mode, new Map([...themeMap(mode), ...componentMap(mode)])])
);

// ---------------------------------------------------------------------------
// Diferenças
// ---------------------------------------------------------------------------

const overrides = Object.fromEntries(MODES.map((m) => [m, []]));
const unmatched = [];
const equalCount = Object.fromEntries(MODES.map((m) => [m, 0]));
const resolved = {};

for (const entry of figma) {
  const isNuance = NUANCE_TOKENS.has(entry.token);
  const known = isNuance || MODES.every((m) => carbon[m].has(entry.token));
  if (!known) {
    unmatched.push(entry);
    continue;
  }
  resolved[entry.token] = Object.fromEntries(MODES.map((m) => [m, entry.values[m].hex]));
  for (const mode of MODES) {
    const fig = entry.values[mode];
    const base = carbon[mode].get(entry.token);
    if (!isNuance && sameColor(fig.hex, base)) {
      equalCount[mode]++;
      continue;
    }
    overrides[mode].push({ token: entry.token, figmaPath: entry.figmaPath, value: fig.css, carbon: base ?? '—' });
  }
}

const allCarbonTokens = new Set(MODES.flatMap((m) => [...carbon[m].keys()]));
const figmaTokens = new Set(figma.map((e) => e.token));
const notInFigma = [...allCarbonTokens].filter((t) => !figmaTokens.has(t)).sort();

// ---------------------------------------------------------------------------
// Saída
// ---------------------------------------------------------------------------

const header = `// Arquivo gerado por scripts/build-theme.mjs. Não edite à mão.
// Fonte: tokens/figma-theme.tsv e tokens/figma-brand.tsv (biblioteca Nuance | Carbon Design System).
// Base: temas oficiais do @carbon/themes. Só entram os tokens que diferem do Carbon.
`;

const brandBlock = [...brand.entries()]
  .map(([name, b]) => `  --brand-${name}: ${b.hex};`)
  .join('\n');

const selectors = {
  white: ':root,\n.cds--white',
  g10: '.cds--g10',
  g90: '.cds--g90',
  g100: '.cds--g100',
};

let scss = `${header}\n// Primitivas da marca (coleção Brand primitives, sintaxe var(--brand-...)).\n:root {\n${brandBlock}\n}\n`;
for (const mode of MODES) {
  scss += `\n// Tema ${MODE_LABEL[mode]}: ${overrides[mode].length} tokens sobrescritos.\n${selectors[mode]} {\n`;
  scss += overrides[mode].map((o) => `  --cds-${o.token}: ${o.value};`).join('\n');
  scss += '\n}\n';
}
fs.writeFileSync(path.join(root, 'src/theme/_overrides.generated.scss'), scss);

const ts = `// Arquivo gerado por scripts/build-theme.mjs. Não edite à mão.
/** Valores do Figma (hex) por tema, para os tokens que existem no Carbon ou no tema da Nuance. */
export const figmaThemeTokens: Record<string, Record<'white' | 'g10' | 'g90' | 'g100', string>> = ${JSON.stringify(resolved, null, 2)};

/** Primitivas da marca. */
export const brandPrimitives: Record<string, string> = ${JSON.stringify(
  Object.fromEntries([...brand.entries()].map(([k, v]) => [k, v.hex])),
  null,
  2
)};
`;
fs.writeFileSync(path.join(root, 'src/theme/tokens.generated.ts'), ts);

let report = `# Relatório do tema da Nuance

Gerado por \`scripts/build-theme.mjs\` a partir de \`tokens/figma-theme.tsv\` (${figma.length} variáveis de cor) e dos temas oficiais do \`@carbon/themes\`.

| Tema | Sobrescritos | Iguais ao Carbon |
|---|---|---|
${MODES.map((m) => `| ${MODE_LABEL[m]} | ${overrides[m].length} | ${equalCount[m]} |`).join('\n')}

## Variáveis do Figma mapeadas por nome (conferir)

O nome no Figma difere do nome do token no Carbon só na ordem ou na grafia:

${aliasUsed.map(([f, c]) => `- \`${f}\` → \`${c}\``).join('\n')}

## Variáveis do Figma sem token correspondente no Carbon (não aplicadas)

${unmatched.length ? unmatched.map((e) => `- \`${e.figmaPath}\` → \`${e.token}\``).join('\n') : 'Nenhuma.'}

## Tokens do Carbon sem variável no Figma (ficam com o valor oficial do Carbon)

${notInFigma.length ? notInFigma.map((t) => `\`${t}\``).join(', ') : 'Nenhum.'}

## Sobrescritas por tema

${MODES.map(
  (m) => `### ${MODE_LABEL[m]}\n\n| Token | Figma | Carbon |\n|---|---|---|\n${overrides[m]
    .map((o) => `| \`${o.token}\` | \`${o.value}\` | \`${o.carbon}\` |`)
    .join('\n')}`
).join('\n\n')}
`;
fs.writeFileSync(path.join(root, 'tokens/theme-report.md'), report);

console.log(
  `Tema gerado. Sobrescritos: ${MODES.map((m) => `${m}=${overrides[m].length}`).join(', ')}. ` +
    `Sem correspondência no Carbon: ${unmatched.length}.`
);
