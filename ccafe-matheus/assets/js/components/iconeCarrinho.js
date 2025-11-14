const createIcone = () => {
    const cartIconContainer = document.createElement('div');
    cartIconContainer.classList.add('cart-icon');

    const cartLink = document.createElement('a');

    cartLink.onclick = renderCartPage;

    const cartImage = document.createElement('img');
    cartImage.src = 'assets/img/cart-icon.png';
    cartImage.alt = 'Carrinho de Compras';
    cartImage.classList.add('cart-image');

    const cartCount = document.createElement('span');
    cartCount.id = 'cart-count';
    cartCount.textContent = '0';
    cartCount.classList.add('cart-count');

    cartLink.appendChild(cartImage);
    cartLink.appendChild(cartCount);
    cartIconContainer.appendChild(cartLink);

    document.querySelector('header').appendChild(cartIconContainer);

    updateCartCount();
}

