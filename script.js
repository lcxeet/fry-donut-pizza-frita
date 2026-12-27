
// ==========================================
// FRY DONUT E PIZZA FRITA - CONFIGURAÇÕES
// ==========================================

const WHATSAPP_NUMBER = "554691107938";

const DEFAULT_MESSAGE =
  "Olá! Acessei o site da Fry Donut e Pizza Frita e gostaria de conhecer as opções disponíveis e fazer um pedido.";

// ==========================================
// WHATSAPP
// ==========================================

const whatsappUrl =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.href = whatsappUrl;
});

// ==========================================
// MENU MOBILE
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });
}

// ==========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

