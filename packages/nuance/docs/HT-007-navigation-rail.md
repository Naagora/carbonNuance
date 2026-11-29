# HT-007 – Estrutura e comportamento do navigation rail

Item 7 do roadmap · Status: Pronta · Atualizada em 28/11/2026

## Objetivo
Especificar o navigation rail para o front-end criar. É a navegação lateral persistente da plataforma, um componente novo que não existe no Carbon. A HT reúne a estrutura, as medidas, os estados, as interações, a acessibilidade, o uso em React e a versão mobile da navegação. Ela habilita a navegação entre as seções e o acesso ao menu do usuário.

## Features e HUs habilitadas
- **PLT-03 – HU004-PLT-03:** destinos, seleção, item Perfil e modos compacto e expandido.
- **PLT-04 – HU005-PLT-04:** o destino Início leva à tela inicial.
- **PER-01 – HU002-PER-01:** avatar (foto ou iniciais) e nome no item Perfil.
- **PLT-02 – HU003-PLT-02:** o item Perfil abre o menu do usuário.
- **HUs das seções (HU006-EST-01, HU009-MED-01, HU015-LST-01, HU026-CONT-01 e HU040-CONT-09):** cada uma ativa o clique no destino da sua seção.

## Fonte e acesso
- **Especificação:** enviada pelo usuário em 26/11/2026 e registrada na DC-012. O ID da DC-012 foi retirado, e o conteúdo dela passa para esta HT.
- **Componente no Figma:** biblioteca Nuance | Carbon Design System, página "Navigation Rail": https://www.figma.com/design/vlUeyrCLi54qUQtp98jjY7/Nuance-%7C-Carbon-Design-System?node-id=11180-323682
  - Conjunto de componentes "Navigation rail", com 10 variantes.
  - Componentes dos 5 itens de destino (".Navigation Rail Item [destino]").
  - "Logo" (variantes State=Closed e State=Opened) e "Avatar / Iniciais".
  - ".Navigation Bar Item", o item da barra inferior da versão mobile.
  - Quadro "HT-007 · Avaliação visual dos CAs", na mesma página, com instâncias agrupadas por CA.
  - Ícones `menu` e `side-panel--close` na página Icons, gerados dos SVGs oficiais do pacote `@carbon/icons` (versão 11.50.0).
- **Code layer:** "Interactive Navigation Rail", na mesma página da biblioteca, com 1512 × 982 px. Ela não é referência para o código: não usa os ícones corretos do Carbon. O código do componente é gerado de novo pelo Claude Code a partir desta HT (Recomendação ao dev).
- **Uso nos protótipos:** arquivo Nuance | Protótipos, telas 01 e 02 da seção "HU004-PLT-03 – Tela inicial e navigation rail", em 1512 × 982 px.
- **Marca:** a biblioteca Nuance | Identidade Visual [Marca] é a referência de marca do projeto (contexto, seção 9). O logo do rail é o componente "Logo" da biblioteca do Carbon.

## Propriedades e dados do componente
| Propriedade no Figma | Equivalente em React (DC-012) | Valores / origem do valor | Uso |
|---|---|---|---|
| `Layout` (variante) | `expanded` e `onExpandedChange`, ou `defaultExpanded` | Compacto ou Expandido. Estado da aplicação (RT 10) | Modo do rail |
| `Destino ativo` (variante) | `activeId`, ou `defaultActiveId` | 1 = Início, 2 = Estabelecimentos, 3 = Médicos, 4 = Listas, 5 = Contatos Nuance. Vem da rota atual (RT 15) | Destino selecionado |
| `Label` (no item) | `items[].label` | Nome fixo de cada destino (RT 05) | Rótulo do destino |
| — | `items[].id`, `items[].href`, `items[].disabled` | Identificador, endereço da tela principal e indicação de clique de cada destino, definidos pelas HUs (RT 18) | Navegação |
| Ícone do item | `items[].renderIcon` | Ícone do pacote de ícones do Carbon (RT 05). Recebe `size`, `active` e `expanded` | Ícone do destino |
| `Nome de usuário` (texto) | `userName` | Nome do cadastro do usuário (HU002-PER-01, CA 04) | Perfil, só no modo expandido |
| `Avatar` (troca de instância) | `avatar` | Foto do cadastro ou iniciais (HU002-PER-01, CA 07) | Perfil, nos dois modos |
| Componente "Logo" | `brand` | Símbolo no compacto, logotipo horizontal no expandido | Marca no topo |

