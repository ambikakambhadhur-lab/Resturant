JavaScriptcode
/**
 * SECTION 1: ADD TO CART (Used on Menu Page)
 */
function addToCart(itemName, itemPrice) {
    // Retrieve existing cart or initialize empty array
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

    // Add new item object
    cart.push({
        name: itemName,
        price: parseFloat(itemPrice)
    });

    // Save updated array back to localStorage
    localStorage.setItem('shoppingCart', JSON.stringify(cart));

    // Confirmation
    alert(itemName + " added to cart!");
}

/**
 * SECTION 2: DISPLAY BILL (Used on Billing Page)
 */
function displayBill() {
    const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const billContainer = document.getElementById('bill-items');
    const totalElement = document.getElementById('total-price');

    // Check if we are on the billing page before running
    if (!billContainer) return;

    billContainer.innerHTML = ''; // Clear previous content
    let total = 0;

    if (cart.length === 0) {
        billContainer.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            const row = document.createElement('div');
            row.style.display = "flex";
            row.style.justifyContent = "space-between";
            row.innerHTML = "<span>${item.name}</span> <span>$${item.price.toFixed(2)}</span>";
            
            billContainer.appendChild(row);
            total += item.price;
        });
    }

    totalElement.innerText = '$${total.toFixed(2)}';
}

/**
 * SECTION 3: PLACE ORDER (Used on Billing Page)
 */
function placeOrder() {
    const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

    if (cart.length === 0) {
        alert("Please add items to your cart first!");
        return;
    } }

    // Success notification
    alert("🎉 Order Placed Successfully!");

    // Clear data