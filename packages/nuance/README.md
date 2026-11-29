# @naagora/design-system

Design system da Nuance: **Carbon Design System completo** (`@carbon/react`), com o **tema da Nuance** gerado das variáveis do Figma e o **navigation rail** da HT-007.

- **Carbon completo.** Todos os componentes do `@carbon/react` são reexportados, e o CSS do Carbon vem junto.
- **Tema da Nuance.** Parte dos temas oficiais `white`, `g10`, `g90` e `g100` e só sobrescreve os tokens cujo valor no Figma é diferente.
- **`NavigationRail`.** Navegação lateral (compacto 64 px / expandido 280 px) e barra inferior abaixo de 672 px, conforme a [HT-007](docs/HT-007-navigation-rail.md).
- **Ícones.** Vêm só de `@carbon/icons-react`, reexportados em `@naagora/design-system/icons`.
- **Fontes.** IBM Plex Sans (300, 400, 400 itálico, 600) e IBM Plex Mono 400 ficam embutidas no CSS, sem depender da CDN da IBM.
- **Formato.** Só ESM, com o CSS incluído. React e React DOM são `peerDependencies`.

O resultado de cada CA, com a prova, está em [docs/CA-HT-007.md](docs/CA-HT-007.md).

---

## Uso

```bash
npm install @naagora/design-system react react-dom
```

```tsx
import { NavigationRail, NuanceTheme, Button } from '@naagora/design-system';
import { Home, Hospital, AirlineManageGates, List, Credentials, Menu } from '@naagora/design-system/icons';

const destinos = [
  { id: 'inicio', label: 'Início', href: '/inicio', renderIcon: ({ size }) => <Home size={size} />, mobile: { placement: 'menu' } },
  { id: 'estabelecimentos', label: 'Estabelecimentos', href: '/estabelecimentos', disabled: true, renderIcon: ({ size }) => <Hospital size={size} />, mobile: { placement: 'menu' } },
  { id: 'medicos', label: 'Médicos', href: '/medicos', disabled: true, renderIcon: ({ size }) => <AirlineManageGates size={size} />, mobile: { placement: 'menu' } },
  { id: 'listas', label: 'Listas', href: '/listas', disabled: true, renderIcon: ({ size }) => <List size={size} />, mobile: { placement: 'bar' } },
  { id: 'contatos', label: 'Contatos Nuance', href: '/contatos', disabled: true, renderIcon: ({ size }) => <Credentials size={size} />, mobile: { placement: 'bar', label: 'Contatos' } },
];

<NuanceTheme theme="white">
  <NavigationRail
    items={destinos}
    activeId={secaoDaRotaAtual}
    expanded={expanded}
    onExpandedChange={setExpanded}
    userName={usuario.nome}
    avatar={{ src: usuario.foto }}
    mobileMenu={{ label: 'Menu', renderIcon: ({ size }) => <Menu size={size} /> }}
    renderProfileMenu={({ close }) => <MenuDoUsuario onClose={close} />}
  />
</NuanceTheme>
```

O `import` do pacote já carrega o CSS. Para importar o CSS à parte, use `import '@naagora/design-system/styles.css'`.

### Regras de uso da HT-007

- **Lista de destinos (RT 18).** Fica na aplicação, num único lugar. Cada HU de seção ativa o clique do seu destino trocando `disabled` para `false`, sem mudar o componente. A [configuração de referência](playground/destinations.tsx) segue a ordem da HU004.
- **Seleção (RT 15).** Passe em `activeId` a seção da rota atual. As telas internas usam o id da seção, por exemplo `/estabelecimentos/123` → `estabelecimentos`.
- **Modo da sessão (RT 10 e RT 11).** Use `const [expanded, setExpanded] = useSessionRailMode(idDaSessao)`. O rail começa expandido a cada login, porque cada login tem outro id. O modo se mantém ao navegar, ao recarregar e em outras abas da mesma sessão.
- **Onde o rail aparece (RT 02).** A aplicação não renderiza o rail na troca da senha inicial nem no complemento do cadastro. O rail tem a altura da tela (`100dvh`); para mudar, use a variável CSS `--nuance-rail-height`.
- **Barra mobile (RT 19).** Abaixo de 672 px, o rail vira a barra. Os destinos com `mobile.placement = 'bar'` ficam na barra, e os demais vão para o item Menu. A aplicação posiciona a barra no rodapé da tela, por exemplo com `position: fixed; bottom: 0`.
- **Roteador de SPA.** Use `linkAs={Link}` (o componente precisa repassar `ref`) ou `onNavigate={(item, e) => { e.preventDefault(); navigate(item.href) }}`.