## Regras de processamento e cruzamento
- **RT 01** – O navigation rail é um componente próprio da plataforma, fora do Carbon. Cores, tipografia e estados usam os tokens do Carbon da biblioteca Nuance | Carbon Design System, sem valores fixos no código. O botão de alternar é o botão do Carbon.
- **RT 02** – O rail é exibido em todas as telas da plataforma depois do login, exceto na troca da senha inicial e no complemento do cadastro (HU004-PLT-03, CA 01.1). Ele aparece a partir da tela inicial.
  - O rail ocupa a altura toda da tela. O espaço flexível entre a navegação e o perfil mantém o item Perfil no rodapé.
  - No Figma, as variantes têm 912 px de altura; nos protótipos, o rail tem 982 px, a altura da tela.
- **RT 03** – Modos e medidas:

  | Elemento | Compacto | Expandido |
  |---|---|---|
  | Largura | 64 px | 280 px |
  | Marca | Símbolo do Nuance (64 × 64 px) | Logotipo horizontal (280 × 64 px) |
  | Destino ativo | Ícone de 32 px | Ícone de 24 px e rótulo |
  | Demais destinos | Ícones de 24 px | Ícones de 24 px e rótulos |
  | Perfil | Avatar de 32 px | Avatar de 32 px e nome |

  Abaixo de 672 px de largura, o rail lateral dá lugar à barra inferior da versão mobile (RT 19).

- **RT 04** – A estrutura vertical, de cima para baixo, é a seguinte (inspeção):
  1. Logo, com 64 px de altura.
  2. Divisor superior, com 1 px.
  3. Navegação principal: 16 px de espaço no topo e um destino por linha, cada um com 56 px, sem espaço entre eles.
  4. Espaço flexível.
  5. Divisor inferior, com 1 px.
  6. Perfil, com 64 px de altura.
- **RT 05** – Os destinos aparecem nesta ordem (HU004-PLT-03, CA 02.1), com os ícones do Carbon usados no componente do Figma (inspeção). No código, os ícones vêm do pacote oficial de ícones do Carbon, e não de desenhos copiados.

  | Destino | Ícone no Figma | Componente no pacote `@carbon/icons-react` |
  |---|---|---|
  | Início | `home` | `Home` |
  | Estabelecimentos | `hospital` | `Hospital` |
  | Médicos | `airline--manage-gates` | `AirlineManageGates` |
  | Listas | `list` | `List` |
  | Contatos Nuance | `credentials` | `Credentials` |
- **RT 06** – O destino da página em uso fica selecionado (HU004-PLT-03, CA 02.3):
  - O fundo usa o token `Background/background-selected`.
  - Uma faixa de 3 px na borda esquerda usa o token `Border/border-interactive`. No Figma, a faixa é uma sombra interna com deslocamento horizontal de 3 px; o dev escolhe como implementá-la.
  - O ícone usa `Icon/icon-primary`, e o rótulo, `Text/text-primary`.
  - No modo compacto, o ícone do destino selecionado tem 32 px, e os demais, 24 px (HU004-PLT-03, CA 04.5).
- **RT 07** – Os destinos não selecionados ficam sem fundo. O ícone usa `Icon/icon-secondary`, e o rótulo, `Text/text-secondary`.
- **RT 08** – No modo expandido, o item tem 16 px de margem à esquerda e 16 px entre o ícone e o rótulo. O rótulo usa IBM Plex Sans SemiBold, tamanho 14.
- **RT 09** – Nesta release, os cinco destinos aparecem desde a entrega da HU004, mesmo antes de a seção correspondente existir (HU004-PLT-03, CA 02.4).
  - Enquanto a tela principal da seção não é entregue, o clique no destino dela não leva a nenhum lugar (HU004-PLT-03, CA 02.5).
  - Nas releases seguintes, um destino novo só entra no rail quando a seção tiver conteúdo.
  - O destino sem clique tem a aparência de destino não selecionado, sem estado de hover, com o cursor padrão e com `aria-disabled="true"`. Ele continua no foco do teclado, para que o leitor de tela anuncie que está indisponível. É o mesmo tratamento do card sem clique (HU005-PLT-04, CA 02.6.1).
