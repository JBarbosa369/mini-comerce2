async function produtos () {
    const resposta = await fetch ('https://fakestoreapi.com/products');
    const data = await resposta.json();
    const container = document.querySelector('.grid');

    data.forEach((card) => {
        container.innerHTML += `
            <div class="card">
                <img src="${card.image}" alt="${card.title}">
                <div class="card-content">
                    <h3>${card.title}</h3>
                    <p class="price">R$ ${card.price.toFixed(2)}</p>
                    <button>Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
    });
}
produtos();

