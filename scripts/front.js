// // Firebase
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
// import {
//     getFirestore,
//     collection,
//     onSnapshot
// } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// // Firebase config
// const firebaseConfig = {
//     apiKey: "AIzaSyAbeCdpwHJ-IEurbUN1wEBGRlXkIWCsOKI",
//     authDomain: "triplebrothersshop-b0ad6.firebaseapp.com",
//     projectId: "triplebrothersshop-b0ad6",
//     storageBucket: "triplebrothersshop-b0ad6.firebasestorage.app",
//     messagingSenderId: "1073852825422",
//     appId: "1:1073852825422:web:3b7f88cf6eb45b229a681f",
//     measurementId: "G-BLJLG8E9XD"
// };

// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// // PRODUCTS
// let products = [];

// onSnapshot(collection(db, "products"), (snapshot) => {
//     products = snapshot.docs.map(doc => ({
//         id: doc.id,
//         ...doc.data()
//     }));

//     renderProducts();
// });

// // DOM
// const productContainer = document.getElementById("products");
// const filterButtons = document.querySelectorAll(".filter-btn");

// // ---------------- MODAL ----------------
// const modal = document.createElement("div");
// modal.classList.add("modal", "hidden");
// modal.innerHTML = `
//     <button id="closeModal">X</button>
//     <button id="prevBtn">◀</button>
//     <img id="modalImage">
//     <button id="nextBtn">▶</button>
// `;
// document.body.appendChild(modal);

// const modalImg = modal.querySelector("#modalImage");
// const closeModal = modal.querySelector("#closeModal");
// const prevBtn = modal.querySelector("#prevBtn");
// const nextBtn = modal.querySelector("#nextBtn");

// let currentImages = [];
// let currentIndex = 0;

// function openModal(product) {
//     currentImages = product.images || [product.image];
//     currentIndex = 0;
//     modalImg.src = currentImages[currentIndex];
//     modal.classList.remove("hidden");
// }

// closeModal.onclick = () => modal.classList.add("hidden");

// nextBtn.onclick = () => {
//     currentIndex = (currentIndex + 1) % currentImages.length;
//     modalImg.src = currentImages[currentIndex];
// };

// prevBtn.onclick = () => {
//     currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
//     modalImg.src = currentImages[currentIndex];
// };

// // ---------------- RENDER ----------------
// function renderProducts(filter = "all") {
//     productContainer.innerHTML = "";

//     let filtered = filter === "all"
//         ? products
//         : products.filter(p => p.category === filter);

//     filtered.forEach(p => {

//         const img = (p.images && p.images.length)
//             ? p.images[0]
//             : p.image;

//         const div = document.createElement("div");
//         div.classList.add("product-card");

//         div.innerHTML = `
//             <img src="${img}" alt="${p.name}">
//             <h3>${p.name}</h3>
//             <p class="desc">${p.desc}</p>
//             <p class="price">
//                 <span class="old">UGX ${p.oldPrice}</span><br>
//                 <span class="new">UGX ${p.price}</span>
//             </p>
//             <button class="add-btn">Add to Cart</button>
//         `;

//         div.addEventListener("click", () => openModal(p));

//         productContainer.appendChild(div);
//     });
// }

// renderProducts();

// // FILTERS
// filterButtons.forEach(btn => {
//     btn.addEventListener("click", () => {
//         document.querySelector(".filter-btn.active")?.classList.remove("active");
//         btn.classList.add("active");

//         renderProducts(btn.dataset.filter);
//     });
// });
// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
    getFirestore,
    collection,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAa9XdaJf-d43Y1QChryV6Cn471-i8uECA",
    authDomain: "smartphonesug-49b85.firebaseapp.com",
    projectId: "smartphonesug-49b85",
    storageBucket: "smartphonesug-49b85.firebasestorage.app",
    messagingSenderId: "642993327553",
    appId: "1:642993327553:web:aabc611de4bad12bf83340",
    measurementId: "G-CSC4JV296S"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ---------------- PRODUCTS ----------------
let products = [];
let currentFilter = "all"; // ✅ IMPORTANT FIX

onSnapshot(collection(db, "products"), (snapshot) => {
    products = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));

    renderProducts(currentFilter); // ✅ KEEP FILTER
});

// ---------------- DOM ----------------
const productContainer = document.getElementById("products");
const filterButtons = document.querySelectorAll(".filter-btn");

// ---------------- MODAL ----------------
const modal = document.createElement("div");
modal.classList.add("modal", "hidden");

modal.innerHTML = `
    <button id="closeModal">X</button>
    <button id="prevBtn">◀</button>
    <img id="modalImage">
    <button id="nextBtn">▶</button>
`;

document.body.appendChild(modal);