- **RT 10** – Alternar os modos:
  - O botão "Alternar navegação" fica no topo do rail, sobre a borda direita. É um botão do Carbon: secundário, só ícone, pequeno, com 32 × 32 px (inspeção).
  - O ícone é `side-panel--open` no modo compacto e `side-panel--close` no expandido (`SidePanelOpen` e `SidePanelClose` no pacote da RT 05). No Figma, o expandido ainda usa `right-panel--open` (Limitações).
  - Ao alternar, o destino selecionado e a página são mantidos (HU004-PLT-03, CA 04.3).
  - O rail começa expandido a cada login (HU004-PLT-03, CA 04.8 e CA 04.10).
  - O modo escolhido é mantido enquanto o usuário navega entre páginas (HU004-PLT-03, CA 04.9).
  - O modo não é guardado para o próximo login.
- **RT 11** – Ao recarregar a página do navegador, dentro da mesma sessão, o modo escolhido é mantido. Só um novo login faz o rail voltar a começar expandido.
- **RT 12** – Item Perfil:
  - O avatar é redondo, com 32 px. Ele mostra a foto do usuário ou as iniciais do nome: a primeira letra do primeiro nome e a do último (HU002-PER-01, CA 07).
  - No componente "Avatar / Iniciais", as iniciais são brancas (IBM Plex Sans SemiBold 14) sobre o token `Background/background-inverse` (inspeção).
  - O nome aparece só no modo expandido.
  - O avatar e o nome são atualizados logo depois de o usuário salvar o cadastro, sem novo login (HU002-PER-01, CA 07.3).
  - Ao clicar no item Perfil, o sistema abre o menu do usuário (HU003-PLT-02, CA 01). Clicar de novo ou fora do menu fecha o menu.
- **RT 13** – No modo expandido, o nome que não cabe na largura do perfil ocupa uma linha e termina em reticências.
- **RT 14** – No modo compacto, ao passar o mouse ou ao focar um destino, o sistema exibe o rótulo do destino num tooltip.
- **RT 15** – A seleção acompanha a rota da aplicação. As telas internas de uma seção mantêm o destino da seção selecionado. Exemplo: a ficha e a tela do estabelecimento mantêm Estabelecimentos selecionado (HU008-EST-03, CA 01.5 e CA 03.8).
- **RT 16** – Hover, foco e pressionado seguem os tokens do Carbon: `background-hover`, `background-active` e `focus`. O componente no Figma não tem esses estados.
- **RT 17** – Acessibilidade:
  - O botão de alternar informa o estado com `aria-expanded` (DC-012).
  - Os destinos são links com nome acessível também no modo compacto (DC-012; HU004-PLT-03, RNF 01).
  - O link selecionado usa `aria-current="page"` (DC-012; HU004-PLT-03, RNF 02).
  - O rail fica dentro de um elemento `nav` com o nome acessível "Navegação principal".
  - O item Perfil é um botão com `aria-haspopup="menu"` e `aria-expanded`, que indica se o menu do usuário está aberto.
- **RT 18** – O componente é genérico em relação às seções. Ele não conhece nenhuma seção pelo nome:
  - Recebe a lista de destinos, cada um com identificador, rótulo, ícone, endereço e indicação de clique.
  - Quais destinos existem, a ordem, a tela de destino e se o clique está ativo vêm das HUs. A ordem está na HU004-PLT-03; cada HU de seção ativa o clique e define a tela principal.
  - Ativar o clique de uma seção ou acrescentar um destino, numa release futura, muda só a configuração da lista, e não o componente.
- **RT 20** – Cores do logo, pelos tokens do tema:
  - As partes escuras usam `Logo/logo-primary`: Gray 100 da coleção Brand primitives nos temas White e Gray 10, e Logo addon (o creme oficial da marca, para logo em fundo escuro) nos temas Gray 90 e Gray 100.
  - As partes azuis usam `Logo/logo-accent`: Blue 60 da coleção Brand primitives.
  - Nos temas escuros, só as partes escuras mudam; as partes azuis continuam em Blue 60.

