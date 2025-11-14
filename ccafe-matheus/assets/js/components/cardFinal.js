const createCardFinal = (coffee) => {
    const html = `
        <div class="row g-0">
            <div class="col-md-2 col-4">
                <img src="${coffee.image}" class="img-fluid rounded-start" alt="${coffee.title}">
            </div>
            <div class="col-md-10 col-8">
                <div class="card-body">
                    <h5 class="card-title">${coffee.title}</h5>
                    <p class="card-text">R$${coffee.price.toFixed(2).replace('.', ',')}</p>
                    <div class="cart-item-quantity">
                        <span class="quantity">Quantidade: ${coffee.quantity}</span>
                    </div>
                    <p class="card-text">Total: R$<span class="item-total">${(coffee.price * coffee.quantity).toFixed(2).replace('.', ',')}</span></p>
                </div>
            </div>
        </div>
    `;

    const cartItem = document.createElement('div');
    cartItem.classList.add('card', 'mb-3', 'carrinho-item');
    cartItem.innerHTML = html;


    return cartItem;
};