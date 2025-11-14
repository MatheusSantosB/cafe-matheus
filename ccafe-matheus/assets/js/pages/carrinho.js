const renderCartPage = () => {
    const root = document.getElementById('root');
    root.innerHTML = `
        ${createHeader()}
        <h3 class="h3 text-center">Carrinho de Compras</h3>
        <div class='container'>
            <div class="row w-100">
                <div class="col-md-8 border p-3 carrinho-itens">
                  
                </div>
                 <div class="col-md-4 border p-3 carrinho-total">
                     <h3 class="h5">Total: R$<span id="total-amount">${getTotalAmount().toFixed(2).replace('.', ',')}</span></h3>
                    <button class="btn btn-success" id="btnfinalizar">Finalizar compra</button>
                </div>                                
            </div>
        </div>

    `;
    
    createIcone();
    updateCartCount();

    const cartItemsContainer = document.querySelector('.carrinho-itens');
    let cart = getCartItems();
    cart.forEach(coffee => {
        const cartItem = createCardCarrinho(coffee);
        cartItemsContainer.appendChild(cartItem);
    });

    const btnFinalizar = document.getElementById('btnfinalizar');
    btnFinalizar.addEventListener('click', () => {
        renderFinalizacao();
    });

}