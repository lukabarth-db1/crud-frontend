# 🖥️ UserManagement — Frontend

Interface web para o CRUD de gerenciamento de usuários, construída com **React 19**, **Vite 6** e **Tailwind CSS 4**.

---

## 🚀 Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 19 | UI |
| Vite | 6 | Bundler / Dev Server |
| Tailwind CSS | 4 | Estilização |

---

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) (v18 ou superior)
- Backend [UserManagement API](../crud) rodando em `http://localhost:5071`

---

## ⚙️ Como executar

### 1. Instale as dependências

```bash
npm install
```

### 2. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: **`http://localhost:5173`**

> O Vite está configurado com proxy: requisições para `/api/*` são redirecionadas automaticamente para `http://localhost:5071`, eliminando problemas de CORS.

### 3. Build de produção

```bash
npm run build
```

Os arquivos gerados ficam na pasta `dist/`.

---

## 📁 Estrutura

```
src/
├── api/
│   └── users.js          # Chamadas à API REST + tratamento de erros
├── components/
│   ├── ConfirmDialog.jsx  # Modal de confirmação para remoção
│   ├── Toast.jsx          # Notificação temporária de sucesso/erro
│   └── UserForm.jsx       # Modal de criação e edição de usuários
├── pages/
│   └── UsersPage.jsx      # Página principal com toda a lógica de estado
├── App.jsx
├── index.css
└── main.jsx
```

---

## ✨ Funcionalidades

- **Listar** todos os usuários em tabela (nome, e-mail, datas)
- **Criar** usuário via modal
- **Editar** usuário via modal pré-preenchido
- **Remover** usuário com diálogo de confirmação
- Exibição de **erros de validação** da API (422) inline no formulário
- **Toast** de sucesso/erro com auto-dismiss
- Estados de **loading** em todas as operações assíncronas
- Tela de **erro** ao falhar o carregamento, com botão "Tentar novamente"
- Estado **vazio** quando não há usuários cadastrados
