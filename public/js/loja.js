// Carregar poções da loja do servidor e exibi-las
async function carregarPocoes() {
  const resp = await fetch("/pocoes");
  const pocoes = await resp.json();

  const area = document.getElementById("lista-pocoes");
  area.innerHTML = "";
  
  // Utilizou-se innerHTML para adicionar cada poção, pois não tem muito texto a ser adicionado
  pocoes.forEach(p => {
    area.innerHTML += `
      <div class="card">
        <img src="${p.imagem}">
        <h3>${p.nome}</h3>
        <p>${p.descricao}</p>
        <p class="preco">${p.preco} moedas</p>
        <button class="comprar-btn">Comprar</button>
      </div>`;
  });
}

carregarPocoes();