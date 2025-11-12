# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

# Gerenciador de Produtos

Projeto React com Vite, TypeScript, Redux Toolkit, Styled Components e Material UI.

## 🚀 Tecnologias

- **React 19** - Biblioteca para construção de interfaces
- **Vite** - Build tool e dev server
- **TypeScript** - Superset JavaScript com tipagem estática
- **Redux Toolkit** - Gerenciamento de estado
- **Material UI** - Biblioteca de componentes UI
- **Styled Components** - CSS-in-JS para estilização
- **Emotion** - CSS-in-JS usado pelo Material UI

## 📁 Estrutura do Projeto

```
src/
├── components/       # Componentes reutilizáveis
├── features/        # Slices do Redux (lógica de estado)
├── pages/           # Páginas da aplicação
├── store/           # Configuração do Redux Store
├── styles/          # Temas e estilos globais
├── types/           # Definições de tipos TypeScript
├── App.tsx          # Componente principal
└── main.tsx         # Ponto de entrada da aplicação
```

## 🛠️ Instalação

As dependências já foram instaladas. Caso precise reinstalar:

```bash
npm install
```

## 🏃 Como Executar

Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## 📦 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a build de produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Executa o linter

## 🎨 Funcionalidades Configuradas

### Redux Toolkit
- Store configurada em `src/store/store.ts`
- Hooks tipados em `src/store/hooks.ts`
- Exemplo de slice em `src/features/exampleSlice.ts`

### Material UI
- Tema customizado em `src/styles/theme.ts`
- ThemeProvider configurado no App.tsx
- CssBaseline para reset de CSS

### Styled Components
- GlobalStyles configurados em `src/styles/GlobalStyles.ts`
- Componentes estilizados de exemplo em `src/components/StyledComponents.ts`
- Tipos TypeScript configurados em `src/types/styled.d.ts`

## 📝 Exemplo de Uso

O projeto inclui um componente Counter de exemplo que demonstra:
- Uso do Redux com hooks tipados (`useAppDispatch`, `useAppSelector`)
- Integração entre Material UI e Styled Components
- Estrutura de componentes reutilizáveis

## 🔧 Próximos Passos

1. Criar suas próprias features/slices no Redux
2. Adicionar rotas com React Router (se necessário)
3. Criar páginas na pasta `pages/`
4. Desenvolver componentes na pasta `components/`
5. Customizar o tema em `src/styles/theme.ts`

## 📚 Documentação

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Material UI](https://mui.com/)
- [Styled Components](https://styled-components.com/)


You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
