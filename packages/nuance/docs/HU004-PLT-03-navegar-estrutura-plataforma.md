# HU004-PLT-03 – Navegar pela estrutura da plataforma

## Contexto
Usuário logado · Plataforma Nuance · Navigation rail, presente nas telas depois do login
Item 8 do roadmap (Acesso e plataforma). O componente é especificado na HT-007 (item 7). As seções são entregues pelas HUs dos itens seguintes.

## História de Usuário
**Como** auxiliar administrativo da Nuance
**Quero** navegar entre as seções da plataforma por uma barra lateral sempre visível
**Para** ir de qualquer tela à pesquisa ou ao registro que preciso fazer, sem voltar à tela inicial nem procurar onde cada função fica

## Notas de Produto
- O navigation rail é a navegação lateral persistente da plataforma. É um componente novo, fora do Carbon. Medidas, propriedades do componente no Figma, uso em React e acessibilidade ficam na HT-007. O componente está publicado na biblioteca Nuance | Carbon Design System.
- O cabeçalho com a logo (UI shell – Header) fica só nas telas anteriores à entrada na plataforma (login e troca de senha). Depois do login, a marca aparece no navigation rail.
- As seções da plataforma são Estabelecimentos, Médicos, Listas e Contatos Nuance. A seção Contatos Nuance tem as abas Médicos e Estabelecimentos. A tela principal de cada seção é definida na HU da seção.
- Nesta release, os destinos aparecem antes de as seções serem entregues. Nas releases seguintes, um destino novo só entra no navigation rail quando a seção tiver conteúdo (decisão de 28/11/2026).

## Critérios de Aceite

### CA 01 – Exibição do navigation rail
- **CA 01.1** – O navigation rail é exibido em todas as telas da plataforma depois do login, exceto na troca da senha inicial (HU001-PLT-01) e no complemento do cadastro (HU002-PER-01). Ele passa a ser exibido a partir da tela inicial.

### CA 02 – Destinos
- **CA 02.1** – O navigation rail exibe os destinos nesta ordem: Início, Estabelecimentos, Médicos, Listas e Contatos Nuance.
- **CA 02.2** – Ao clicar num destino, o sistema exibe a página desse destino. Início exibe a tela inicial (HU005-PLT-04); cada seção exibe a sua tela principal.
- **CA 02.3** – O destino da página em uso fica selecionado, com fundo tonal e uma faixa azul na borda esquerda.
- **CA 02.4** – Os cinco destinos são exibidos desde a entrega desta HU, mesmo antes de a seção correspondente ser entregue.
- **CA 02.5** – Enquanto a HU que cria a tela principal de uma seção não for entregue, o clique no destino dessa seção não leva a nenhum lugar, como nos cards da tela inicial (HU005-PLT-04, CA 02.6).

### CA 03 – Item Perfil
- **CA 03.1** – O item Perfil fica no rodapé do navigation rail.
- **CA 03.2** – Ao clicar no item Perfil, o sistema abre o menu do usuário (HU003-PLT-02, CA 01).

### CA 04 – Modos do navigation rail
- **CA 04.1** – O navigation rail tem dois modos: compacto e expandido.
- **CA 04.2** – O botão externo, no topo do navigation rail, alterna entre os dois modos.
- **CA 04.3** – Ao abrir ou recolher o painel, a página selecionada é mantida.
- **CA 04.4** – No modo compacto, o navigation rail exibe o símbolo do Nuance, os ícones dos destinos e o avatar do usuário.
- **CA 04.5** – No modo compacto, o ícone do destino selecionado é maior que os demais.
- **CA 04.6** – No modo expandido, o navigation rail exibe o logotipo horizontal, os ícones e os rótulos dos destinos, o avatar e o nome do usuário.
- **CA 04.7** – As medidas de cada modo seguem a HT-007.
- **CA 04.8** – No primeiro acesso, o navigation rail começa expandido.
- **CA 04.9** – O modo escolhido é mantido ao navegar entre páginas.
- **CA 04.10** – A cada novo login, o navigation rail volta a começar expandido. O modo escolhido no acesso anterior não é mantido.

## Requisitos Não Funcionais
- **RNF 01** – Os destinos têm nome acessível também no modo compacto.
- **RNF 02** – O destino selecionado é anunciado como página atual por leitores de tela.
- **RNF 03** – O botão que alterna os modos informa se o painel está aberto ou recolhido.

## Dependências e Referências
- **HT-007** – Regra obrigatória – Medidas, seleção, propriedades no Figma, uso em React e acessibilidade do navigation rail (CA 02.3, CA 04, RNF 01 a RNF 03).
- **HU001-PLT-01** – Regra obrigatória – A troca da senha inicial não exibe o navigation rail (CA 01.1).
- **HU002-PER-01** – Regra obrigatória – O complemento do cadastro não exibe o navigation rail (CA 01.1). O avatar (foto ou iniciais) e o nome exibidos no rail (CA 04.4, CA 04.6).
- **HU003-PLT-02** – Regra obrigatória – O menu do usuário, aberto pelo item Perfil (CA 03.2).
- **HU005-PLT-04** – Regra obrigatória – A tela inicial, exibida pelo destino Início (CA 02.2). Os cards das seções seguem a mesma regra de clique (CA 02.5).
- **HU006-EST-01; HU009-MED-01, HU015-LST-01, HU026-CONT-01 (aba Médicos) e HU040-CONT-09 (aba Estabelecimentos), previstas** – Regra obrigatória – A tela principal de cada seção é definida na HU da seção, e a entrega dela ativa o clique no destino (CA 02.2, CA 02.5).

## Protótipo
- Componente Navigation rail (modos compacto e expandido, cinco destinos): biblioteca Nuance | Carbon Design System.
- Telas 01 (rail expandido) e 02 (rail compacto), feitas para a HU004-PLT-03 anterior, no arquivo Nuance | Protótipos, seção "HU004-PLT-03 – Tela inicial e navigation rail": https://www.figma.com/design/ep9npeObQstXMbhI3441Oz/Nuance-%7C-Prot%C3%B3tipos?node-id=79-1018

## Fora do Escopo
- Destino da central de notificações. A central (CTN-01) fica fora da Release 1.

