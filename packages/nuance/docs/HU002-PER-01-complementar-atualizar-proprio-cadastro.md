# HU002-PER-01 – Complementar e atualizar o próprio cadastro

## Contexto
Usuário logado · Plataforma Nuance · Tela de complemento do cadastro (primeiro acesso) e tela Meu cadastro (menu do usuário)
Item 8 do roadmap (Acesso e plataforma). Nesta release, as contas são criadas pelo desenvolvedor só com nome e e-mail (DC-011).

## História de Usuário
**Como** auxiliar administrativo da Nuance
**Quero** completar meu cadastro no primeiro acesso, se quiser, e mantê-lo atualizado depois, ajustando meu nome e incluindo minha foto e minha data de nascimento
**Para** ser identificado pela foto e pelo nome no navigation rail e, depois, nos históricos de atualização da plataforma

## Notas de Produto
- O cadastro e a edição de usuários pelo admin (PER-05 e PER-07) ficaram fora da Release 1. Esta HU cobre só o próprio cadastro.
- O complemento no primeiro acesso e a manutenção depois foram definidos na revisão do roadmap de 28/11/2026.
- O e-mail não pode ser alterado porque é o login (HU001-PLT-01).
- Depois, a foto vai identificar o autor nos históricos de atualização, em HUs futuras.
- A data de nascimento vai alimentar um calendário de aniversários, numa feature futura. Na Release 1, ela aparece só no próprio cadastro.
- Data de nascimento e foto não dependem da diretriz de LGPD (PC 06), por decisão de 26/11/2026.

## Critérios de Aceite

### CA 01 – Complemento no primeiro acesso
- **CA 01.1** – Depois da troca da senha inicial (HU001-PLT-01, CA 04.6), o sistema exibe a tela de complemento do cadastro, antes da tela inicial.
- **CA 01.2** – A tela tem o título "Complete seus dados cadastrais".
- **CA 01.3** – Abaixo do título, a tela exibe o texto "Confira ou atualize seu nome, data de nascimento e foto de perfil. Esta etapa é opcional e pode ser alterada a qualquer momento em Meu cadastro, no menu do usuário."
- **CA 01.4** – A tela exibe os campos nome, data de nascimento e foto. O nome vem preenchido com o nome da carga inicial (DC-011).
- **CA 01.5** – Os campos seguem as mesmas regras da tela Meu cadastro: nome (CA 04), data de nascimento (CA 05) e foto (CA 06).
- **CA 01.6** – A tela de complemento não exibe o navigation rail. O rail passa a ser exibido a partir da tela inicial (HU004-PLT-03, CA 01.1).
- **CA 01.7** – A tela exibe o botão principal "Salvar alterações" e o botão secundário "Pular etapa".
- **CA 01.8** – O complemento é opcional. O usuário pode seguir para a tela inicial sem alterar nenhum campo.
- **CA 01.9** – Ao clicar em "Salvar alterações", o sistema grava os dados, exibe a tela inicial (HU005-PLT-04) e exibe a mensagem "Cadastro atualizado com sucesso." (a mesma do CA 08.2).
- **CA 01.10** – Ao clicar em "Pular etapa", o sistema exibe a tela inicial sem gravar o que foi preenchido. O cadastro continua com os dados da carga inicial.
- **CA 01.11** – A tela de complemento é exibida só no primeiro login. Ela não volta a ser exibida, nem depois de uma redefinição de senha pelo desenvolvedor (HU001-PLT-01, CA 08). Depois do primeiro login, o cadastro é mantido pela tela Meu cadastro (CA 02).

### CA 02 – Acesso à tela Meu cadastro
- **CA 02.1** – O menu do usuário (HU003-PLT-02, CA 01) exibe a opção de acesso ao próprio cadastro.
- **CA 02.2** – A opção se chama "Meu cadastro".
- **CA 02.3** – Ao clicar na opção, o sistema exibe a tela de cadastro do usuário.

### CA 03 – Dados da tela Meu cadastro
- **CA 03.1** – A tela exibe nome, e-mail, data de nascimento e foto.
- **CA 03.2** – O e-mail é exibido e não pode ser alterado.
- **CA 03.3** – Data de nascimento e foto são opcionais. O cadastro pode ser salvo sem eles.

### CA 04 – Nome
- **CA 04.1** – O usuário pode alterar o nome.
- **CA 04.2** – O nome não pode ficar vazio. Ao salvar com o campo vazio, o sistema exibe a mensagem "Informe seu nome."
- **CA 04.3** – O nome alterado substitui o nome da carga inicial (DC-011) em toda a plataforma.

### CA 05 – Data de nascimento
- **CA 05.1** – O usuário pode incluir, alterar e remover a data de nascimento.
- **CA 05.2** – A data é informada no formato DD/MM/AAAA.
- **CA 05.3** – Data inexistente ou futura não é aceita. O sistema exibe a mensagem "Informe uma data válida."

### CA 06 – Foto
- **CA 06.1** – O usuário pode incluir, trocar e remover a foto.
- **CA 06.2** – A foto é exibida em formato redondo.
- **CA 06.3** – O arquivo da foto tem no máximo 5 MB.
- **CA 06.4** – A tela exibe o texto "Tamanho recomendado: 500 × 500 px. Até 5 MB."
  - **CA 06.4.1** – Imagens com outras dimensões são aceitas.
- **CA 06.5** – Um arquivo acima de 5 MB não é aceito. O sistema exibe a mensagem "A foto deve ter no máximo 5 MB."
- **CA 06.6** – São aceitos os formatos JPG e PNG. Para outro formato, o sistema exibe a mensagem "Use uma foto em JPG ou PNG."
- **CA 06.7** – Uma imagem que não é quadrada é recortada automaticamente no centro e exibida no círculo. O usuário não ajusta o recorte.
- **CA 06.8** – Ao remover a foto, o avatar volta a ser exibido sem foto (CA 07.2).

### CA 07 – Avatar no navigation rail
- **CA 07.1** – Com foto, o item Perfil do navigation rail exibe a foto em formato redondo.
- **CA 07.2** – Sem foto, o item Perfil exibe as iniciais do nome: a primeira letra do primeiro nome e a do último.
- **CA 07.3** – O avatar e o nome exibidos no navigation rail são atualizados logo depois de salvar, sem novo login.

### CA 08 – Salvar e cancelar na tela Meu cadastro
- **CA 08.1** – O botão Salvar grava as alterações de nome, data de nascimento e foto.
- **CA 08.2** – Depois de salvar, o sistema exibe a mensagem "Cadastro atualizado com sucesso."
- **CA 08.3** – O botão Cancelar descarta as alterações não salvas e mantém os dados anteriores.

## Dependências e Referências
- **HU001-PLT-01** – Regra obrigatória – A troca da senha inicial leva à tela de complemento (CA 01.1), e a redefinição de senha não a exibe de novo (CA 01.11). O e-mail é o login (CA 03.2).
- **HU003-PLT-02** – Regra obrigatória – O menu do usuário, onde fica o acesso à tela Meu cadastro (CA 02.1).
- **HU004-PLT-03** – Regra obrigatória – O navigation rail não aparece no complemento (CA 01.6). O item Perfil exibe o avatar e o nome (CA 07).
- **HU005-PLT-04** – Regra obrigatória – A tela inicial, exibida depois do complemento (CA 01.9, CA 01.10).
- **DC-011** – Regra obrigatória – Nome e e-mail vêm da carga inicial (CA 01.4, CA 03.1, CA 04.3).

## Protótipo
Não informado.

## Fora do Escopo
- Alterar o e-mail.