### API do `NavigationRail`

| Prop | Tipo | Regra |
|---|---|---|
| `items` | `NavigationRailItem[]` | RT 18: `{ id, label, href?, disabled?, renderIcon({ size, active, expanded }), mobile? }` |
| `activeId` / `defaultActiveId` | `string` | RT 15 |
| `expanded` / `defaultExpanded` / `onExpandedChange` | `boolean` | RT 10. Padrão: expandido |
| `onNavigate` | `(item, event) => void` | Clique num destino com clique |
| `linkAs` | `ElementType` | Componente de link do roteador |
| `brand` | `{ compact, expanded }` | Padrão: `NuanceLogo` (símbolo e horizontal) |
| `userName` / `avatar.src` | `string` | RT 12: iniciais do primeiro e do último nome quando não há foto |
| `renderProfileMenu` / `profileMenuOpen` / `onProfileMenuOpenChange` / `onProfileClick` | | RT 12 e HU003: o rail fecha o menu ao clicar fora, no segundo clique e com Esc |
| `mobileMenu` / `profileLabel` | | RT 19: item Menu e rótulo "Perfil" da barra |
| `ariaLabel` / `toggleLabel` / `profileAriaLabel` | `string` | RT 17. Padrões: "Navegação principal" e "Alternar navegação" |
| `forceLayout` / `defaultMobileMenuOpen` / `mobileBreakpoint` | | Só para o playground e para testes. A HT fixa 672 px |

Outras exportações: `NuanceTheme`, `NUANCE_THEMES`, `NuanceLogo`, `useSessionRailMode`, `getInitials` e todo o `@carbon/react`.

---

## Estrutura

```
packages/nuance/
├─ docs/                     HT-007, HUs relacionadas e resultado dos CAs (CA-HT-007.md)
├─ tokens/
│  ├─ figma-theme.tsv        coleção "Theme" do Figma (4 modos), exportada só para leitura
│  ├─ figma-brand.tsv        coleção "Brand primitives"
│  ├─ figma-logo-assets/     vetores do componente "Logo" baixados do Figma
│  └─ theme-report.md        o que foi sobrescrito, o que foi mapeado e o que ficou de fora
├─ scripts/build-theme.mjs   compara o Figma com @carbon/themes e gera o tema
├─ src/
│  ├─ index.ts               reexporta @carbon/react e os componentes da Nuance
│  ├─ icons.ts               reexporta @carbon/icons-react
│  ├─ styles/index.scss      Carbon + tema + rail
│  ├─ fonts/                 IBM Plex (Latin1) e licença SIL OFL
│  ├─ theme/                 _overrides.generated.scss, tokens.generated.ts e NuanceTheme
│  ├─ brand/NuanceLogo.tsx   logo com as cores pelos tokens logo-primary e logo-accent (RT 20)
│  └─ components/NavigationRail/
├─ playground/               quadro de avaliação (Figma 11362:1514) e simulação da plataforma
├─ test/                     testes de componente (Vitest)
├─ e2e/                      testes em navegador (Playwright) e evidence/ com os prints
└─ examples/
   ├─ consumer/              projeto externo que instala o .tgz
   └─ figma-code-layer/      exemplo de code layer
```

## Como o tema é montado

