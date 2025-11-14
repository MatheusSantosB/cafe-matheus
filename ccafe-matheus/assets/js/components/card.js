
const createCard = (coffee) => {
    const html = `
        <img src="${coffee.image}" class="card-img-top" alt="...">
        <div class="card-body">
            <h5 class="card-title">${coffee.title}</h5>
            <p class="card-text">${coffee.description}</p>  
            <div id="container_ingredientes">
                <h6>Ingredientes:</h6>
                <ul id="ingredientes" class="list-group list-group-flush">
                    ${coffee.ingredients.map(ingredient => `<li class="list-group-item">${ingredient}</li>`).join('')}
                </ul>
            </div>
            <div class="text-right mt-1 mb-1">
                 <a href="#" class="btn btn-primary pricetag">R$${coffee.price.toFixed(2).replace('.', ',')}</a>
            </div>
            <button class="btn btn-success btn-addcarrinho">Adicionar ao carrinho</button>
        </div>
    `;
    
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = html;

    const btnAddCarrinho = card.querySelector('.btn-addcarrinho');
    btnAddCarrinho.addEventListener('click', function() {
        addToCart(coffee);
    });

    return card;
};



