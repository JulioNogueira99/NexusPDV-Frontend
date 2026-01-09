# 🛒 Nexus PDV Frontend

Sistema de Ponto de Venda (PDV) desenvolvido com Next.js.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [🐳 Docker](https://www.docker.com/get-started)
- [🔧 Dev Containers Extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)

## ⚙️ Configuração

### 1. Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
DOCKER_API_URL=http://nexus-api:8080

// Se estiver rodando sem o DevContainer set como false
REMOTE_CONTAINERS=true
CODESPACES=false
# Adicione outras variáveis de ambiente necessárias aqui
```

> **Nota:** O arquivo `.env.local` não é versionado no Git por questões de segurança. Certifique-se de criar este arquivo antes de iniciar a aplicação.

### 2. Configuração da Rede Docker

Para conectar o frontend com o backend, é necessário criar uma rede Docker e conectar os containers:

1. **Criar a rede Docker:**

```bash
docker network create nexus-network
```

2. **Conectar o container do frontend à rede:**

Após iniciar o Dev Container, execute o seguinte comando substituindo `nome_da_instancia` pelo nome real do seu container:

```bash
docker network connect nexus-network nome_da_instancia
```

> **Dica:** Para descobrir o nome do container, você pode usar o comando `docker ps` ou verificar no Docker Desktop.

3. **Conectar o container do backend à mesma rede:**

```bash
docker network connect nexus-network nome_do_container_backend
```

> **Importante:** Certifique-se de que ambos os containers (frontend e backend) estão na mesma rede `nexus-network` para que possam se comunicar.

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
