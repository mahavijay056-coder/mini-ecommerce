const products = [
    { id: 1, name: "Headphones", price: 999, emoji: "🎧" },
    { id: 2, name: "Smart Watch", price: 1499, emoji: "⌚" },
    { id: 3, name: "Laptop Bag", price: 799, emoji: "💼" },
    { id: 4, name: "Shoes", price: 1299, emoji: "👟" },
    { id: 5, name: "Mobile Phone", price: 9999, emoji: "📱" },
    { id: 6, name: "Camera", price: 4999, emoji: "📷" }
];

let cart = [];

function displayProducts() {
    const productList = document.getElementById("productList");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="emoji">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const totalPrice = document.getElementById("totalPrice");

    let count = 0;
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
                <button onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    cartCount.textContent = count;
    totalPrice.textContent = total;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty!";
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Please add products to your cart first!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("checkoutDetails").innerHTML = `
        <p>Total Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
        <h3>Total Amount: ₹${total}</h3>
        <p>Your order preview is ready!</p>
    `;

    document.getElementById("checkoutModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("checkoutModal").style.display = "none";
}

displayProducts();
updateCart();
