# HU005-PLT-04 – Visualizar a tela inicial da plataforma

## Contexto
Usuário logado · Plataforma Nuance · Tela inicial (primeira tela depois do login)
Item 8 do roadmap (Acesso e plataforma). Os cards das seções aparecem desde já, e o clique em cada um passa a funcionar com as HUs dos itens seguintes.

## História de Usuário
**Como** auxiliar administrativo da Nuance
**Quero** ver, ao entrar, um acesso a cada seção da plataforma, com uma descrição curta e a pesquisa de médicos em destaque
**Para** ir direto à pesquisa ou ao registro que preciso fazer, sem procurar onde cada função fica

## Notas de Produto
- Na plataforma, a base de médicos e estabelecimentos se chama Base Nacional. O termo CNES é usado só internamente, na documentação e no código. A exceção é o identificador do estabelecimento, exibido como código CNES por ser o nome oficial.
- A pesquisa de médicos é o uso principal da plataforma. Por isso, o card Médicos fica em destaque na tela inicial e reúne atalhos para as duas buscas.
- A plataforma tem duas buscas de médicos: a busca direta (MED-01 a MED-03), para um alvo específico, e a busca por ponto de partida e proximidade (MED-04 a MED-06), para médicos que consigam chegar a um lugar. As duas ficam na tela principal de Médicos, em abas do painel de filtros (decisão de 28/11/2026).
- Nesta release, a tela inicial já exibe todos os cards. O que entra com cada seção é o clique que leva a ela (decisão de 28/11/2026).
- Os alertas das listas de busca e os follow-ups do recrutamento entram na tela inicial com a HU038-PLT-05.

## Critérios de Aceite

### CA 01 – Exibição da tela inicial
- **CA 01.1** – A tela inicial é exibida depois do login (HU001-PLT-01, CA 07.2) e, no primeiro acesso, depois do complemento do cadastro (HU002-PER-01, CA 01.9 e CA 01.10).
- **CA 01.2** – A tela inicial é exibida também depois de um novo login com a sessão expirada, e não a tela em que o usuário estava (HU003-PLT-02, CA 04.8).
- **CA 01.3** – O usuário volta à tela inicial pelo destino Início do navigation rail (HU004-PLT-03, CA 02.2).
- **CA 01.4** – A tela inicial exibe o título "Escolha uma seção." e, abaixo dele, o texto "Vá direto à pesquisa ou ao registro de que precisa."

### CA 02 – Cards das seções
- **CA 02.1** – A tela inicial exibe um card para cada seção da plataforma.
- **CA 02.2** – Cada card exibe um pictograma, o nome da seção e um texto curto que descreve o que a seção faz.
- **CA 02.3** – As seções e os textos são:
  - **CA 02.3.1** – Médicos: "Pesquise médicos na Base Nacional e crie listas com os resultados."
  - **CA 02.3.2** – Estabelecimentos: "Pesquise estabelecimentos de saúde na Base Nacional."
  - **CA 02.3.3** – Listas: "Acompanhe as listas das suas buscas e as notificações de cada uma, e organize seus contatos em listas próprias."
  - **CA 02.3.4** – Contatos Nuance: "Registre e consulte as informações e o histórico de relacionamento da Nuance com médicos e estabelecimentos."
- **CA 02.4** – Os cards de todas as seções são exibidos desde a entrega desta HU, mesmo antes de a seção correspondente ser entregue.
- **CA 02.5** – Ao clicar no card de Estabelecimentos, Listas ou Contatos Nuance, o sistema exibe a tela principal da seção.
- **CA 02.6** – O clique num card passa a funcionar quando for entregue a HU que cria a tela principal da seção. Antes disso, o clique não leva a nenhum lugar.
  - **CA 02.6.1** – Enquanto o clique não funciona, o card não exibe o estado de hover.
- **CA 02.7** – O card Médicos fica em destaque, à esquerda e maior que os demais.
- **CA 02.8** – À direita do card Médicos, os cards de Estabelecimentos, Listas e Contatos Nuance ficam empilhados, nesta ordem.
- **CA 02.9** – Os cards de Estabelecimentos, Listas e Contatos Nuance exibem uma seta no canto inferior direito.

