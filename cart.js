function addToCart(name, price) {

    // Clear old cart so only selected item appears
    let cart = [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("shoppingCart", JSON.stringify(cart));

    alert(name + " added to cart!");
}

function displayBill() {

    let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

    let total = 0;
    let list = document.getElementById("billItems");

    list.innerHTML = "";

    cart.forEach(function(item) {
        list.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
        total += item.price;
    });

    document.getElementById("total").innerText = total;
}

function placeOrder() {

    alert("Your Order Placed Successfully! 🎉");

    localStorage.removeItem("shoppingCart");

    window.location.href = "index.html";

}