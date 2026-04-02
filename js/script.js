// =============================================
// FUNGSI EXISTING (Dipertahankan & Diperbaiki)
// =============================================

function toggleMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  if (menu) {
    menu.style.display = menu.style.display === "none" ? "block" : "none";
  }
}

const hamburger = document.getElementById("hamburger");
if (hamburger) {
  hamburger.addEventListener("click", toggleMobileMenu);
}

function toggleFAQ(element) {
  const answer = element.nextElementSibling;
  if (!answer) return;

  const isOpen = answer.classList.contains("show");

  document.querySelectorAll(".faq-answer").forEach((el) => {
    el.classList.remove("show");
    const span = el.previousElementSibling?.querySelector("span");
    if (span) span.textContent = "↓";
  });

  if (!isOpen) {
    answer.classList.add("show");
    const span = element.querySelector("span");
    if (span) span.textContent = "↑";
  }
}

let cartCount = 0;

function addToCartDemo(id, name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ id, name, price, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));

  cartCount = cart.length;
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) cartCountEl.textContent = cartCount;

  // Toast
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  if (toast && toastText) {
    toastText.innerHTML = `✅ <strong>${name}</strong> berhasil ditambahkan ke keranjang!`;
    toast.style.display = "flex";

    setTimeout(() => {
      toast.style.display = "none";
    }, 3000);
  }

  // Animasi cart icon
  const cartIcon = document.getElementById("cart-icon");
  if (cartIcon) {
    cartIcon.style.transform = "scale(1.3)";
    setTimeout(() => (cartIcon.style.transform = "scale(1)"), 200);
  }
}

function handleScrollAnimation() {
  const elements = document.querySelectorAll(".fade-in");
  if (elements.length === 0) return;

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

// =============================================
// AUDIO PLAYER - HANYA PLAY SAAT DIKLIK
// =============================================

let audio;
let isPlaying = false;

function initAudio() {
  audio = document.getElementById("bgMusic");
  const audioControl = document.getElementById("audioControl");
  const musicStatus = document.getElementById("musicStatus");
  const musicIcon = document.getElementById("musicIcon");

  if (!audio || !audioControl) return;

  // Set volume
  audio.volume = 0.35;
  audio.loop = true;

  // Reset status awal (karena tidak autoplay lagi)
  if (musicStatus) musicStatus.textContent = "Klik untuk Putar Musik";
  if (musicIcon) musicIcon.textContent = "🔇";

  // Event klik tombol musik
  audioControl.addEventListener("click", () => {
    if (!audio) return;

    if (isPlaying) {
      // Pause
      audio.pause();
      if (musicStatus) musicStatus.textContent = "Musik Dijeda";
      if (musicIcon) musicIcon.textContent = "🔇";
      isPlaying = false;
    } else {
      // Play
      audio
        .play()
        .then(() => {
          if (musicStatus) musicStatus.textContent = "Musik Sedang Diputar";
          if (musicIcon) musicIcon.textContent = "🎵";
          isPlaying = true;
          console.log(
            "%c🎵 Musik Agga Crochet sedang diputar 💖",
            "color:#B67C4A",
          );
        })
        .catch((err) => {
          console.error("Gagal memutar musik:", err);
        });
    }
  });
}

// =============================================
// INISIALISASI SEMUA
// =============================================

function initializeApp() {
  handleScrollAnimation();
  smoothScroll();
  setActiveNav();
  initAudio();

  // Update cart count
  const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
  cartCount = existingCart.length;
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) cartCountEl.textContent = cartCount;

  console.log(
    "%c🎉 Agga Crochet Beranda siap! Cute, cheerful, dan penuh cinta 💖",
    "color:#B67C4A; font-size:15px;",
  );
}

// Jalankan saat halaman siap
document.addEventListener("DOMContentLoaded", initializeApp);