### Versão mobile
A plataforma é web responsiva, com versão mobile. Não é um aplicativo nativo. O uso no celular é baixo: a plataforma é usada no computador em 95% do tempo. Esta HT define o componente nas duas versões. As HUs não mudam: no mobile, muda só a diagramação das telas, que os protótipos definem.
- **RT 19** – Abaixo de 672 px de largura (breakpoint md do Carbon), o rail lateral dá lugar a uma barra na parte de baixo da tela. A partir de 672 px, vale o rail lateral das RT 02 a RT 18.
  - A barra exibe, nesta ordem: Menu, Listas, Contatos e Perfil. "Contatos" é o rótulo curto de Contatos Nuance, usado só na barra.
  - O item Menu abre a lista dos demais destinos, na ordem da RT 05: Início, Estabelecimentos e Médicos.
  - O Perfil abre o mesmo menu do usuário do computador (HU003-PLT-02, CA 01).
  - O ícone do item Menu é o `menu` do Carbon (`Menu` no pacote da RT 05).
  - Listas usa o mesmo rótulo e ícone da RT 05. Contatos Nuance usa o mesmo ícone, com o rótulo curto "Contatos".
  - Quando a página em uso é de um destino que fica no Menu, o item Menu fica selecionado.
  - A barra não tem os modos compacto e expandido nem o botão de alternar.
  - Seleção, destino sem clique, tokens e acessibilidade seguem as RT 06, RT 07, RT 09, RT 16 e RT 17.
  - Altura da barra, exibição dos rótulos e forma de abertura do Menu ficam com os protótipos.

### Recomendação ao dev: geração do código em React
O código da code layer não é referência. O Claude Code gera o código do componente, refatorado e melhorado, a partir desta HT e do componente no Figma, e confere se ele atende aos CA desta HT. A interface abaixo vem da especificação de 26/11/2026 (DC-012), com os acréscimos dos itens 6 e 7.
1. **`NavigationRail` recebe a lista `items`.** A lista aceita qualquer quantidade de destinos. Cada destino define `id`, `href`, `label` e `renderIcon`.
2. **O renderizador de ícone recebe `size`, `active` e `expanded`.** Assim, um ícone novo segue a mesma dinâmica visual (32 px quando ativo no compacto).
3. **Seleção sincronizada com o roteador:** passar o identificador da página em `activeId`.
4. **Abertura controlada pela aplicação:** usar `expanded` e `onExpandedChange`. Para estados gerenciados pelo próprio componente, usar `defaultActiveId` e `defaultExpanded`.
5. **Identidade e perfil:** `brand`, `userName` e `avatar`.
6. **Destino sem clique:** acrescentar `items[].disabled` para a RT 09.
7. **Perfil:** acrescentar um evento de clique, por exemplo `onProfileClick`, ou um conteúdo para o menu do usuário (HU003-PLT-02). A especificação de 26/11/2026 não define como o perfil abre o menu.
8. **Modo da sessão:** guardar o modo escolhido só durante a sessão e voltar a `expanded` verdadeiro a cada login (RT 10 e RT 11).
9. **Ícones:** importar os ícones do pacote oficial do Carbon (RT 05), com o tamanho vindo de `renderIcon`.
10. **Configuração dos destinos:** manter a lista de destinos fora do componente, num único lugar da aplicação, para cada HU de seção ativar o seu destino (RT 18).