### CA 03 – Card Médicos em destaque
- **CA 03.1** – Acima do nome da seção, o card exibe o texto "Pesquisa principal".
- **CA 03.2** – Abaixo da descrição, o card exibe dois atalhos, nesta ordem: "Busca direta" e "Busca por proximidade".
- **CA 03.3** – Acima dos atalhos, o card exibe o rótulo "Escolha a busca".
- **CA 03.4** – O card exibe o botão "Pesquisar médicos".
- **CA 03.5** – Ao clicar em "Pesquisar médicos", o sistema exibe a tela principal da seção Médicos (HU009-MED-01).
- **CA 03.6** – Ao clicar em "Busca direta", o sistema exibe a tela principal da seção Médicos com a aba da busca direta selecionada no painel de filtros (HU009-MED-01).
- **CA 03.7** – Ao clicar em "Busca por proximidade", o sistema exibe a tela principal da seção Médicos com a aba da busca por proximidade selecionada no painel de filtros (HU012-MED-04).
- **CA 03.8** – Os atalhos e o botão são exibidos desde a entrega desta HU. O clique segue o CA 02.6 e passa a funcionar com a entrega da HU correspondente:
  - **CA 03.8.1** – "Pesquisar médicos" e "Busca direta": HU009-MED-01.
  - **CA 03.8.2** – "Busca por proximidade": HU012-MED-04 e HU013-MED-05, entregues juntas.
- **CA 03.9** – No card Médicos, a navegação é feita pelo botão e pelos atalhos. O card inteiro não é clicável.

## Dependências e Referências
- **HU001-PLT-01** – Regra obrigatória – O login leva à tela inicial (CA 01.1).
- **HU002-PER-01** – Regra obrigatória – O complemento do cadastro no primeiro acesso leva à tela inicial (CA 01.1).
- **HU003-PLT-02** – Regra obrigatória – O novo login depois da sessão expirada leva à tela inicial (CA 01.2).
- **HU004-PLT-03** – Regra obrigatória – O destino Início do navigation rail (CA 01.3). Os destinos das seções seguem a mesma regra de clique dos cards (CA 02.6).
- **HU006-EST-01** – Regra obrigatória – Cria a tela principal de Estabelecimentos e ativa o clique no card (CA 02.5, CA 02.6).
- **HU009-MED-01 (prevista)** – Regra obrigatória – Cria a tela principal de Médicos, com a aba da busca direta no painel de filtros, e ativa o botão e o atalho "Busca direta" (CA 03.5, CA 03.6, CA 03.8.1).
- **HU012-MED-04 e HU013-MED-05 (previstas)** – Regra obrigatória – Criam a aba da busca por proximidade e ativam o atalho "Busca por proximidade" (CA 03.7, CA 03.8.2).
- **HU015-LST-01 (prevista)** – Regra obrigatória – Cria a tela principal de Listas e ativa o clique no card (CA 02.5, CA 02.6).
- **HU026-CONT-01 (prevista)** – Regra obrigatória – Cria a tela principal de Contatos Nuance (aba Médicos) e ativa o clique no card (CA 02.5, CA 02.6).
- **HU034-LST-03 e HU040-CONT-09 (previstas)** – Referência – Listas de contatos e aba Estabelecimentos, citadas nos textos dos cards (CA 02.3.3, CA 02.3.4).
- **HU038-PLT-05 (prevista)** – Regra obrigatória – Acrescenta os alertas à tela inicial.

## Protótipo
Figma, arquivo Nuance | Protótipos, seção "HU004-PLT-03 – Tela inicial e navigation rail": https://www.figma.com/design/ep9npeObQstXMbhI3441Oz/Nuance-%7C-Prot%C3%B3tipos?node-id=79-1018 (telas 01, rail expandido, e 02, rail compacto). O card Médicos do protótipo ainda tem a lista anterior de atalhos de filtros, e os textos de Listas e Contatos Nuance são os anteriores.

## Fora do Escopo
- Card da central de notificações. A central (CTN-01) fica fora da Release 1.

