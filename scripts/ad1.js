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
const auth = getAuth(app);

document.addEventListener("DOMContentLoaded", () => {

    const loginBox = document.getElementById("loginBox");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const loginBtn = document.getElementById("loginBtn");

    const addProductForm = document.getElementById("addProductForm");
    const productListEl = document.getElementById("productList");

    const productName = document.getElementById("productName");
    const productCategory = document.getElementById("productCategory");

    const productImage1 = document.getElementById("productImage");
    const productImage2 = document.getElementById("productImage2");
    const productImage3 = document.getElementById("productImage3");
    const productImage4 = document.getElementById("productImage4");

    const productOldPrice = document.getElementById("productOldPrice");
    const productPrice = document.getElementById("productPrice");
    const productDesc = document.getElementById("productDesc");

    // LOGIN
    loginBtn.addEventListener("click", () => {
        signInWithEmailAndPassword(auth, email.value, password.value)
            .catch(err => alert("Login failed"));
    });

    // AUTH
    onAuthStateChanged(auth, (user) => {

        if (user && user.email === "myshop@gmail.com") {

            loginBox.style.display = "none";
            addProductForm.style.display = "block";

            // LOAD PRODUCTS
            onSnapshot(collection(db, "products"), (snapshot) => {
                productListEl.innerHTML = "";

                snapshot.forEach(docSnap => {
                    const p = docSnap.data();

                    productListEl.innerHTML += `
                        <li>
                            <strong>${p.name}</strong> - ${p.category}
                            <button class="delete-btn" data-id="${docSnap.id}">
                                Delete
                            </button>
                        </li>
                    `;
                });
            });

            // ADD PRODUCT (FIXED SAFE VERSION)
            addProductForm.addEventListener("submit", async (e) => {
                e.preventDefault();

                try {

                    const images = [
                        productImage1?.value,
                        productImage2?.value,
                        productImage3?.value,
                        productImage4?.value
                    ].filter(Boolean); // removes null + empty

                    await addDoc(collection(db, "products"), {
                        name: productName.value,
                        category: productCategory.value,
                        images: images,
                        oldPrice: Number(productOldPrice.value),
                        price: Number(productPrice.value),
                        desc: productDesc.value
                    });

                    alert("Product added successfully!");
                    addProductForm.reset();

                } catch (err) {
                    console.error("ADD ERROR:", err);
                    alert("Failed to add product");
                }
            });

            // DELETE
            productListEl.addEventListener("click", async (e) => {
                if (e.target.classList.contains("delete-btn")) {
                    await deleteDoc(doc(db, "products", e.target.dataset.id));
                }
            });

        } else {
            loginBox.style.display = "block";
            addProductForm.style.display = "none";
        }
    });
});