## Critérios de aceite técnicos
- **CA 01** – O rail aparece em todas as telas depois do login e não aparece na troca da senha inicial nem no complemento do cadastro.
- **CA 02** – O rail tem 64 px de largura no modo compacto e 280 px no expandido.
- **CA 03** – Os destinos aparecem na ordem Início, Estabelecimentos, Médicos, Listas e Contatos Nuance, com os ícones da RT 05.
- **CA 04** – O item Perfil fica no rodapé em qualquer altura de tela.
- **CA 05** – O destino selecionado tem o fundo `background-selected`, a faixa de 3 px `border-interactive` na borda esquerda, e o ícone e o rótulo primários.
- **CA 06** – No modo compacto, o ícone do destino selecionado tem 32 px, e os demais, 24 px.
- **CA 07** – Alternar o modo mantém a página e o destino selecionado.
- **CA 08** – Depois de cada login, o rail começa expandido. O modo escolhido continua o mesmo ao navegar entre páginas.
- **CA 09** – Nas telas internas de uma seção, o destino da seção continua selecionado.
- **CA 10** – Antes de a tela principal de uma seção ser entregue, o clique no destino dela não muda a página.
- **CA 11** – O avatar mostra a foto ou as iniciais e muda logo depois de o usuário salvar o cadastro, sem novo login.
- **CA 12** – O clique no item Perfil abre o menu do usuário.
- **CA 13** – No modo compacto, cada destino tem nome acessível. O destino selecionado tem `aria-current="page"`. O botão de alternar informa o estado com `aria-expanded`.
- **CA 14** – O destino sem clique tem `aria-disabled="true"`, não exibe hover e continua alcançável pelo teclado.
- **CA 15** – No modo compacto, o rótulo do destino aparece em tooltip no hover e no foco.
- **CA 16** – No modo expandido, um nome longo ocupa uma linha e termina em reticências.
- **CA 17** – Ao recarregar a página na mesma sessão, o modo escolhido é mantido.
- **CA 18** – Hover, foco e pressionado usam os tokens do Carbon. O código não tem cores fixas.
- **CA 19** – Os ícones vêm do pacote oficial de ícones do Carbon e correspondem aos da RT 05.
- **CA 20** – O componente não tem nome de seção no código. Ativar o clique de um destino ou mudar a lista de destinos não exige mudar o componente.
- **CA 21** – Abaixo de 672 px de largura, a barra inferior exibe Menu, Listas, Contatos e Perfil, nesta ordem. A partir de 672 px, o sistema exibe o rail lateral.
- **CA 22** – O item Menu da barra reúne Início, Estabelecimentos e Médicos, nesta ordem.
- **CA 23** – Na barra inferior, o Perfil abre o menu do usuário.
- **CA 24** – O botão de alternar usa `side-panel--open` no modo compacto e `side-panel--close` no expandido.
- **CA 25** – As partes escuras do logo usam Gray 100 nos temas claros e Logo addon nos temas escuros; as partes azuis usam Blue 60.

## Resultados dos testes realizados

### Inspeção feita nesta documentação (28/11/2026)
Inspeção, só de leitura, pelo conector do Figma.

**Biblioteca Nuance | Carbon Design System, página "Navigation Rail"**
- **Conjunto "Navigation rail":** 10 variantes, `Layout` (Compacto e Expandido) × `Destino ativo` (1 a 5), com 912 px de altura.
  - Propriedades: `Layout`, `Destino ativo`, `Nome de usuário` (texto) e `Avatar` (troca de instância).
  - Descrição do componente: o botão externo do Carbon abre ou recolhe o rail mantendo o destino ativo; os cinco itens combinam State e Selected; o Label se edita na instância do item, e o nome e o avatar, nas propriedades do rail.
- **Itens de destino:** cada um tem as variantes State (Closed e Opened) × Selected (True e False), com 56 px de altura e a propriedade `Label`. Não há variantes de hover, foco, pressionado ou sem clique.
- **Selecionado:** fundo `Background/background-selected` (cinza a 20%) e sombra interna de 3 px à esquerda com `Border/border-interactive` (azul). Ícone `Icon/icon-primary` e rótulo `Text/text-primary`.
- **Não selecionado:** sem fundo e sem sombra. Ícone `Icon/icon-secondary` e rótulo `Text/text-secondary`.
- **Ícones e texto:** no compacto, 32 px no selecionado e 24 px nos demais; no expandido, 24 px. Rótulo em IBM Plex Sans SemiBold 14.
- **Botão de alternar:** componente Button do Carbon (Style=Secondary, Type=Icon only, Size=Small), 32 × 32 px, no topo e sobre a borda direita.
- **"Avatar / Iniciais":** 32 × 32 px, fundo `Background/background-inverse` e iniciais brancas em IBM Plex Sans SemiBold 14.
- **Code layer:** "Interactive Navigation Rail" (code instance), com 1512 × 982 px. O conteúdo não foi lido.

