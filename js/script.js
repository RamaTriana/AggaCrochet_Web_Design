function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  menu.style.display = menu.style.display === "none" ? "block" : "none";
}

document
  .getElementById("hamburger")
  .addEventListener("click", toggleMobileMenu);

function toggleFAQ(element) {
  const answer = element.nextElementSibling;
  const isOpen = answer.classList.contains("show");

  document.querySelectorAll(".faq-answer").forEach((el) => {
    el.classList.remove("show");
    el.previousElementSibling.querySelector("span").textContent = "↓";
  });

  if (!isOpen) {
    answer.classList.add("show");
    element.querySelector("span").textContent = "↑";
  }
}

let cartCount = 0;

function addToCartDemo(id, name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({
    id: id,
    name: name,
    price: price,
    qty: 1,
  });
  localStorage.setItem("cart", JSON.stringify(cart));

  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;

  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  toastText.innerHTML = `✅ <strong>${name}</strong> berhasil ditambahkan ke keranjang!`;
  toast.style.display = "flex";

  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);

  const cartIcon = document.getElementById("cart-icon");
  cartIcon.style.transform = "scale(1.3)";
  setTimeout(() => {
    cartIcon.style.transform = "scale(1)";
  }, 200);
}

function handleScrollAnimation() {
  const elements = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 },
  );

  elements.forEach((el) => observer.observe(el));
}

function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function setActiveNav() {
  console.log(
    "%c✅ Halaman Beranda Agga Crochet sudah aktif!",
    "color:#B67C4A; font-size:16px; font-family:Fredoka",
  );
}

window.onload = function () {
  handleScrollAnimation();
  smoothScroll();
  setActiveNav();

  const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
  cartCount = existingCart.length;
  document.getElementById("cart-count").textContent = cartCount;

  console.log(
    "🎉 Agga Crochet Beranda siap! Cute, cheerful, dan penuh cinta 💖",
  );
};
