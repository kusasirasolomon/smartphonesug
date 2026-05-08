// 🔥 IMPORTS
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    deleteDoc,
    doc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import { 
    getAuth, 
    signInWithEmailAndPassword, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";


// 🔥 FIREBASE SETUP
const firebaseConfig = { 
    apiKey: "AIzaSyAbeCdpwHJ-IEurbUN1wEBGRlXkIWCsOKI",
    authDomain: "triplebrothersshop-b0ad6.firebaseapp.com",
    projectId: "triplebrothersshop-b0ad6",
    storageBucket: "triplebrothersshop-b0ad6.firebasestorage.app",
    messagingSenderId: "1073852825422",
    appId: "1:1073852825422:web:3b7f88cf6eb45b229a681f",
    measurementId: "G-BLJLG8E9XD"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);


// 🔥 DOM READY
document.addEventListener("DOMContentLoaded", () => {

    // LOGIN ELEMENTS
    const loginBox = document.getElementById("loginBox");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const loginBtn = document.getElementById("loginBtn");

    // ADMIN ELEMENTS
    const addProductForm = document.getElementById("addProductForm");
    const productListEl = document.getElementById("productList");

    const productName = document.getElementById("productName");
    const productCategory = document.getElementById("productCategory");
    const productImage = document.getElementById("productImage");
    const productOldPrice = document.getElementById("productOldPrice");
    const productPrice = document.getElementById("productPrice");
    const productDesc = document.getElementById("productDesc");

    // 🔐 LOGIN
    loginBtn.addEventListener("click", () => {
        signInWithEmailAndPassword(auth, email.value, password.value)
            .then((userCredential) => {
                console.log("Logged in:", userCredential.user.email);
            })
            .catch((error) => {
                console.error(error);
                alert("Login failed");
            });
    });

    // 🔥 AUTH CHECK
    onAuthStateChanged(auth, (user) => {

        // ✅ AUTHORIZED ADMIN
        if (user && user.email === "myshop@gmail.com") {
            console.log("Admin active:", user.email);

            loginBox.style.display = "none";
            addProductForm.style.display = "block";

            // REAL-TIME PRODUCTS
            onSnapshot(collection(db, "products"), (snapshot) => {
                productListEl.innerHTML = "";

                snapshot.forEach(docSnap => {
                    const p = docSnap.data();
                    const li = document.createElement("li");

                    li.innerHTML = `
                        <span><strong>${p.name}</strong> — ${p.category}</span>
                        <button class="delete-btn" data-id="${docSnap.id}">Delete</button>
                    `;

                    productListEl.appendChild(li);
                });
            });

            // ADD PRODUCT
            addProductForm.addEventListener("submit", async (e) => {
                e.preventDefault();

                try {
                    await addDoc(collection(db, "products"), {
                        name: productName.value,
                        category: productCategory.value,
                        image: productImage.value,
                        oldPrice: Number(productOldPrice.value),
                        price: Number(productPrice.value),
                        desc: productDesc.value
                    });

                    alert("Product added!");
                    addProductForm.reset();

                } catch (error) {
                    console.error(error);
                    alert("Failed to add product");
                }
            });

            // DELETE PRODUCT
            productListEl.addEventListener("click", async (e) => {
                if (e.target.classList.contains("delete-btn")) {
                    await deleteDoc(doc(db, "products", e.target.dataset.id));
                }
            });

        } 
        // ❌ UNAUTHORIZED USER
        else {
            console.log("Unauthorized or not logged in");

            addProductForm.style.display = "none";
            loginBox.style.display = "block";
        }

    });

});