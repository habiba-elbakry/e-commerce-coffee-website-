const burgerMenu = document.querySelector(".burger-menu");
const menu = document.querySelector(".menu");

burgerMenu.addEventListener("click", () => {
  menu.classList.toggle("active");
  burgerMenu.classList.toggle("active");
});
const slider = document.querySelector(".drinks-slider");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const scrollAmount = 300;

nextBtn.addEventListener("click", () => {
  slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
});

prevBtn.addEventListener("click", () => {
  slider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
});

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((c) => c.classList.remove("active"));

    card.classList.add("active");
  });
});
window.addEventListener("DOMContentLoaded", () => {
  const loginDiv = document.querySelector(".login");
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (user) {
    loginDiv.innerHTML = `
      <button class="small-btn">
        <a href="account.html">Account</a>
      </button>
      <button class="small-btn" id="logoutBtn">
        <a href="#"><i class="fa-solid fa-right-from-bracket"></i></a>
      </button>
    `;

    document.getElementById("logoutBtn").addEventListener("click", (e) => {
      e.preventDefault();
      if (confirm("Are you sure you want to log out?")) {
        localStorage.removeItem("loggedInUser");
        window.location.href = "index.html";
      }
    });
  } else {
    loginDiv.innerHTML = `
      <button class="small-btn">
        <a href="login.html">Sign In</a>
      </button>
      <button class="small-btn">
        <a href="signup.html">Sign Up</a>
      </button>
    `;
  }
});

const addToCartButtons = document.querySelectorAll(".btn-add");

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);
    const image = button.dataset.image;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = cart.find((item) => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    showAddedPopup(name);
  });
});

function showAddedPopup(name) {
  const popup = document.createElement("div");
  popup.classList.add("added-popup");
  popup.textContent = `${name} added to basket!`;
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 2000);
}
