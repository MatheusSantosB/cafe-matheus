const createCardCarrinho = (coffee) => {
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
                        <button class="btn btn-danger decrease-quantity">-</button>
                        <span class="quantity">${coffee.quantity}</span>
                        <button class="btn btn-success increase-quantity">+</button>
                    </div>
                    <p class="card-text">Total: R$<span class="item-total">${(coffee.price * coffee.quantity).toFixed(2).replace('.', ',')}</span></p>
                </div>
            </div>
        </div>
    `;

    const cartItem = document.createElement('div');
    cartItem.classList.add('card', 'mb-3', 'carrinho-item');
    cartItem.innerHTML = html;

    const btnIncreaseQuantity = cartItem.querySelector('.increase-quantity');
    const btnDecreaseQuantity = cartItem.querySelector('.decrease-quantity');
    const quantityElement = cartItem.querySelector('.quantity');
    const itemTotalElement = cartItem.querySelector('.item-total');

    btnIncreaseQuantity.addEventListener('click', () => {
        coffee.quantity++;
        updateItemQuantity(coffee.id, coffee.quantity);
        quantityElement.textContent = coffee.quantity;
        itemTotalElement.textContent = (coffee.price * coffee.quantity).toFixed(2).replace('.', ',');
        atualizarTotal();
    });

    btnDecreaseQuantity.addEventListener('click', () => {
        if (coffee.quantity > 1) {
            coffee.quantity--;
            updateItemQuantity(coffee.id, coffee.quantity);
            quantityElement.textContent = coffee.quantity;
            itemTotalElement.textContent = (coffee.price * coffee.quantity).toFixed(2).replace('.', ',');
        } else {
            removeFromCart(coffee.id);
            cartItem.remove();
        }

        atualizarTotal();
    });

    const atualizarTotal = () => {
        const totalAmountElement = document.getElementById('total-amount');
        totalAmountElement.textContent = getTotalAmount().toFixed(2).replace('.', ',');
    }

    return cartItem;
};