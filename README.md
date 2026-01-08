# 🛒 Nexus PDV Frontend

Sistema de Ponto de Venda (PDV) desenvolvido com Next.js.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [🐳 Docker](https://www.docker.com/get-started)
- [🔧 Dev Containers Extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)

## 🚀 Como Executar

### 1. Abrir o Projeto no Dev Container

1. Abra o projeto no Cursor/VS Code
2. Pressione **F1** para abrir a paleta de comandos
3. Digite e selecione: **Dev Containers: Reopen in Container**
4. Aguarde o container ser construído e iniciado

### 2. Iniciar o Servidor de Desenvolvimento

Quando o container estiver pronto:

1. Abra o terminal integrado
2. Execute o comando:

```bash
npm run dev
```

3. Acesse a aplicação em: [http://localhost:3000](http://localhost:3000)

## 🛠️ Tecnologias

### Core
- ⚛️ **Next.js** 16.1.1 - Framework React para produção
- ⚛️ **React** 19.2.3 - Biblioteca JavaScript para interfaces
- 📘 **TypeScript** - Tipagem estática

### UI/UX
- 🎨 **shadcn/ui** - Componentes de UI reutilizáveis construídos com Radix UI e Tailwind CSS
- 🎨 **Tailwind CSS** - Framework CSS utilitário
- 🧩 **Radix UI** - Componentes acessíveis e sem estilo (base do shadcn/ui)
- 🎭 **Lucide React** - Ícones
- 🌓 **next-themes** - Suporte a temas claro/escuro

### Formulários e Validação
- 📝 **React Hook Form** - Gerenciamento de formulários
- ✅ **Zod** - Validação de esquemas
- 🔗 **@hookform/resolvers** - Integração Zod com React Hook Form

### Outras Bibliotecas
- 📊 **Recharts** - Gráficos e visualizações
- 📋 **@tanstack/react-table** - Tabelas avançadas
- 🎯 **@dnd-kit** - Drag and drop
- 🔔 **Sonner** - Notificações toast

### Desenvolvimento
- 🐳 **Docker** - Containerização
- 📦 **Dev Containers** - Ambiente de desenvolvimento consistente

## 📝 Observações

- O projeto utiliza Dev Containers para garantir um ambiente de desenvolvimento consistente
- Todas as dependências são gerenciadas automaticamente dentro do container
- Certifique-se de que o Docker está em execução antes de abrir o projeto
- O container executa automaticamente `npm install` após ser criado

## 📜 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria uma build de produção
- `npm run start` - Inicia o servidor de produção
- `npm run lint` - Executa o linter ESLint

---

Desenvolvido com 💙 pela equipe Nexus