1. **Exportação do Figma.** As coleções `Theme` e `Brand primitives` da biblioteca *Nuance | Carbon Design System* foram exportadas para `tokens/*.tsv`, só para leitura, com os aliases resolvidos. O valor que vem de uma primitiva da marca fica como `b:<nome>`.
2. **Comparação.** O `node scripts/build-theme.mjs` compara cada token, em cada modo, com o `@carbon/themes` (temas e tokens de componente). A cor tem de ser idêntica, com tolerância só no arredondamento do alfa.
3. **Geração.** O script grava em `src/theme/_overrides.generated.scss` só as diferenças, por tema (`:root`/`.cds--white`, `.cds--g10`, `.cds--g90` e `.cds--g100`). As primitivas da marca viram `--brand-*`, e os tokens que usam primitivas viram `var(--brand-…, #hex)`.
4. **Tokens próprios da Nuance.** `--cds-logo-primary` e `--cds-logo-accent` (RT 20).
5. **Relatório.** O `tokens/theme-report.md` lista as variáveis mapeadas por nome (por exemplo, `notification-info-background` → `notification-background-info`) e as que não têm token no Carbon e por isso não foram aplicadas.

Para atualizar o tema depois de mudar o Figma: exporte de novo os `.tsv` e rode `yarn build:theme`.

## Comandos

Os comandos rodam dentro de `packages/nuance`, com o Yarn do monorepo (`node ../../.yarn/releases/yarn-4.10.3.cjs <comando>`, ou `yarn <comando>` com o Corepack ativo).

| Comando | O que faz |
|---|---|
| `yarn dev` | Playground em http://localhost:5178. A página `/` tem o quadro de avaliação, com seletor de tema; `/?view=app` tem a simulação da plataforma |
| `yarn test` | Testes de componente (Vitest) |
| `yarn test:e2e` | Testes em navegador (Playwright com o Edge da máquina; em CI, `PW_CHANNEL=chromium`) |
| `yarn build:theme` | Gera o tema a partir de `tokens/` |
| `yarn build` | Tema, `dist/` (ESM, CSS e tipos) |
| `yarn pack --out naagora-design-system-%v.tgz` | Gera o pacote, trocando `workspace:^` pelas versões reais |

**Primeira vez no monorepo:**

```bash
yarn install
yarn workspace typescript-config-carbon run build
yarn workspaces foreach -Rp --topological-dev --from @naagora/design-system --exclude @naagora/design-system --exclude typescript-config-carbon run build
```

Os pacotes `@carbon/*` deste monorepo são ligados ao workspace. Por isso o `@naagora/design-system` usa o Carbon do próprio fork, que precisa ser compilado uma vez.

## Teste como consumidor externo

```bash
yarn build
yarn pack --out ../../../naagora-design-system-%v.tgz   # C:\dev\naagora-design-system-0.1.0.tgz
# copie examples/consumer para fora do monorepo (ex.: C:\dev\nuance-consumer)
npm install && npm run build && npm run preview          # http://localhost:5190
```

O consumidor instala o `.tgz` e baixa o `@carbon/react` do npm público. Ele roda com React 18.3. Ver [examples/consumer](examples/consumer).

---

## Publicação no registro npm privado do Figma

