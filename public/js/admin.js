// -------------------------
// LOGIN
// -------------------------

const modal = document.getElementById("loginModal");

// Credenciais fixas, já que espera-se apenas um usuário admin
const LOGIN = "admin";
const SENHA = "1234";

// Se não estiver logado, mostrar o modal
function verificarLogin() {
  if (localStorage.getItem("adminLogado") !== "true") {
    modal.style.display = "flex";
  } else {
    modal.style.display = "none";
  }
}

// Tentar fazer login
function fazerLogin() {
  const user = document.getElementById("user").value.trim();
  const pass = document.getElementById("pass").value.trim();

  if (user === LOGIN && pass === SENHA) {
    localStorage.setItem("adminLogado", "true");
    modal.style.display = "none";
    carregarAdmin();
  } else {
    alert("Usuário ou senha incorretos!");
  }
}

// Permitir ENTER para enviar o formulário de login
function addEnterHandler(idOrElement, fn) {
  const el = typeof idOrElement === "string" ? document.getElementById(idOrElement) : idOrElement;
  if (!el) return;
  el.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      ev.preventDefault();
      fn();
    }
  });
}
addEnterHandler("user", fazerLogin);
addEnterHandler("pass", fazerLogin);

// -------------------------
// CRUD DE POÇÕES
// -------------------------

async function carregarAdmin() {
  verificarLogin(); // garante login SEMPRE

  if (localStorage.getItem("adminLogado") !== "true") return;

  try {
    const resp = await fetch("/pocoes");
    if (!resp.ok) throw new Error("Erro ao carregar poções");
    const pocoes = await resp.json();

    const area = document.getElementById("lista-admin");
    area.innerHTML = "";

    pocoes.forEach(p => {
      area.innerHTML += `
        <div class="card" data-id="${p.id}">
          <img src="${p.imagem || 'https://via.placeholder.com/300x180?text=Sem+Imagem'}">
          <h3>${escapeHtml(p.nome)}</h3>
          <p>${escapeHtml(p.descricao || "")}</p>
          <p class="preco">${p.preco} moedas</p>
          <div class="card-actions">
            <button class="edit-btn" data-id="${p.id}">Editar</button>
            <button class="remove-btn" data-id="${p.id}">Remover</button>
          </div>
        </div>`;
    });

    ligarBotoes();
  } catch (err) {
    console.error(err);
    showMessage("Erro ao carregar poções.", "erro");
  }
}

// Permitir ENTER para enviar o formulário de cadastro de poção
["nome", "descricao", "imagem", "preco"].forEach(id => addEnterHandler(id, cadastrar));

function ligarBotoes() {
  const area = document.getElementById("lista-admin");

  // registrar o listener apenas uma vez
  if (area.dataset.ligado === "1") return;
  area.addEventListener("click", (ev) => {
    const btn = ev.target;

    if (btn.matches(".edit-btn")) {
      editar(Number(btn.dataset.id));
    } else if (btn.matches(".remove-btn")) {
      if (confirm("Deseja realmente remover essa poção?")) {
        remover(Number(btn.dataset.id));
      }
    }
  });

  area.dataset.ligado = "1";
}

function escapeHtml(str) {
  if (!str) return "";
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Formulário de cadastro de poção
async function cadastrar() {
  if (localStorage.getItem("adminLogado") !== "true") {
    modal.style.display = "flex";
    return;
  }

  const nome = document.getElementById("nome").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const imagem = document.getElementById("imagem").value.trim();
  const preco = document.getElementById("preco").value.trim();
  const msg = document.getElementById("mensagem");

  msg.style.display = "none";

  let url = "/pocoes";
  let metodo = "POST";

  if (window.editandoID) {
    url = `/pocoes/${window.editandoID}`;
    metodo = "PUT";
  }

  try {
    const resp = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, descricao, imagem, preco })
    });

    const dados = await resp.json();

    if (!resp.ok) {
      showMessage(dados.error || "Erro no servidor.", "erro");
      return;
    }

    showMessage(window.editandoID ? "Poção editada!" : "Poção cadastrada!", "sucesso");

    window.editandoID = null;
    atualizarModoCadastro();
    clearFormFields();
    carregarAdmin();

  } catch (err) {
    console.error(err);
    showMessage("Erro de conexão.", "erro");
  }
}

// Formulário de edição de poção
async function editar(id) {
  try {
    const resp = await fetch(`/pocoes/${id}`);
    const p = await resp.json();

    document.getElementById("nome").value = p.nome;
    document.getElementById("descricao").value = p.descricao || "";
    document.getElementById("imagem").value = p.imagem || "";
    document.getElementById("preco").value = p.preco;

    window.editandoID = id;
    document.getElementById("titulo-form").textContent = "Editar Poção";
    document.getElementById("btn-salvar").textContent = "Salvar Alterações";
    document.getElementById("btn-cancelar").style.display = "inline-block";
    document.querySelector(".formulario").classList.add("editando");

    // Sobe para o formulário para editar a poção
    window.scrollTo({ top: 0, behavior: "smooth" });

  } catch (err) {
    console.error(err);
    showMessage("Erro ao carregar poção.", "erro");
  }
}

// Cancelar edição
function cancelarEdicao() {
  window.editandoID = null;
  clearFormFields();
  atualizarModoCadastro();
  document.getElementById("mensagem").style.display = "none";
}

// Remover poção
async function remover(id) {
  try {
    const resp = await fetch(`/pocoes/${id}`, { method: "DELETE" });
    if (!resp.ok) {
      showMessage("Erro ao remover.", "erro");
      return;
    }
    showMessage("Poção removida.", "sucesso");
    carregarAdmin();
  } catch {
    showMessage("Erro ao remover.", "erro");
  }
}

function clearFormFields() {
  document.getElementById("nome").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("imagem").value = "";
  document.getElementById("preco").value = "";
}

function atualizarModoCadastro() {
  document.getElementById("titulo-form").textContent = "Cadastrar Poção";
  document.getElementById("btn-salvar").textContent = "Cadastrar";
  document.getElementById("btn-cancelar").style.display = "none";
  document.querySelector(".formulario").classList.remove("editando");
}

// Mostrar mensagem temporária de sucesso
function showMessage(text, tipo = "sucesso") {
  const msg = document.getElementById("mensagem");
  msg.textContent = text;
  msg.className = `msg ${tipo}`;
  msg.style.display = "block";
  clearTimeout(window._timeout);
  window._timeout = setTimeout(() => msg.style.display = "none", 3500);
}

// Inicializar
verificarLogin();
carregarAdmin();