let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCart();

document.addEventListener("DOMContentLoaded", updateCart);


/* ADD TO CART */
function addToCart(item, price) {
    let existing = cart.find(c => c.item === item);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ item, price, qty: 1 });
    }

    saveCart();
}

/* SAVE + UPDATE */
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

/* UPDATE CART UI */
function updateCart() {
    let cartItems = document.getElementById("cartItems");
    let totalEl = document.getElementById("total");
    let countEl = document.getElementById("cartCount");

    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach((c, index) => {
        total += c.price * c.qty;
        count += c.qty;

        cartItems.innerHTML += `
            <li>
                <span>${c.item} - ₹${c.price}</span>

                <div class="qty">
                    <button onclick="changeQty(${index}, -1)">−</button>
                    <span>${c.qty}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>

                <button class="remove" onclick="removeItem(${index})">❌</button>
            </li>
        `;
    });

    totalEl.innerText = total;
    countEl.innerText = count;
}

/* QUANTITY */
function changeQty(index, change) {
    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
}

/* REMOVE */
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

/* CHECKOUT */
function openCheckout() {
    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }
    document.getElementById("checkoutModal").style.display = "block";
}

function closeCheckout() {
    document.getElementById("checkoutModal").style.display = "none";
}

function payNow() {
    alert("Payment Successful 🎉");
    cart = [];
    saveCart();
    closeCheckout();
}



function updateCart() {
    let cartItems = document.getElementById("cartItems");
    let totalEl = document.getElementById("total");
    let countEl = document.getElementById("cartCount");

    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(c => {
        let li = document.createElement("li");
        li.innerText = `${c.item} - ₹${c.price}`;
        cartItems.appendChild(li);
        total += c.price;
    });

    totalEl.innerText = total;
    countEl.innerText = cart.length;
}

// /* LOGIN MODAL */
// function openLogin() {
//     document.getElementById("loginModal").style.display = "block";
// }

// function closeLogin() {
//     document.getElementById("loginModal").style.display = "none";
// }


function signup() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (email && pass) {
        localStorage.setItem("user", email);
        alert("Signup Successful");
        window.location.href = "login.html";
    } else {
        alert("Fill all fields");
    }
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPassword").value;

    if (email && pass) {
        alert("Login Successful");
        window.location.href = "index.html";
    } else {
        alert("Fill all fields");
    }
}
document.addEventListener("DOMContentLoaded", () => {
    let user = localStorage.getItem("user");
    if (user) {
        document.querySelector(".navbar a[href='login.html']").innerText = user;
    }
});


/* HERO SECTION JAVASCRIPT */

// Smooth scroll to Menu when "Order Now" clicked
document.addEventListener("DOMContentLoaded", () => {
    const orderBtn = document.querySelector(".hero-btn");
    const menuSection = document.getElementById("menu");

    if (orderBtn && menuSection) {
        orderBtn.addEventListener("click", () => {
            menuSection.scrollIntoView({
                behavior: "smooth"
            });
        });
    }

    // Fade-in effect on page load
    const hero = document.querySelector(".hero");
    hero.style.opacity = "0";
    hero.style.transform = "translateY(30px)";

    setTimeout(() => {
        hero.style.transition = "all 0.8s ease";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";
    }, 200);
});

/* Button click animation */
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("hero-btn")) {
        e.target.style.transform = "scale(0.95)";
        setTimeout(() => {
            e.target.style.transform = "scale(1)";
        }, 150);
    }
});

const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 200; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        speed: Math.random() * 0.5 + 0.2
    });
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateStars);
}

animateStars();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

function openLogin(){
  document.getElementById("loginModal").style.display="flex";
}

function closeLogin(){
  document.getElementById("loginModal").style.display="none";
}

