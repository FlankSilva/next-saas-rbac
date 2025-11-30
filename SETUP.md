# Documentação de Setup do Monorepo

Este documento descreve todas as configurações realizadas na organização inicial do monorepo **next-saas-rbac** usando Turborepo e pnpm workspaces.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Configurações Realizadas](#configurações-realizadas)
- [Pacotes de Configuração](#pacotes-de-configuração)
- [Arquivos Criados na Raiz](#arquivos-criados-na-raiz)
- [Como Usar](#como-usar)
- [Próximos Passos](#próximos-passos)

## 🎯 Visão Geral

Este projeto é um monorepo configurado com:

- **Turborepo** para gerenciamento de build e tasks
- **pnpm workspaces** para gerenciamento de pacotes
- **ESLint 9** com flat config para linting
- **TypeScript 5.9** para type checking
- **Prettier** para formatação de código

## 📁 Estrutura do Projeto

```
next-saas-rbac/
├── apps/                    # Aplicações do monorepo (a serem criadas)
├── packages/                # Pacotes compartilhados (a serem criados)
├── config/                  # Pacotes de configuração compartilhados
│   ├── eslint-config/       # Configurações ESLint compartilhadas
│   └── typescript-config/   # Configurações TypeScript compartilhadas
├── eslint.config.js         # Configuração ESLint da raiz
├── tsconfig.json            # Configuração TypeScript da raiz
├── package.json             # Configuração principal do monorepo
├── pnpm-workspace.yaml      # Configuração do pnpm workspace
├── turbo.json               # Configuração do Turborepo
└── README.md                # Documentação principal
```

## ⚙️ Configurações Realizadas

### 1. Organização dos Pacotes de Configuração

Os pacotes de configuração foram organizados na pasta `config/` para melhor estruturação do monorepo:

- **`config/eslint-config/`**: Pacote `@saas/eslint-config`
- **`config/typescript-config/`**: Pacote `@saas/typescript-config`

### 2. Correções e Padronizações

#### Nome dos Pacotes

- ✅ Corrigido nome do pacote de `@sass/eslint-config` para `@saas/eslint-config` (mantendo consistência)
- ✅ Mantido `@saas/typescript-config` (já estava correto)

#### Exports do ESLint Config

- ✅ Corrigido export do `next.js` para incluir export default
- ✅ Corrigido uso de `globalIgnores` (substituído por objeto com `ignores` no flat config)

### 3. Configuração do pnpm Workspace

O arquivo `pnpm-workspace.yaml` foi configurado para incluir:

- `apps/*` - Aplicações do monorepo
- `packages/*` - Pacotes compartilhados
- `config/*` - Pacotes de configuração

## 📦 Pacotes de Configuração

### `@saas/eslint-config`

Pacote de configuração ESLint compartilhada usando **ESLint 9** com formato **flat config**.

#### Exports Disponíveis

1. **`@saas/eslint-config/base`**
   - Configuração base para todo o repositório
   - Inclui: ESLint recommended, Prettier, TypeScript ESLint, Turbo plugin
   - Uso: Para arquivos de configuração e scripts na raiz

2. **`@saas/eslint-config/next-js`**
   - Configuração específica para aplicações Next.js
   - Inclui: Base config + React + React Hooks + Next.js plugin
   - Uso: Para apps Next.js

3. **`@saas/eslint-config/react-internal`**
   - Configuração para bibliotecas React
   - Inclui: Base config + React + React Hooks
   - Uso: Para pacotes React compartilhados

#### Dependências

```json
{
  "@eslint/js": "^9.39.1",
  "@next/eslint-plugin-next": "^15.5.0",
  "eslint": "^9.39.1",
  "eslint-config-prettier": "^10.1.1",
  "eslint-plugin-only-warn": "^1.1.0",
  "eslint-plugin-react": "^7.37.5",
  "eslint-plugin-react-hooks": "^5.2.0",
  "eslint-plugin-turbo": "^2.6.0",
  "globals": "^16.5.0",
  "typescript": "^5.9.2",
  "typescript-eslint": "^8.46.3"
}
```

### `@saas/typescript-config`

Pacote de configuração TypeScript compartilhada.

#### Configurações Disponíveis

1. **`base.json`**
   - Configuração base com TypeScript strict mode
   - Target: ES2022
   - Module: NodeNext
   - Uso: Base para todas as outras configurações

2. **`nextjs.json`**
   - Configuração para aplicações Next.js
   - Estende: `base.json`
   - Inclui: Plugin Next.js, JSX preserve, noEmit
   - Uso: Para apps Next.js

3. **`react-library.json`**
   - Configuração para bibliotecas React
   - Estende: `base.json`
   - Inclui: JSX react-jsx
   - Uso: Para pacotes React compartilhados

## 📄 Arquivos Criados na Raiz

### `eslint.config.js`

Configuração ESLint para arquivos na raiz do projeto.

```javascript
import { config as baseConfig } from "@saas/eslint-config/base";

export default [
  ...baseConfig,
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      ".next/**",
      "apps/**",
      "packages/**",
      "config/**",
      "pnpm-lock.yaml",
    ],
  },
];
```

**Propósito**: Lintar apenas arquivos na raiz (como `package.json`, `turbo.json`, etc.), ignorando apps, packages e config que têm suas próprias configurações.

### `tsconfig.json`

Configuração TypeScript para a raiz do projeto.

```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "extends": "@saas/typescript-config/base.json",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {}
  },
  "include": [],
  "exclude": ["node_modules", "dist", ".next", "apps", "packages", "config"]
}
```

**Propósito**: Configuração TypeScript base para a raiz, excluindo apps/packages que têm suas próprias configurações.

### Atualizações no `package.json`

#### Scripts Adicionados

```json
{
  "scripts": {
    "build": "turbo run build",
    "dev": "turbo run dev",
    "lint": "turbo run lint",
    "lint:root": "eslint .", // ← Novo: Lintar arquivos da raiz
    "format": "prettier --write \"**/*.{ts,tsx,md}\"",
    "check-types": "turbo run check-types"
  }
}
```

#### Dependências Adicionadas

```json
{
  "devDependencies": {
    "prettier": "^3.6.2",
    "turbo": "^2.6.1",
    "typescript": "5.9.2",
    "eslint": "^9.39.1", // ← Adicionado
    "@saas/eslint-config": "workspace:*", // ← Já estava, mantido
    "@saas/typescript-config": "workspace:*" // ← Já estava, mantido
  }
}
```

## 🚀 Como Usar

### Para Criar um Novo App Next.js

1. **Criar a estrutura do app**:

   ```bash
   mkdir -p apps/meu-app
   cd apps/meu-app
   ```

2. **Criar `package.json`**:

   ```json
   {
     "name": "meu-app",
     "version": "0.1.0",
     "private": true,
     "scripts": {
       "dev": "next dev",
       "build": "next build",
       "lint": "eslint .",
       "check-types": "tsc --noEmit"
     },
     "dependencies": {
       "next": "^16.0.1",
       "react": "^19.2.0",
       "react-dom": "^19.2.0"
     },
     "devDependencies": {
       "@saas/eslint-config": "workspace:*",
       "@saas/typescript-config": "workspace:*",
       "eslint": "^9.39.1",
       "typescript": "5.9.2"
     }
   }
   ```

3. **Criar `eslint.config.js`**:

   ```javascript
   import { nextJsConfig } from "@saas/eslint-config/next-js";

   export default nextJsConfig;
   ```

4. **Criar `tsconfig.json`**:
   ```json
   {
     "extends": "@saas/typescript-config/nextjs.json",
     "compilerOptions": {
       "baseUrl": ".",
       "paths": {
         "@/*": ["./*"]
       }
     },
     "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"]
   }
   ```

### Para Criar um Novo Pacote React

1. **Criar a estrutura do pacote**:

   ```bash
   mkdir -p packages/meu-pacote
   cd packages/meu-pacote
   ```

2. **Criar `package.json`**:

   ```json
   {
     "name": "@saas/meu-pacote",
     "version": "0.1.0",
     "private": true,
     "main": "./index.ts",
     "types": "./index.ts",
     "scripts": {
       "lint": "eslint .",
       "check-types": "tsc --noEmit"
     },
     "devDependencies": {
       "@saas/eslint-config": "workspace:*",
       "@saas/typescript-config": "workspace:*",
       "eslint": "^9.39.1",
       "typescript": "5.9.2"
     }
   }
   ```

3. **Criar `eslint.config.js`**:

   ```javascript
   import { config } from "@saas/eslint-config/react-internal";

   export default config;
   ```

4. **Criar `tsconfig.json`**:
   ```json
   {
     "extends": "@saas/typescript-config/react-library.json",
     "compilerOptions": {
       "baseUrl": ".",
       "outDir": "./dist"
     },
     "include": ["**/*.ts", "**/*.tsx"],
     "exclude": ["node_modules", "dist"]
   }
   ```

## 📝 Comandos Disponíveis

### Na Raiz do Projeto

```bash
# Instalar dependências
pnpm install

# Executar lint em todos os apps/packages
pnpm lint

# Executar lint apenas na raiz
pnpm lint:root

# Executar build em todos os apps/packages
pnpm build

# Executar dev em todos os apps/packages
pnpm dev

# Verificar tipos em todos os apps/packages
pnpm check-types

# Formatar código
pnpm format
```

## ✅ Checklist de Configuração

- [x] Estrutura de pastas organizada (`config/` para pacotes de config)
- [x] Nomes dos pacotes padronizados (`@saas/*`)
- [x] ESLint configurado com flat config (ESLint 9)
- [x] TypeScript configurado com configurações compartilhadas
- [x] `eslint.config.js` criado na raiz
- [x] `tsconfig.json` criado na raiz
- [x] Scripts adicionados ao `package.json` da raiz
- [x] Dependências corretas no `package.json` da raiz
- [x] pnpm workspace configurado corretamente
- [x] Turborepo configurado

## 🎯 Próximos Passos

1. **Criar aplicações**:
   - Criar apps Next.js em `apps/`
   - Configurar cada app com `eslint.config.js` e `tsconfig.json`

2. **Criar pacotes compartilhados**:
   - Criar pacotes React em `packages/`
   - Configurar cada pacote com suas respectivas configurações

3. **Configurar CI/CD**:
   - Adicionar workflows para lint, type-check e build
   - Configurar remote caching do Turborepo

4. **Documentação**:
   - Atualizar README.md com informações específicas do projeto
   - Documentar convenções de código

## 📚 Referências

- [Turborepo Documentation](https://turborepo.org/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [ESLint Flat Config](https://eslint.org/docs/latest/use/configure/configuration-files-new)
- [TypeScript Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)

---

**Última atualização**: Configuração inicial do monorepo concluída ✅
