# HT-007 · Critérios de aceite técnicos: resultado

Situação de cada CA da HT-007 no pacote `@naagora/design-system` 0.1.0, com a prova.

**Como ler a prova**
- `test/…`: teste de componente (Vitest + jsdom). Rode com `yarn test`.
- `e2e/…`: teste em navegador real (Playwright + Microsoft Edge) contra o playground. Rode com `yarn test:e2e`.
- `e2e/evidence/…`: prints gerados pelos testes.
- As cores são comparadas com os valores exportados do Figma (`tokens/figma-theme.tsv`), e não com valores digitados no teste.

**Escopo da verificação**
Os CA 01, 08, 09, 11 e 17 dependem da aplicação: login, rotas e cadastro. Aqui eles são provados no componente e no hook `useSessionRailMode`, e exercitados numa simulação da plataforma (`?view=app` no playground). Por isso aparecem como **Atende (componente)**. Falta confirmá-los na aplicação real.

| CA | Situação | Prova |
|---|---|---|
| CA 01 · Rail depois do login; não aparece na troca da senha inicial nem no complemento do cadastro | Atende (componente) | `e2e/app.spec.ts` › CA 01: na simulação, o rail aparece em `/inicio` e some em `/troca-senha` e `/complemento`. Quem decide onde o rail aparece é a aplicação. |
| CA 02 · 64 px no compacto e 280 px no expandido | Atende | `e2e/board.spec.ts` › CA 02 mede 64 e 280 px. `e2e/evidence/quadro-modos-*.png` |
| CA 03 · Ordem Início, Estabelecimentos, Médicos, Listas e Contatos Nuance, com os ícones da RT 05 | Atende | `test/navigation-rail.test.tsx` › CA 03 confere a ordem e compara cada SVG com `Home`, `Hospital`, `AirlineManageGates`, `List` e `Credentials` do `@carbon/icons-react` |
| CA 04 · Perfil no rodapé em qualquer altura | Atende | `e2e/app.spec.ts` › CA 04: o perfil termina na borda inferior com 600, 982 e 1400 px de altura |
| CA 05 · Selecionado com `background-selected`, faixa de 3 px `border-interactive`, ícone e rótulo primários | Atende | `e2e/board.spec.ts` › CA 05 confere as cores calculadas nos 4 temas contra os valores do Figma. `test/…` › CA 05 confere a classe e o `aria-current` |
| CA 06 · Compacto: selecionado com 32 px e demais com 24 px | Atende | `test/…` › CA 06 (atributos) e `e2e/board.spec.ts` › CA 06 (caixa medida: 24, 24, 32, 24, 24) |
| CA 07 · Alternar mantém a página e o destino | Atende | `test/…` › CA 07 e `e2e/app.spec.ts` › CA 07: a URL não muda e o `aria-current` continua |
| CA 08 · Expandido a cada login; modo mantido entre páginas | Atende (componente) | `test/…` › CA 08 (hook por identificador de sessão) e `e2e/app.spec.ts` › CA 08 e CA 17: entrar, recolher, navegar, sair e entrar de novo |
| CA 09 · Telas internas mantêm o destino da seção | Atende (componente) | `test/…` › CA 09 e `e2e/app.spec.ts` › CA 09 (`/estabelecimentos/123`). A seleção vem da rota, que é da aplicação (RT 15) |
| CA 10 · Sem a tela principal entregue, o clique não muda a página | Atende | `test/…` › CA 10 (sem `href`, `preventDefault`, `onNavigate` não chamado) e `e2e/app.spec.ts` › CA 10 (a rota não muda; depois de ativar o destino na lista, muda) |
| CA 11 · Foto ou iniciais; muda depois de salvar o cadastro, sem novo login | Atende (componente) | `test/…` › CA 11 (iniciais do primeiro e do último nome, foto, troca sem remontar), `e2e/board.spec.ts` › CA 11 (32 px, redondo, tokens) e `e2e/app.spec.ts` › CA 11 e CA 12 (salvar o cadastro troca para "BC") |
| CA 12 · Perfil abre o menu do usuário | Atende (componente) | `test/…` › CA 12 (abre, fecha no segundo clique, ao clicar fora e com Esc) e `e2e/app.spec.ts` › CA 11 e CA 12. As opções do menu são da HU003 e ficam com a aplicação |
| CA 13 · Nome acessível no compacto, `aria-current="page"` e `aria-expanded` no botão | Atende | `test/…` › CA 13 |
| CA 14 · Sem clique: `aria-disabled="true"`, sem hover, alcançável pelo teclado | Atende | `test/…` › CA 14 e `e2e/board.spec.ts` › CA 14 e CA 18 (o fundo no hover continua transparente, o cursor é o padrão e o Tab chega ao item) |
| CA 15 · Tooltip no hover e no foco, no compacto | Atende | `test/…` › CA 15 (tooltip do Carbon ligado ao link) e `e2e/board.spec.ts` › CA 15 (aparece no hover e no foco, à direita). `e2e/evidence/ca15-tooltip.png` |
| CA 16 · Nome longo numa linha, com reticências | Atende | `e2e/board.spec.ts` › CA 16 (`nowrap`, `ellipsis`, 18 px de altura, texto transbordando). `e2e/evidence/ca16-nome-longo.png` |
| CA 17 · Recarregar na mesma sessão mantém o modo | Atende (componente) | `test/…` › CA 17 e `e2e/app.spec.ts` › CA 08 e CA 17 (`page.reload()`) |
| CA 18 · Hover, foco e pressionado com tokens; sem cores fixas | Atende | `e2e/board.spec.ts` › CA 14 e CA 18 (`background-hover`, `background-active`, `background-selected-hover` e foco de 2 px com `focus`) e `test/…` › CA 18 (nenhuma cor fixa em `src/components` e `src/brand`) |
| CA 19 · Ícones do pacote oficial, iguais aos da RT 05 | Atende | `test/…` › CA 19 e CA 03 |
| CA 20 · Sem nome de seção no código; mudar a lista não muda o componente | Atende | `test/…` › CA 20 (procura os nomes no código do componente; acrescenta um destino só pela lista) e `e2e/app.spec.ts` › CA 10 (ativa um destino pela configuração) |
| CA 21 · Abaixo de 672 px: Menu, Listas, Contatos e Perfil; a partir de 672 px, rail | Atende | `test/…` › CA 21 e `e2e/app.spec.ts` › CA 21 (671 px dá barra, 672 px dá rail). `e2e/evidence/ca21-671px.png` e `ca21-22-mobile.png` |
| CA 22 · O Menu reúne Início, Estabelecimentos e Médicos, nesta ordem | Atende | `test/…` › CA 22 e `e2e/app.spec.ts` › CA 22 e CA 23. `e2e/evidence/ca22-menu-aberto-360px.png` |
| CA 23 · Na barra, o Perfil abre o menu do usuário | Atende | `test/…` › CA 23 e `e2e/app.spec.ts` › CA 22 e CA 23. `e2e/evidence/ca23-perfil-mobile.png` |
| CA 24 · `side-panel--open` no compacto e `side-panel--close` no expandido | Atende | `test/…` › CA 24 (SVG igual a `SidePanelOpen` e `SidePanelClose`; botão secundário, pequeno, só ícone) e `e2e/board.spec.ts` › CA 24 (32 × 32 px, no topo, sobre a borda) |
| CA 25 · Logo: Gray 100 nos temas claros, Logo addon nos escuros, Blue 60 nas partes azuis | Atende | `test/…` › CA 25 (valores do Figma) e `e2e/board.spec.ts` › CA 25 (`fill` calculado nos 4 temas). `e2e/evidence/ca25-logo-temas.png` |

## Observações

- **Botão de alternar no compacto.** No Figma, ele fica a −31 px da borda no compacto e a −32 px no expandido. No código, fica sobre a borda de 1 px nos dois modos, com diferença de até 1 px. O teste aceita essa diferença.
- **Altura da barra mobile.** As medidas de 65 px de altura e itens com 90 px (360 px de tela) e 80 px (320 px de tela) vêm das variantes `Layout=Mobile` do Figma.
- **Abertura do Menu mobile.** O Menu abre como uma lista empilhada logo acima da barra. Segue o exemplo do quadro do Figma, aprovado em 29/11/2026, porque ainda não há protótipo mobile.
- **Menu do usuário.** O rail oferece o espaço (`renderProfileMenu`) e cuida de abrir e fechar. O conteúdo, Meu cadastro e Sair (HU003-PLT-02), é da aplicação. O playground tem um exemplo.
