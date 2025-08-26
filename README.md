# 📦 Sistema de Controle de Estoque (Front-end)

Este projeto é o **front-end** de um sistema de **Controle de Estoque**, desenvolvido em **Vue 3 + Vite + Pinia + Vue Router**.

Permite cadastrar, listar, editar e remover produtos, registrar **entradas e saídas** de estoque e gerar relatórios simples (como produtos abaixo do estoque mínimo).

---

## 🚀 Funcionalidades

- **Cadastro de produtos** (nome, SKU, categoria, estoque mínimo, preço).

- **Listagem e pesquisa** de produtos por nome, SKU ou categoria.

- **Atualização e remoção** de produtos existentes.

- **Movimentações de estoque**:

    - Entrada (aumenta saldo).

    - Saída (diminui saldo, impedindo estoque negativo).

- **Relatórios**:

    - Produtos com baixo estoque.

    - Total de itens por categoria.

    - Movimentações recentes (histórico).

- **Persistência local** com `localStorage` (pode ser trocado por API futuramente).

---

## 🛠️ Tecnologias utilizadas

- [Vue 3](https://vuejs.org/)

- [Vite](https://vitejs.dev/)

- [Pinia](https://pinia.vuejs.org/)

- [Vue Router](https://router.vuejs.org/)

- [UUID](https://www.npmjs.com/package/uuid) (para gerar IDs únicos)

---

## 📂 Estrutura de pastas
- src/
- components/          # Componentes reutilizáveis
- pages/               # Páginas principais do sistema
- router/              # Configuração das rotas
- services/            # Mock de persistência (localStorage)
- stores/              # Stores Pinia (produtos e movimentações)
- App.vue              # Componente raiz
- main.js              # Bootstrap do Vue

---
## ⚙️ Requisitos
- **Node.js**
- Versão mínima: **16.14.0**
- Compatível também com Node **20.19+** ou **22.12+**
- **npm** ou **yarn**
---
## ▶️ Como rodar o projeto
1. Clone este repositório:
  ```bash
  git clone https://github.com/seu-usuario/proj-final-des-sis-esthermynssen.git
  cd proj-final-des-sis-esthermynssen
  ```
     
2. Instale as dependências:
  ```bash
    npm install
```
3. Rode em modo de desenvolvimento:
     ```bash
   npm run dev
   ```
   
4. Acesse no navegador:
    ```bash
   http://localhost:5173
   ```

5. Para gerar a build de produção:
    ```bash
    npm run build
    ```

6. Para rodar a build:
    ```bash
    npm run preview
    ```

📖 Navegação do sistema
- /produtos → Listagem e busca de produtos
- /produtos/novo → Cadastro de novo produto
- /produtos/:id → Edição de produto existente
- /movimentacoes → Registro de entradas e saídas + histórico
- /relatorios → Relatórios de estoque

---
👨‍💻 Autor
Projeto desenvolvido como parte de disciplina de Desenvolvimento de Sistemas.
Front-end implementado em Vue 3 por Esther Mynssen.

