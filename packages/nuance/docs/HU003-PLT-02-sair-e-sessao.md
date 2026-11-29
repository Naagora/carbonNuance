# HU003-PLT-02 – Sair da plataforma e duração da sessão

## Contexto
Usuário com sessão ativa · Plataforma Nuance · Navigation rail, menu do usuário e telas depois do login
Item 8 do roadmap (Acesso e plataforma). A saída da tela de troca de senha já está definida na HU001-PLT-01 (CA 10).

## História de Usuário
**Como** auxiliar administrativo da Nuance
**Quero** sair da plataforma ao terminar e ter a sessão encerrada depois de um tempo sem uso
**Para** que ninguém acesse as bases com a minha conta num computador deixado aberto

## Notas de Produto
- O login não tem segundo fator, e a senha é redefinida pelo desenvolvedor nesta release. A duração da sessão compensa parte desse risco.
- Na Release 1, o que não foi salvo se perde quando a sessão expira. Guardar rascunho será avaliado nas HUs de formulário longo, como o registro das interações de recrutamento (REC-01) e das anotações e interações do contato (CONT-05).

## Critérios de Aceite

### CA 01 – Menu do usuário
- **CA 01.1** – Ao clicar no item Perfil do navigation rail, o sistema abre o menu do usuário.
- **CA 01.2** – O menu do usuário exibe a opção Sair.
- **CA 01.3** – O menu do usuário exibe a opção de acesso ao próprio cadastro (HU002-PER-01, CA 02).
- **CA 01.4** – O menu é fechado quando o usuário clica fora dele ou clica de novo no item Perfil.

### CA 02 – Sair
- **CA 02.1** – Ao clicar em Sair, a sessão é encerrada.
- **CA 02.2** – Depois de sair, o sistema exibe a tela de login (HU001-PLT-01).
- **CA 02.3** – Depois de sair, nenhuma tela da plataforma é exibida sem um novo login, inclusive pelo botão voltar do navegador.

### CA 03 – Duração da sessão
- **CA 03.1** – A sessão começa no login.
- **CA 03.2** – A sessão expira depois de 1 hora e 30 minutos sem uso.
- **CA 03.3** – A sessão expira 9 horas depois do login, mesmo com uso.
- **CA 03.4** – Conta como uso clicar, digitar, rolar a tela ou navegar entre telas da plataforma, em qualquer aba aberta.
- **CA 03.5** – A cada uso, a contagem do CA 03.2 recomeça.

### CA 04 – Sessão expirada
- **CA 04.1** – Quando a sessão expira, o sistema exibe a tela de login.
- **CA 04.2** – Depois que a sessão expira, nenhuma ação na plataforma é executada sem novo login, mesmo que a tela continue aberta.
- **CA 04.3** – A tela de login é exibida no momento em que a sessão expira, sem esperar uma ação do usuário.
- **CA 04.4** – Junto com a tela de login, o sistema exibe a notificação "Sua sessão expirou."
- **CA 04.5** – A notificação não some sozinha. Ela só é fechada quando o usuário clica para fechá-la.
- **CA 04.6** – O que estava sendo preenchido e não foi salvo antes da expiração se perde.
- **CA 04.7** – A notificação deixa de ser exibida quando o usuário entra de novo.
- **CA 04.8** – Depois do novo login, o sistema exibe sempre a tela inicial (HU001-PLT-01, CA 07.2), e não a tela em que o usuário estava quando a sessão expirou.

### CA 05 – Aviso antes da expiração
- **CA 05.1** – Cinco minutos antes de a sessão expirar por falta de uso, o sistema exibe o aviso "Sua sessão vai expirar em 5 minutos por falta de uso.", com os botões "Continuar conectado" e "Sair".
- **CA 05.2** – Ao clicar em "Continuar conectado", o aviso é fechado e a contagem do CA 03.2 recomeça.
- **CA 05.3** – Ao clicar em "Sair", o comportamento é o do CA 02.
- **CA 05.4** – Sem resposta ao aviso, a sessão expira como no CA 04.
- **CA 05.5** – Dez minutos antes do limite de 9 horas, o sistema exibe o aviso "Sua sessão vai expirar em 10 minutos. Salve o que estiver preenchendo." Esse aviso não estende a sessão.

### CA 06 – Uma sessão por conta
- **CA 06.1** – A conta tem uma única sessão ativa por vez. A mesma conta não fica conectada em dois navegadores ou computadores ao mesmo tempo.
- **CA 06.2** – As abas do mesmo navegador usam a mesma sessão.
- **CA 06.3** – Um novo login em outro navegador ou computador encerra a sessão anterior.
- **CA 06.4** – No navegador da sessão encerrada, o sistema exibe a tela de login com a notificação "Sua sessão foi encerrada porque sua conta entrou em outro navegador ou computador."
  - **CA 06.4.1** – Essa notificação segue os CA 04.5 e CA 04.7.

## Dependências e Referências
- **HU001-PLT-01** – Regra obrigatória – A tela de login (CA 02.2, CA 04.1, CA 06.4) e a tela exibida depois do login (CA 04.8, que reaproveita o CA 07.2 da HU001). A saída da troca de senha está definida no CA 10 da HU001.
- **HU004-PLT-03** – Regra obrigatória – O navigation rail e o item Perfil (CA 01.1).
- **HU002-PER-01** – Regra obrigatória – A opção Meu cadastro no menu do usuário (CA 01.3).

## Protótipo
Não informado.
