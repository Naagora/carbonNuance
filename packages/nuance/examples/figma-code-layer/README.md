# Code layer · Nuance navigation rail

Projeto mínimo para criar uma code layer no Figma Design com o `@naagora/design-system`.

- **Por que separado do fork.** O repositório do design system (`Naagora/carbonNuance`) é um fork do monorepo do Carbon, com cerca de 7,7 GB. A code layer aceita repositório de até 3 GB e pasta de até 1 GB, por isso ela usa este projeto.
- **Por que o pacote fica em `vendor/`.** As code layers não aceitam pacotes de registro privado com login, como o registro npm do Figma. O `.tgz` do pacote fica dentro do projeto, e as dependências dele, como `@carbon/react`, vêm do npm público.

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

O exemplo está em `src/App.tsx`. Para ver outro tema, mude `theme` para `g10`, `g90` ou `g100`. Para ver a barra inferior, mude `layout` para `mobile`.

## Atualizar o pacote

1. No fork, gere a versão nova: `yarn build` e `yarn pack --out naagora-design-system-%v.tgz`, em `packages/nuance`.
2. Copie o `.tgz` para `vendor/` e apague o antigo.
3. Ajuste o caminho em `package.json` (`file:./vendor/naagora-design-system-<versão>.tgz`) e rode `npm install`.
