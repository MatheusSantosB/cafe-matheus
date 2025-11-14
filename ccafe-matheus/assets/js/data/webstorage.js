const addToCart = (coffee) => {
    console.log("EEEEEEEEEEEEE")
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === coffee.id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        coffee.quantity = 1;
        cart.push(coffee);
    }
    console.log(cart);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

const removeFromCart = (coffeeId) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== coffeeId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

const updateItemQuantity = (coffeeId, quantity) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id === coffeeId);
    if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== coffeeId);
        }
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = itemCount;
}

const getCartItems = () => {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

const getTotalAmount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

const clearCart = () => {
    localStorage.removeItem('cart');
    updateCartCount();
}