**Atualização do componente feita nesta documentação (28/11/2026)**
- **Ícones:** `menu` e `side-panel--close` criados na página Icons a partir dos SVGs oficiais do `@carbon/icons` 11.50.0, no padrão dos demais (tamanhos 32, 24 e 20 px, cor `Icon/icon-primary`).
- **Botão de alternar:** no Layout Expandido, o ícone passou de `right-panel--open` para `side-panel--close`.
- **Nome do usuário:** uma linha, com reticências.
- **Itens de destino:** nova propriedade `Interação` (Padrão, Hover, Pressionado e Foco), com 16 variantes por item. Hover usa `background-hover`, ou `background-selected-hover` no selecionado; Pressionado usa `background-active`; Foco usa borda interna de 2 px com `focus`.
- **Versão mobile:** variantes `Layout=Mobile` (Destino ativo 1 a 5), com 360 × 65 px, borda superior e quatro itens de largura igual. O item ".Navigation Bar Item" tem `Selected`, `Interação`, `Rótulo` e `Ícone`; rótulo em `label-01` (12 px); seleção com `background-selected` e faixa de 3 px na borda superior com `border-interactive`. O Perfil mostra o avatar e o rótulo "Perfil".
- **Logo:** variáveis `Logo/logo-primary` e `Logo/logo-accent` criadas na coleção Theme e ligadas aos vetores do logo (RT 20). A variável Logo addon passou a seguir o padrão das primitivas: sem escopo visível e com a sintaxe `var(--brand-logo-addon)`.
- **Achado:** em 360 px, cada item da barra tem 90 px, e o rótulo "Contatos Nuance" terminava em reticências; em 320 px, cada item tem 80 px. A barra passou a usar "Contatos" (PA 12).

**Arquivo Nuance | Protótipos, telas 01 e 02 da HU004 anterior**
- As duas telas usam a instância da biblioteca, com 982 px de altura: `Layout` Expandido (280 px) e Compacto (64 px), `Destino ativo` = 1 (Início).
- Navegação principal com 16 px no topo e cinco itens de 56 px (296 px no total). Perfil com 64 px.

## Decisões técnicas
- **O rail é especificado numa HT, e não numa documentação complementar.** Motivo: é um componente novo, fora do Carbon (contexto, seção 9).
- **Os cinco destinos aparecem desde a HU004 nesta release.** Nas releases seguintes, um destino novo só entra quando a seção tiver conteúdo. Motivo: decisão de 28/11/2026 (HU004-PLT-03).
- **O modo do rail não é guardado entre logins.** O rail começa expandido a cada login (decisão de 26/11/2026, HU004-PLT-03).
- **O cabeçalho com o logo (UI shell – Header) fica só nas telas anteriores à entrada na plataforma.** Depois do login, a marca fica no rail (contexto, seção 9).
- **A code layer "Interactive Navigation Rail" não é referência para o código.** Motivo: não usa os ícones corretos do Carbon. O Claude Code gera o código refatorado e o valida contra esta HT (28/11/2026).
- **Os tokens seguem os do Carbon.** Motivo: decisão do usuário (28/11/2026).
- **O componente é genérico em relação às seções.** As indicações de clique e de destino vêm das HUs (28/11/2026).
- **A plataforma é usada no computador em 95% do tempo.** A versão mobile entra na Release 1, como web responsiva (28/11/2026).
- **A HT-007 define o componente nas duas versões, e as HUs não mudam.** Motivo: o uso no celular é baixo e, no mobile, muda só a diagramação das telas, que fica com os protótipos (28/11/2026).

## Limitações conhecidas
- **O componente no Figma não tem variante de destino sem clique.** O destino sem clique usa a variante `Selected=False, Interação=Padrão`, e a diferença (sem hover, `aria-disabled`) fica só no código (RT 09).
- **No Figma, `Destino ativo` vai de 1 a 5, inclusive no Layout Mobile.** Um destino novo exige novas variantes no Figma; o componente React aceita qualquer quantidade. Isso afeta as releases seguintes.
- **As HUs descrevem só a versão para computador.** A versão mobile da navegação está na RT 19, e a diagramação mobile das telas depende dos protótipos, que hoje só têm 1312 e 1512 px de largura.

