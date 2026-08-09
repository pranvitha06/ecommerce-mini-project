const products = [
    {
        id: 1,
        name: "Laptop",
        price: 55000,
        category: "electronics",
        image: "images/laptop.jpg"
    },
    {
        id: 2,
        name: "Smartphone",
        price: 25000,
        category: "electronics",
        image: "images/phone.jpg"
    },
    {
        id: 3,
        name: "Headphones",
        price: 2500,
        category: "electronics",
        image: "images/headphones.jpg"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 5000,
        category: "accessories",
        image: "images/watch.jpg"
    },
    {
        id: 5,
        name: "Running Shoes",
        price: 3500,
        category: "fashion",
        image: "images/shoes.jpg"
    }
];

let cart = [];

const productList = document.getElementById("product-list");

function displayProducts() {

    productList.innerHTML = "";

    products.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <h3>${product.name}</h3>

            <p class="price">
                ₹${product.price}
            </p>

            <button class="add-btn">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);
    });
}

displayProducts();