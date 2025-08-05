const sr = ScrollReveal({
    origin: 'top',
    distance: '30px',
    duration: 2000,
    reset: true
});

sr.reveal(`.home__data, .home__img,
            .about__data, .about__img,
            .services__content, .menu__content,
            .app__data, .app__img,
            .contact__data, .contact__button,
            .footer__content`, {
    interval: 200
})


////////////////////////////////////////////////////order form///////////////////////////////////////////////////////////

function updatePrice() {
    const foodSelect = document.getElementById('foodItem');
    const quantityInput = document.getElementById('quantity');
    const sizeSelect = document.getElementById('size');

    const summaryItem = document.getElementById('summaryItem');
    const summaryQuantity = document.getElementById('summaryQuantity');
    const summarySize = document.getElementById('summarySize');
    const totalPriceElement = document.getElementById('totalPrice');

    if (foodSelect.value) {
        const [itemName, itemPrice] = foodSelect.value.split('|');
        const quantity = parseInt(quantityInput.value) || 1;
        const [sizeName, sizePrice] = sizeSelect.value.split('|');

        const basePrice = parseInt(itemPrice);
        const additionalPrice = parseInt(sizePrice);
        const deliveryFee = 30;

        const totalPrice = (basePrice + additionalPrice) * quantity + deliveryFee;

        summaryItem.textContent = itemName;
        summaryQuantity.textContent = quantity;
        summarySize.textContent = sizeName;
        totalPriceElement.textContent = `EGP ${totalPrice}`;
    } else {
        summaryItem.textContent = '-';
        summaryQuantity.textContent = '-';
        summarySize.textContent = '-';
        totalPriceElement.textContent = 'EGP 0';
    }
}

function handleOrder(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const orderData = Object.fromEntries(formData);

    if (!orderData.firstName || !orderData.lastName || !orderData.phone || !orderData.address || !orderData.foodItem) {
        alert('Please fill in all required fields.');
        return;
    }

    const [itemName] = orderData.foodItem.split('|');
    const confirmMessage = `Order Confirmation:\n\nName: ${orderData.firstName} ${orderData.lastName}\nPhone: ${orderData.phone}\nItem: ${itemName}\nQuantity: ${orderData.quantity}\nAddress: ${orderData.address}\n\nThank you for your order! We will contact you shortly to confirm delivery details.`;

    alert(confirmMessage);

    event.target.reset();
    updatePrice();
}

document.addEventListener('DOMContentLoaded', function() {
    updatePrice();
});