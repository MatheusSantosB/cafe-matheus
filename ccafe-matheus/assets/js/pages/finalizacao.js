const renderFinalizacao = () => {
    const root = document.getElementById('root');
    root.innerHTML = `
        ${createHeader()}
        <h3 class="h3 text-center">Finalizar comprar</h3>
        <div class='container'>
            <div class="row w-100">
                <div class="col-md-8 border p-3 carrinho-itens">
                  
                </div>
                 <div class="col-md-4 border p-3 carrinho-total">
                    <h3 class="h5">Total: R$<span id="total-amount">${getTotalAmount().toFixed(2).replace('.', ',')}</span></h3>
                    <form class="form">
                        <div class="mb-3">
                            <label for="endereco" class="form-label">Endereço</label>
                            <input type="text" class="form-control" id="endereco" required>
                        </div>
                        <div class="mb-3">
                            <label for="pagamento" class="form-label">Forma de pagamento:</label>
                            <select class="form-select" id="pagamento" required>
                                <option value="pix">Pix</option>
                                <option value="cartao">Cartão</option>
                                <option value="boleto">Boleto</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary" id="btn-finalizar-pedido">Finalizar compra</button>
                    </form>
                </div>                                
            </div>
        </div>

    `;
    
    createIcone();
    updateCartCount();

    const cartItemsContainer = document.querySelector('.carrinho-itens');
    let cart = getCartItems();
    cart.forEach(coffee => {
        const cartItem = createCardFinal(coffee);
        cartItemsContainer.appendChild(cartItem);
    });

    const form = document.querySelector('.form');
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const endereco = document.getElementById('endereco').value;
        const pagamento = document.getElementById('pagamento').value;

        if (!endereco || !pagamento) {
            avisarErro('Preencha todos os campos!');
            return;
        }

        finalizarCompra();
    });

    const avisarErro = (mensagem) => {
        const alertDiv = document.createElement('div');
        alertDiv.classList.add('alert', 'alert-danger');
        alertDiv.textContent = mensagem;

        form.prepend(alertDiv);

        setTimeout(() => {
            alertDiv.remove();
        }, 3000);
    }

    const finalizarCompra = () => {
        const alertDiv = document.createElement('div');
        alertDiv.classList.add('alert', 'alert-success');
        alertDiv.textContent = "Pedido realizado com sucesso!";

        form.prepend(alertDiv);

        setTimeout(() => {
            alertDiv.remove();
            clearCart();
            renderizar();
        }, 3000);
    }

}