## Dependências e referências
- **HU004-PLT-03** – Habilita – Destinos, seleção, Perfil, modos e acessibilidade.
- **HU005-PLT-04** – Habilita – Destino Início e regra de clique dos cards.
- **HU002-PER-01** – Habilita – Avatar e nome no Perfil. Não exibe o rail no complemento.
- **HU003-PLT-02** – Habilita – Menu do usuário aberto pelo Perfil.
- **HU001-PLT-01** – Relacionada – A troca da senha inicial não exibe o rail.
- **HU008-EST-03** – Relacionada – As telas internas mantêm o destino da seção selecionado (RT 15).
- **HU006-EST-01, HU009-MED-01, HU015-LST-01, HU026-CONT-01 e HU040-CONT-09** – Habilita – Ativam o clique no destino da seção (RT 09).
- **DC-012** – Referência – Especificação de 26/11/2026. ID retirado; conteúdo incorporado nesta HT.
- **Biblioteca Nuance | Carbon Design System** – Referência – Componente e tokens. A code layer não é referência.

## Pontos em aberto
### Em aberto
Nenhum.

### Resolvidos
- ~~**PA 12**~~ – Na barra mobile, Contatos Nuance usa o rótulo curto "Contatos". *(28/11/2026)*
- ~~**Proposta da RT 20**~~ – Validada: nos temas escuros, só as partes escuras do logo mudam para o creme. *(28/11/2026)*
- ~~**Propostas das RT 05 e RT 19**~~ – Validadas: pacote `@carbon/icons-react`, ícone `menu`, mesmos rótulos e ícones, Menu selecionado para os destinos dele e barra sem modos. *(28/11/2026)*
- ~~**PA 07**~~ – A versão mobile entra na Release 1, como web responsiva. A HT-007 define o componente, e as HUs não mudam; a diagramação mobile fica com os protótipos (RT 19). *(28/11/2026)*
- ~~**PA 08**~~ – A barra inferior substitui o rail abaixo de 672 px. *(28/11/2026)*
- ~~**PA 09**~~ – O menu se chama Menu. Ordem da barra: Menu, Listas, Contatos Nuance e Perfil. *(28/11/2026)*
- ~~**PA 10**~~ – Na barra inferior, o Perfil abre o mesmo menu do usuário. *(28/11/2026)*
- ~~**PA 11**~~ – O botão de alternar usa `side-panel--open` no compacto e `side-panel--close` no expandido. *(28/11/2026)*
- ~~**PA 01**~~ – A code layer não é referência, porque não usa os ícones corretos do Carbon. O Claude Code gera o código refatorado e melhorado e valida se ele segue esta HT. O código é genérico em relação às seções (RT 18). *(28/11/2026)*
- ~~**PA 02**~~ – Hover, foco e pressionado seguem os tokens do Carbon (RT 16). *(28/11/2026)*
- ~~**PA 03**~~ – Proposta da RT 09 aceita. *(28/11/2026)*
- ~~**PA 04**~~ – Propostas das RT 13 e RT 14 aceitas. *(28/11/2026)*
- ~~**PA 05**~~ – Proposta da RT 11 aceita. *(28/11/2026)*
- ~~**PA 06**~~ – A plataforma é usada no computador em 95% do tempo. A versão mobile possível está na RT 19, com escopo a confirmar (PA 07). *(28/11/2026)*
- ~~**PA da DC-012: onde fica a code layer**~~ – Ela fica na biblioteca Nuance | Carbon Design System, página "Navigation Rail", com o nome "Interactive Navigation Rail", junto do componente. *(28/11/2026)*
- ~~**PA da DC-012: modo entre acessos**~~ – O rail começa expandido a cada login e mantém o modo só durante a navegação (HU004-PLT-03, CA 04.8 a CA 04.10). *(26/11/2026)*
- ~~**PA do estado: rail com menos de cinco destinos**~~ – Na Release 1, os cinco destinos aparecem desde a HU004, e o clique é ativado com cada seção (HU004-PLT-03, CA 02.4 e CA 02.5). *(28/11/2026)*
