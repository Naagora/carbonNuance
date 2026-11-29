# HU001-PLT-01 – Acessar a plataforma com e-mail e senha

## Contexto
Usuário com conta cadastrada e sem sessão ativa · Plataforma Nuance · Tela de login
Item 8 do roadmap (Acesso e plataforma). É a entrada para todas as telas da Release 1.

## História de Usuário
**Como** auxiliar administrativo da Nuance
**Quero** entrar na plataforma com meu e-mail corporativo e minha senha
**Para** acessar as bases de médicos, estabelecimentos e contatos com uma conta individual, restrita a quem tem e-mail da Nuance

## Notas de Produto
- O acesso é restrito ao domínio da empresa. Essa restrição impede usuários externos. Se o uso externo futuro se confirmar (PC 07), a regra precisa ser revista.
- Na Release 1, as contas são criadas pelo desenvolvedor, por carga inicial e sem tela, a partir da lista da DC-011. O cadastro de usuários pelo admin (PER-05) ficou fora da release.
- Cada conta recebe uma senha inicial própria, gerada pelo desenvolvedor e repassada ao usuário como descreve a DC-011. A troca obrigatória faz o usuário passar a ter uma senha que só ele conhece.
- Nesta release, quem esquece a senha pede ao desenvolvedor que a redefina.
- A regra da nova senha dá mais peso ao tamanho, porque uma senha longa é mais difícil de descobrir do que uma senha curta com símbolos.
- A senha inicial não fica guardada em texto legível (RNF 01). Por isso, a regra de ser diferente da senha inicial não é indicada durante a digitação e só é verificada ao salvar.

## Critérios de Aceite

### CA 01 – Tela de login
- **CA 01.1** – A tela de login exibe os campos E-mail e Senha.
- **CA 01.2** – O campo Senha começa com os caracteres digitados ocultos.
- **CA 01.3** – O acesso é liberado só quando o e-mail é de uma conta cadastrada e a senha é a dessa conta.
- **CA 01.4** – O usuário pode mostrar e ocultar os caracteres do campo Senha.

### CA 02 – E-mail
- **CA 02.1** – São aceitos apenas e-mails do domínio nuancemed.com.br.
- **CA 02.2** – O e-mail é aceito com letras maiúsculas ou minúsculas. Fulano@NuanceMed.com.br e fulano@nuancemed.com.br são o mesmo e-mail.
- **CA 02.3** – Ao informar um e-mail de outro domínio, o acesso não é liberado e o sistema exibe a mensagem "Use seu e-mail @nuancemed.com.br para entrar."

### CA 03 – E-mail ou senha incorretos
- **CA 03.1** – Quando o e-mail é do domínio, mas não tem conta cadastrada, o acesso não é liberado e o sistema exibe a mensagem "E-mail ou senha incorretos."
- **CA 03.2** – Quando a senha não corresponde à conta, o acesso não é liberado e o sistema exibe a mesma mensagem do CA 03.1.

### CA 04 – Primeiro acesso
- **CA 04.1** – O usuário entra pela primeira vez com a senha inicial da conta, definida pelo desenvolvedor na criação da conta (DC-011).
- **CA 04.2** – Depois do login com a senha inicial, o sistema exibe a tela de troca de senha.
- **CA 04.3** – Enquanto a senha inicial não for trocada, o usuário não acessa nenhuma outra tela da plataforma.
- **CA 04.4** – Se o usuário sair sem trocar a senha, a troca é exigida de novo no próximo login.
- **CA 04.5** – Depois da troca, o acesso é feito só com a nova senha. A senha inicial deixa de funcionar.
- **CA 04.6** – Depois da troca, o sistema exibe a tela de complemento do cadastro (HU002-PER-01, CA 01), antes da tela inicial.
- **CA 04.7** – Depois de salvar ou pular o complemento, o sistema exibe a tela inicial (HU005-PLT-04; HU002-PER-01, CA 01.9 e CA 01.10).

### CA 05 – Troca da senha
- **CA 05.1** – A tela de troca exibe os campos Nova senha e Confirmar nova senha.
- **CA 05.2** – A senha atual não é pedida.
- **CA 05.3** – Os dois campos começam com os caracteres digitados ocultos.
- **CA 05.4** – A nova senha tem de 10 a 64 caracteres.
- **CA 05.5** – A nova senha tem pelo menos uma letra maiúscula, uma letra minúscula e um número. Símbolos são aceitos, mas não obrigatórios.
- **CA 05.6** – A nova senha é diferente da senha inicial.
- **CA 05.7** – O valor do campo Confirmar nova senha é igual ao do campo Nova senha.
- **CA 05.8** – As regras dos CA 05.4 a 05.6 ficam visíveis na tela de troca, como definido no CA 09.
- **CA 05.9** – Ao salvar, quando uma regra não é atendida, a troca não é concluída e o sistema exibe a mensagem correspondente:
  - **CA 05.9.1** – Tamanho ou composição: "A senha deve ter de 10 a 64 caracteres, com pelo menos uma letra maiúscula, uma minúscula e um número."
  - **CA 05.9.2** – Igual à senha inicial: "A nova senha deve ser diferente da senha inicial."
  - **CA 05.9.3** – Confirmação diferente: "As senhas não coincidem."
