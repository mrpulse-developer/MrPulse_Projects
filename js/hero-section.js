/* ===========================
   🌐 MOBILE MENU TOGGLE
=========================== */
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");

    // Icon change (hamburger ↔ cross)
    const icon = menuToggle.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-xmark");
    }
  });

  // Mobile Dropdown Toggle
  const dropdownParents = document.querySelectorAll(".main-nav li");
  dropdownParents.forEach((item) => {
    const subMenu = item.querySelector(".dropdown");
    if (subMenu) {
      item.addEventListener("click", (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle("active");
        }
      });
    }
  });
}

/* ===========================
   🖼️ IMAGE SLIDER
=========================== */
const slides = document.querySelector(".slides");
const dots = document.querySelectorAll(".dot");
const captionText = document.getElementById("caption-text");

// Image names (order same as images)
const names = ["Taj Mahal", "Jaipur", "Kerala", "Goa"];

let index = 0;

function showSlide(n) {
  if (!slides) return;
  index = (n + dots.length) % dots.length;

  // Move slides
  slides.style.transform = `translateX(-${index * 100}%)`;

  // Update dots
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  // Update caption
  if (captionText) {
    captionText.textContent = names[index];
  }
}

// Auto slide
setInterval(() => {
  showSlide(index + 1);
}, 5000);

// Dot click events
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => showSlide(i));
});

/* ===========================
   📂 DROPDOWN LOGIC (Sub-navbar)
=========================== */
document.querySelectorAll(".dropdown-parent > a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    // Close all other dropdowns
    document.querySelectorAll(".dropdown-parent .dropdown-menu").forEach((menu) => {
      if (menu !== this.nextElementSibling) {
        menu.classList.remove("show");
      }
    });

    // Toggle current dropdown
    this.nextElementSibling.classList.toggle("show");
  });
});

/* ===========================
   ⬆️ REVERSE SCROLL LOGIC
=========================== */
const subNav = document.querySelector(".sub-navbar");
let lastScrollTop = 0;

window.addEventListener("scroll", () => {
  let scrollTop = window.scrollY || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // Scrolling down → hide
    subNav?.classList.add("hidden");
  } else {
    // Scrolling up → show
    subNav?.classList.remove("hidden");
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // prevent negative
});
