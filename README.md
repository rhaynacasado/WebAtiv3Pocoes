# 🧪 Poções & Soluções – Loja Mágica

Projeto da disciplina SCC0219 - Introdução ao Desenvolvimento Web que simula uma loja de poções com painel administrativo para cadastro, edição e remoção de produtos.

---

## 🚀 Tecnologias

**Front-end**

* HTML5
* CSS3
* JavaScript (Vanilla)
* localStorage (persistência do login)

**Back-end**

* Node.js
* Express.js
* JSON local usado como “banco de dados”

---

## 📌 Funcionalidades

### **Loja (index.html)**

* Exibe todas as poções cadastradas
* Cards padronizados com imagem, preço e botão de compra
* Layout responsivo em grid

### **Admin (admin.html)**

* Login via modal (usuário: *admin*, senha: *1234*)
* Cadastrar novas poções
* Editar poções existentes
* Remover poções
* Validações:

  * Nome e preço obrigatórios
  * Nome único (case-insensitive)
  * Preço numérico
* Mensagens de erro e sucesso
* Formulário muda automaticamente para “modo edição”

---

## 📡 API REST

* **GET /pocoes** – lista todas as poções
* **GET /pocoes/:id** – retorna uma poção
* **POST /pocoes** – cadastra
* **PUT /pocoes/:id** – edita
* **DELETE /pocoes/:id** – remove

---

## ▶️ Como executar

1. Instale dependências:

```
npm install
```

2. Inicie o servidor:

```
node server.js
```

3. Acesse no navegador:

```
http://localhost:3000
```

---

## 📝 Estrutura

```
index.html           → Loja
admin.html           → Painel admin
css/styles.css       → Estilos
js/loja.js           → Lógica da loja
js/admin.js          → Lógica do admin
server.js            → API REST
```

---

## 🧙‍♀️ Autor

Rhayna Christiani Vasconcelos Marques Casado - 13676429