const modalImg = modal.querySelector("#modalImage");
const closeModal = modal.querySelector("#closeModal");
const prevBtn = modal.querySelector("#prevBtn");
const nextBtn = modal.querySelector("#nextBtn");

let currentImages = [];
let currentIndex = 0;

// OPEN MODAL
function openModal(product) {
    currentImages = product.images?.length ? product.images : [product.image];
    currentIndex = 0;

    modalImg.src = currentImages[currentIndex];
    modal.classList.remove("hidden");
}

// CLOSE
closeModal.onclick = () => modal.classList.add("hidden");

// NEXT
nextBtn.onclick = () => {
    if (!currentImages.length) return;

    currentIndex = (currentIndex + 1) % currentImages.length;
    modalImg.src = currentImages[currentIndex];
};

// PREV
prevBtn.onclick = () => {
    if (!currentImages.length) return;

    currentIndex =
        (currentIndex - 1 + currentImages.length) % currentImages.length;

    modalImg.src = currentImages[currentIndex];
};

// ---------------- RENDER ----------------
function renderProducts(filter = "all") {
    productContainer.innerHTML = "";

    let filtered = filter === "all"
        ? products
        : products.filter(p => p.category === filter);

    filtered.forEach(p => {

        const img = (p.images && p.images.length)
            ? p.images[0]
            : p.image || "";

        const div = document.createElement("div");
        div.classList.add("product-card");

        div.innerHTML = `
            <img src="${img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p class="desc">${p.desc}</p>
            <p class="price">
                <span class="old">UGX ${p.oldPrice}</span><br>
                <span class="new">UGX ${p.price}</span>
            </p>
            <button class="add-btn">Add to Cart</button>
        `;

        // OPEN MODAL (click card)
        div.addEventListener("click", () => openModal(p));

        // PREVENT modal when clicking button
        div.querySelector(".add-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(p.id);
        });

        productContainer.appendChild(div);
    });
}

// ---------------- FILTERS ----------------
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {

        document.querySelector(".filter-btn.active")?.classList.remove("active");
        btn.classList.add("active");

        currentFilter = btn.dataset.filter; // ✅ SAVE FILTER

        renderProducts(currentFilter);
    });
});

// ---------------- CART ----------------
function getCart() {
    return JSON.parse(localStorage.getItem("bk_cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("bk_cart", JSON.stringify(cart));
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    if (!item) return;

    const cart = getCart();
    cart.push(item);

    saveCart(cart);
    updateCartUI();
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);

    saveCart(cart);
    updateCartUI();
}

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;

// ---------------- CART UI ----------------
const cartDrawer = document.getElementById("cartDrawer");
const cartBtn = document.getElementById("cartBtn");
const closeCartBtn = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

function updateCartUI() {
    const cart = getCart();
    cartItemsContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartItemsContainer.innerHTML += `
            <div>
                ${item.name} - UGX ${item.price}
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    cartTotalEl.textContent = "UGX " + total.toLocaleString();
    cartBtn.textContent = `Cart (${cart.length})`;
}

cartBtn.addEventListener("click", () => {
    cartDrawer.classList.toggle("hidden");
});

closeCartBtn.addEventListener("click", () => {
    cartDrawer.classList.add("hidden");
});

// ---------------- INIT ----------------
updateCartUI();

// ---------------- WEB3FORMS ORDER SUBMISSION ----------------
const form = document.getElementById("orderForm");

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const cart = getCart();
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        let orderDetails = "";
        let total = 0;

        cart.forEach(item => {
            orderDetails += `${item.name} - UGX ${item.price}\n`;
            total += item.price;
        });

        const formData = new FormData(form);

        // ADD ORDER DETAILS
        formData.append(
            "message",
            `ORDER DETAILS:\n${orderDetails}\nTOTAL: UGX ${total.toLocaleString()}`
        );

        const btn = form.querySelector("button");
        const originalText = btn.textContent;

        btn.textContent = "Sending...";
        btn.disabled = true;

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await res.json();

            if (data.success) {
                alert("✅ Order sent successfully!");

                // CLEAR CART
                saveCart([]);
                updateCartUI();

                // RESET FORM
                form.reset();

                // CLOSE CHECKOUT
                document.getElementById("checkoutForm").style.display = "none";

            } else {
                alert("❌ Error: " + data.message);
            }

        } catch (err) {
            console.error(err);
            alert("Network error. Try again.");
        }

        btn.textContent = originalText;
        btn.disabled = false;
    });
}
const placeOrderBtn = document.getElementById("placeOrderBtn");
const checkoutForm = document.getElementById("checkoutForm");

placeOrderBtn.addEventListener("click", () => {
    checkoutForm.style.display = "block";
});