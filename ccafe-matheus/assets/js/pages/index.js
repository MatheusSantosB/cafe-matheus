const root = document.getElementById('root');

const renderizar = () => {
    root.innerHTML = `
        ${createHeader()}
        <div class='container'>
        </div>
    `;

    const container = document.querySelector('.container');
    getAllCoffee().then(coffees => {
        coffees.forEach(coffee => {
            const card = createCard(coffee);
            container.appendChild(card);
        });
    });

    createIcone();
    updateCartCount();
};


renderizar();
