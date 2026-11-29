# HU008-EST-03 – Visualizar dados da base nacional do estabelecimento

## Contexto
Usuário logado · Plataforma Nuance · Seção Estabelecimentos, resultados da pesquisa (HU006-EST-01) e dos filtros (HU007-EST-02)
Item 9 do roadmap (Estabelecimentos).

## História de Usuário
**Como** auxiliar administrativo da Nuance
**Quero** abrir os dados de um estabelecimento encontrado, numa ficha ao lado da lista ou numa tela própria
**Para** consultar tipo, situação, endereço e contatos da unidade na própria plataforma, sem perder a lista de resultados

## Notas de Produto
- A ficha é a visualização rápida, num painel lateral. A tela do estabelecimento é a visualização expandida, aberta ao expandir a ficha.
- Esta HU exibe só os dados da base nacional, sem relacionamento e sem cruzamentos com médicos. Os médicos vinculados e o cruzamento entre médico e estabelecimento (HT-002, RT 11) entram com a HU017-EST-04.
- Telefone e e-mail de estabelecimentos, inclusive de pessoa física, são usados, porque são dados públicos da base pública.
- Os estabelecimentos que estão só no CSV de dados abertos não têm algumas colunas do arquivo ST, como o vínculo com o SUS.

## Critérios de Aceite

### CA 01 – Ficha no painel lateral
- **CA 01.1** – Ao clicar num resultado da pesquisa (HU006-EST-01, CA 05.4) ou dos filtros (HU007-EST-02, CA 05.1), a ficha do estabelecimento abre num painel lateral, à direita da lista.
- **CA 01.2** – Com o painel aberto, a lista continua visível.
- **CA 01.3** – Ao clicar em outro resultado com o painel aberto, o painel passa a exibir a ficha desse estabelecimento.
- **CA 01.4** – O painel tem um botão para fechar. Ao fechar, a lista continua como estava.
- **CA 01.5** – Com o painel aberto, o destino Estabelecimentos continua selecionado no navigation rail.

### CA 02 – Conteúdo da ficha
- **CA 02.1** – A ficha exibe o nome fantasia, a razão social, o código CNES e a indicação "Desabilitado", quando houver (HU006-EST-01, CA 06.5).
- **CA 02.2** – A ficha exibe, em texto, o tipo de estabelecimento, a natureza jurídica, a esfera administrativa e o vínculo com o SUS (HT-002, RT 05).
- **CA 02.3** – A ficha exibe o endereço: logradouro, número, bairro, CEP, município e UF.
- **CA 02.4** – A ficha exibe telefone e e-mail como vêm da origem, inclusive os de estabelecimentos de pessoa física.
- **CA 02.5** – Um campo sem valor exibe um hífen (-) no lugar da informação. Isso vale, por exemplo, para o vínculo com o SUS dos estabelecimentos que estão só no CSV de dados abertos.
- **CA 02.6** – Nomes, razões sociais e endereços seguem a formatação de exibição da HU006-EST-01 (CA 05.2).

### CA 03 – Tela do estabelecimento
- **CA 03.1** – O painel pode ser expandido. Ao expandir, o sistema exibe a tela do estabelecimento.
- **CA 03.2** – A tela do estabelecimento exibe o mesmo conteúdo da ficha (CA 02).
- **CA 03.3** – A tela exibe uma breadcrumb no formato "Estabelecimentos / [nome exibido]".
- **CA 03.4** – Ao clicar em "Estabelecimentos" na breadcrumb, o sistema volta à lista com o mesmo termo, os mesmos filtros, a mesma ordem, a mesma página e os mesmos resultados.
- **CA 03.5** – O botão voltar do navegador tem o mesmo efeito do CA 03.4.
- **CA 03.6** – Ao voltar para a lista, o painel lateral fica fechado.
- **CA 03.7** – A tela do estabelecimento tem endereço próprio no navegador.
- **CA 03.8** – Na tela do estabelecimento, o destino Estabelecimentos continua selecionado no navigation rail.

## Dependências e Referências
- **HU006-EST-01** – Comportamento reaproveitado – A lista de resultados que abre a ficha, a formatação de exibição e a indicação "Desabilitado" (CA 01.1, CA 02.1, CA 02.6).
- **HU007-EST-02** – Comportamento reaproveitado – Os resultados dos filtros também abrem a ficha, e a volta da tela mantém os filtros (CA 01.1, CA 03.4).
- **HU004-PLT-03** – Regra obrigatória – Destino selecionado no navigation rail (CA 01.5, CA 03.8).
- **HT-002** – Regra obrigatória – Dados exibidos e texto das colunas exibidas (RT 05) (CA 02).
- **HT-005** – Regra obrigatória – Nome e UF do município (RT 08) (CA 02.3).
- **DC-005** – Referência – Formato e preenchimento de nomes e contatos (CA 02).
- **HU017-EST-04 (prevista)** – Regra obrigatória – Acrescenta à ficha e à tela do estabelecimento os médicos vinculados e o cruzamento com a base de médicos.

## Protótipo
Figma, arquivo Nuance | Protótipos, seção "HU005-EST-01 – Pesquisar estabelecimentos" (tela 05, ficha no painel; rascunho feito para a HU anterior; falta a tela do estabelecimento): https://www.figma.com/design/ep9npeObQstXMbhI3441Oz/Nuance-%7C-Prot%C3%B3tipos?node-id=82-1209

## Fora do Escopo
- Médicos vinculados e cruzamento entre médico e estabelecimento. Entram com a HU017-EST-04.
- Relacionamento da Nuance com o estabelecimento (HU042-EST-07 e HU043-EST-08).
