const products = [
    {
        id: 1,
        title: "White Shalwar Kameez",
        category: "Shalwar Kameez",
        price: 4500,
        image: "dd1619f4ee29e8725f17d459fe4bd9a0.jpg"
    },
    {
        id: 2,
        title: "Black Shalwar Kameez",
        category: "Shalwar Kameez",
        price: 4800,
        image: "5691bd0ac5a8549827b85b68fa9690b1.jpg"
    },
    {
        id: 3,
        title: "Green Shalwar Kameez",
        category: "Shalwar Kameez",
        price: 5000,
        image: "e9de911420700f2769331cbe78db2582.jpg"
    },
    {
        id: 4,
        title: "Brown Shalwar Kameez",
        category: "Shalwar Kameez",
        price: 4900,
        image: "161c0069c69bc3df62ee98e39d4b9828.jpg"
    },
    {
        id: 5,
        title: "Classic Waistcoat",
        category: "Waistcoat",
        price: 3500,
        image: "79c95d0a2cccc4ac3b0e313799332072.jpg"
    },
    {
        id: 6,
        title: "Classic Waistcoat",
        category: "Waistcoat",
        price: 3800,
        image: "2b730378637b695f6fafa204adeadd22.jpg"
    },
    {
        id: 7,
        title: "Classic Waistcoat",
        category: "Waistcoat",
        price: 4000,
        image: "abaa68fceeaa72c1871817f105068151.jpg"
    },
    {
        id: 8,
        title: "Classic Waistcoat",
        category: "Waistcoat",
        price: 4200,
        image: "966678d1fb38c47d6243a0847a7b8bb8.jpg"
    },
    {
        id: 9,
        title: "Formal Coat",
        category: "Coat",
        price: 6000,
        image: "cbcccb3fbdfbadd926ebd801054c7fb3.jpg"
    },
    {
        id: 10,
        title: "Formal Coat",
        category: "Coat",
        price: 5500,
        image: "fd8b6c5b7ae1163317e0aa8b5f24cb16.jpg"
    },
    {
        id: 11,
        title: "Formal Coat",
        category: "Coat",
        price: 6200,
        image: "de3a71e3026b3c5b2bdbd3fa0e4c44dd.jpg"
    },
    {
        id: 12,
        title: "Formal Coat",
        category: "Coat",
        price: 7000,
        image: "ca14ce15aacf875e7d28f279e6271687.jpg"
    },
    {
        id: 13,
        title: "Luxury Watch",
        category: "Accessories",
        price: 2500,
        image: "087144286bdd3da495729b709389f5d9.jpg"
    },
    {
        id: 14,
        title: "Glasses",
        category: "Accessories",
        price: 2500,
        image: "6f395823b7bc10092301881393806af5.jpg"
    },
    {
        id: 15,
        title: "Wallet",
        category: "Accessories",
        price: 2500,
        image: "ffc39e9e81c27751bf7583ff2734db48.jpg"
    },
    {
        id: 16,
        title: "Cufflinks",
        category: "Accessories",
        price: 2500,
        image: "92ba21ae4379dfb194339501683caa3a.jpg"
    }
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(items) {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;

    grid.innerHTML = "";

    items.forEach(product => {
        grid.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}">
            <div class="product-info">
                <h3>${product.title}</h3>
                <p>Rs ${product.price}</p>
                <button class="add-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCart();
}

function increaseQty(index) {
    cart[index].quantity += 1;
    saveCart();
    updateCart();
}

function decreaseQty(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }

    saveCart();
    updateCart();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const totalElement = document.getElementById("total");

    if (cartCount) {
        let totalItems = 0;
        cart.forEach(item => {
            totalItems += item.quantity;
        });
        cartCount.innerText = totalItems;
    }

    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}" width="90">

            <div>
                <h4>${item.title}</h4>
                <p>Rs ${item.price}</p>

                <div class="quantity-box">
                    <button class="minus-btn" onclick="decreaseQty(${index})">-</button>
                    <span>${item.quantity}</span>
                    <button class="plus-btn" onclick="increaseQty(${index})">+</button>
                </div>
            </div>
        </div>
        `;
    });

    if (totalElement) {
        totalElement.innerText = total;
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order placed successfully!");

    cart = [];
    saveCart();
    updateCart();
}

function filterCategory(category) {
    const filtered = products.filter(
        product => product.category === category
    );
    displayProducts(filtered);
}

const params = new URLSearchParams(window.location.search);
const category = params.get("category");

if (category) {
    filterCategory(category);
} else {
    displayProducts(products);
}

updateCart();
function sendMessage(event) {
    event.preventDefault();
    alert("Message sent successfully!");
}
function submitForm(e){e.preventDefault();alert('Custom request submitted successfully');}
function contactform(e){e.preventDefault();alert('sendMessage');}