- **CA 05.10** – O usuário pode mostrar e ocultar os caracteres de cada um dos dois campos.

### CA 06 – Bloqueio por tentativas
- **CA 06.1** – Depois de 5 tentativas seguidas com senha incorreta na mesma conta, a conta é bloqueada.
- **CA 06.2** – A contagem de tentativas volta a zero a cada login com a senha correta.
- **CA 06.3** – Com a conta bloqueada, o acesso não é liberado, mesmo com a senha correta.
- **CA 06.4** – Com a conta bloqueada, o sistema exibe a mensagem "Conta bloqueada por excesso de tentativas. Tente de novo em 15 minutos."
- **CA 06.5** – O bloqueio termina sozinho 15 minutos depois.

### CA 07 – Acesso com senha própria
- **CA 07.1** – Com e-mail e senha corretos de uma conta que já trocou a senha inicial, o acesso é liberado sem passar pela troca de senha.
- **CA 07.2** – Depois do login, o sistema exibe a tela inicial (HU005-PLT-04), sem passar pela troca de senha nem pelo complemento do cadastro, que são exclusivos do primeiro acesso (CA 04).

### CA 08 – Redefinição de senha pelo desenvolvedor
- **CA 08.1** – Quando o desenvolvedor redefine a senha de uma conta, a conta recebe uma nova senha inicial.
- **CA 08.2** – No login seguinte, a troca é exigida, como no primeiro acesso (CA 04 e CA 05).
- **CA 08.3** – A redefinição desbloqueia a conta.

### CA 09 – Requisitos da nova senha
- **CA 09.1** – A tela de troca exibe a lista "Requisitos da nova senha", com quatro itens: "De 10 a 64 caracteres", "Pelo menos uma letra maiúscula", "Pelo menos uma letra minúscula" e "Pelo menos um número".
- **CA 09.2** – Cada item exibe um ícone de check verde quando o requisito é atendido pelo valor do campo Nova senha.
- **CA 09.3** – Cada item exibe um ícone de close vermelho enquanto o requisito não é atendido.
- **CA 09.4** – Os ícones são atualizados conforme o usuário digita no campo Nova senha.
- **CA 09.5** – Com o campo Nova senha vazio, todos os itens exibem o ícone de close vermelho.
- **CA 09.6** – Abaixo da lista, a tela exibe o texto "A nova senha também deve ser diferente da senha inicial. Símbolos são aceitos, mas não obrigatórios."
- **CA 09.7** – A regra do CA 05.6 não tem ícone e é verificada só ao salvar (CA 05.9.2).

### CA 10 – Sair da troca de senha
- **CA 10.1** – A tela de troca exibe o botão Sair ao lado do botão de salvar a nova senha.
- **CA 10.2** – Ao tocar em Sair, o sistema exibe a tela de login.
- **CA 10.3** – Depois de sair, a senha inicial continua valendo e a troca é exigida no próximo login (CA 04.4).

## Requisitos Não Funcionais
- **RNF 01** – A senha não é guardada em texto legível. Nem quem administra o sistema consegue consultá-la.

## Dependências e Referências
- **DC-011** – Regra obrigatória – A criação das contas, a senha inicial e a redefinição seguem o processo da documentação de usuários iniciais (CA 01.3, CA 04.1, CA 08.1).
- **HU002-PER-01** – Regra obrigatória – A tela de complemento do cadastro, exibida só no primeiro acesso, depois da troca da senha inicial (CA 04.6, CA 04.7, CA 07.2).
- **HU003-PLT-02** – Regra obrigatória – A duração da sessão e a saída nas telas da plataforma são definidas na HU de sair e sessão. A saída da tela de troca está definida nesta HU (CA 10).
- **HU004-PLT-03** – Regra obrigatória – A troca da senha inicial e o complemento do cadastro não exibem o navigation rail.
- **HU005-PLT-04** – Regra obrigatória – A tela exibida depois do login é definida na HU da tela inicial (CA 04.7, CA 07.2).

## Protótipo
Figma, arquivo Nuance | Protótipos, página "Loguin e Primeiro Acesso":
- Login e estados de erro (telas 01 a 04): https://www.figma.com/design/ep9npeObQstXMbhI3441Oz/Nuance-%7C-Prot%C3%B3tipos?node-id=46-1155
- Troca da senha inicial e estados de erro (telas 05, 05b e 06 a 08): https://www.figma.com/design/ep9npeObQstXMbhI3441Oz/Nuance-%7C-Prot%C3%B3tipos?node-id=46-1217

O protótipo ainda não tem a passagem da troca de senha para o complemento do cadastro (CA 04.6 e CA 04.7).

## Fora do Escopo
- Recuperação de senha pelo próprio usuário ("Esqueci minha senha"). Nesta release, a senha é redefinida pelo desenvolvedor.

