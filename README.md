# ToDo List React

Uma aplicação de lista de tarefas (Todo List) desenvolvida em React com Vite, utilizando Context API para gerenciamento de estado e Bootstrap para estilização.

## 🚀 Funcionalidades

- ✅ Adicionar novas tarefas
- ✅ Marcar tarefas como concluídas
- ✅ Remover tarefas
- ✅ Filtrar tarefas (Todas, Pendentes, Concluídas)
- ✅ Persistência de dados no localStorage
- ✅ Interface responsiva com Bootstrap

## 🛠️ Tecnologias Utilizadas

- **React** 19.1.1 - Biblioteca JavaScript para construção de interfaces
- **Vite** 7.1.0 - Build tool e dev server
- **Bootstrap** 5.3.7 - Framework CSS para estilização
- **Context API** - Gerenciamento de estado global
- **localStorage** - Persistência de dados local
- **ESLint** - Linting e qualidade de código

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) (versão 16 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

## 🔧 Instalação e Execução

1. Clone este repositório:
```bash
git clone https://github.com/seu-usuario/react-todo-list.git
cd react-todo-list
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:5173](http://localhost:5173) no seu navegador.

## 📜 Scripts Disponíveis

- `npm run dev` - Executa a aplicação em modo de desenvolvimento
- `npm run build` - Gera o build de produção
- `npm run preview` - Visualiza o build de produção localmente
- `npm run lint` - Executa o ESLint para verificar a qualidade do código

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Filter.jsx      # Componente de filtros
│   ├── TodoForm.jsx    # Formulário para adicionar tarefas
│   ├── TodoItem.jsx    # Item individual da lista
│   └── TodoList.jsx    # Lista de tarefas
├── context/            # Context API
│   └── TodoContext.jsx # Contexto global das tarefas
├── hooks/              # Custom hooks
│   └── useInput.js     # Hook para gerenciar inputs
├── assets/             # Arquivos estáticos
└── App.jsx            # Componente principal
```