> **Atenção, verificado na documentação do Figma em 29/11/2026.**
> - **Make kits.** O registro privado do Figma é documentado para **Figma Make e Make kits**. Os pacotes ficam disponíveis "para qualquer arquivo do Figma Make da organização".
> - **Code layers.** Para **code layers no Figma Design**, a documentação diz que um repositório pode usar pacotes públicos do npm, mas que *pacotes privados de um registro que exige login não são suportados* ([Use Git with Figma Make and code layers](https://help.figma.com/hc/en-us/articles/44220165255063)). Não achamos nenhuma página que diga que o registro do Figma funciona em code layers.
> - **Plano Professional.** As páginas do Figma se contradizem. [Uma](https://help.figma.com/hc/en-us/articles/43602872461079) lista o plano Professional; [outra](https://help.figma.com/hc/en-us/articles/35946832653975) exige Organization, Government ou Enterprise para publicar pacote privado. Confirme na conta da equipe se a opção existe.

### 1. Admin: criar o escopo e copiar o trecho do `.npmrc`

O caminho abaixo vem da documentação. Só um **admin da organização** gerencia os escopos.

1. Abra o **navegador de arquivos** do Figma e clique em **Admin** na barra lateral.
2. Clique em **Resources** e, no topo da página, em **npm registry**.
3. Para um escopo novo, clique em **Manage scopes** (canto superior direito) e digite o nome do escopo.
   - O escopo privado não pode coincidir com um escopo público do npm. O Figma dá o exemplo `@astra-private` quando `@astra` já é público.
   - Se `@naagora` existir no npm público, use outro escopo e mude o `name` do `package.json`.
4. Clique em **Next** e copie o trecho de código.
5. Para um escopo que já existe, clique em **View configuration**. Cada visualização gera um token de acesso novo.

O formato do trecho (URL do registro e token) não é publicado. Ele só aparece nessa tela.

### 2. Dev: publicar

Qualquer pessoa que edita o código e publica pacotes faz estes passos.

```powershell
cd C:\dev\carbonNuance\packages\nuance
# cole o trecho copiado do Figma em packages\nuance\.npmrc (está no .gitignore; não faça commit)
node ..\..\.yarn\releases\yarn-4.10.3.cjs run build
node ..\..\.yarn\releases\yarn-4.10.3.cjs pack --out naagora-design-system-%v.tgz
npm publish .\naagora-design-system-0.1.0.tgz --userconfig .\.npmrc
npm view @naagora/design-system version --userconfig .\.npmrc   # confere a versão publicada
```

- **Por que `--userconfig`.** Dentro do monorepo do Carbon, o npm trata `packages/nuance` como workspace e ignora o `.npmrc` da pasta. O `--userconfig` aponta para ele explicitamente.
- **Versão 0.1.0.** Foi publicada em 29/11/2026.

- **Por que publicar o `.tgz`.** O `.tgz` gerado pelo `yarn pack` já tem as versões reais das dependências (`@carbon/react ^1.121.0`, sem `workspace:`). Por isso a publicação é feita a partir dele com o `npm publish`, que lê o `.npmrc` da pasta.
- **Nova versão.** Para publicar uma nova versão, suba `version` no `package.json`.

### 3. Usar o pacote no Figma

- **Figma Make.** Em **Settings**, clique em **Create a kit**, depois em **Assemble your kit**, e escolha o `@naagora/design-system`. No prompt, use **Add context** › **Select a Make kit**. Também dá para pôr o pacote no `package.json` do arquivo do Make.
- **Code layer.** Não importe este repositório: o fork do Carbon tem cerca de 7,7 GB, e o limite da code layer é 3 GB para repositório e 1 GB para pasta. Use o projeto mínimo [examples/figma-code-layer](examples/figma-code-layer), com cerca de 340 KB sem o `node_modules`. Ele traz o pacote embutido em `vendor/` (`file:./vendor/naagora-design-system-0.1.0.tgz`), porque a code layer não aceita registro privado com login. As dependências públicas, como `@carbon/react`, vêm do npm.
  1. Copie a pasta para fora do monorepo e ponha o `.tgz` em `vendor/`.
  2. Rode `npm install` e `npm run build` para conferir.
  3. Crie a code layer a partir da pasta (upload) ou de um repositório pequeno só com ela.

## Limites conhecidos

- **Tamanho do CSS.** O `dist/styles.css` tem cerca de 1,36 MB (223 kB com gzip). Ele inclui o Carbon completo e as fontes embutidas.
- **Tokens sem correspondente no Carbon.** 30 variáveis do Figma não têm token no Carbon e não são aplicadas. São elas: `tag-icon-*`, tags laranja, amarela e de alto contraste, `notification-*-border`, `layer-background-00` e `ai-skeleton-element`. A lista está em `tokens/theme-report.md`.
- **Mapeamento por nome.** Algumas variáveis têm nome diferente no Carbon e foram mapeadas por nome, por exemplo `tag-border-operational` → `tag-border-<cor>`. Confira a lista no relatório.
- **Tokens só do Carbon.** Os tokens do Carbon sem variável no Figma, como `syntax-*` e alguns de chat, ficam com o valor oficial do Carbon.
