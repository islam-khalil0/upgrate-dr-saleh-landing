// ====================
// Elements References
// ====================
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");
const backdrop = document.getElementById("backdrop");
const menuLinks = mobileMenu.querySelectorAll("nav a");
const whatsappBtns = document.querySelectorAll(".whatsappBtn");
const faqItems = document.querySelectorAll(".faq-item");

// ====================
// Menu Functions
// ====================
function openMenu() {
  mobileMenu.classList.add("open");
  backdrop.classList.add("show");
}

function closeMenuFn() {
  mobileMenu.classList.remove("open");
  backdrop.classList.remove("show");
}

// ====================
// Video Function
// ====================
document.querySelectorAll(".video-poster").forEach(video => {
  video.addEventListener("click", function () {
    if (this.paused) {
      this.play();
    } else {
      this.pause();
    }
  });
});


// ====================
// Event Listeners
// ====================
// Menu Events
hamburger.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeMenuFn);
backdrop.addEventListener("click", closeMenuFn);

menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenuFn);
});

// WhatsApp Buttons
whatsappBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    window.open("https://wa.me/+966543960050", "_blank");
  });
});

// FAQ Accordion
faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    faqItems.forEach((i) => {
      if (i !== item) i.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});

// ====================
// Swiper Instances
// ====================

// Select Section Swiper
const selectSwiper = new Swiper(".select-swiper", {
  slidesPerView: 3.5,
  spaceBetween: 25,
  speed: 1000,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: { slidesPerView: 2, spaceBetween: 10 },
    768: { slidesPerView: 2.5, spaceBetween: 15 },
    1024: { slidesPerView: 3.5, spaceBetween: 20 },
  },
});

// Calendar Swiper
const calenderSwiper = new Swiper(".calender-swiper", {
  slidesPerView: 1.2,
  spaceBetween: 15,
  loop: true,
  speed: 800,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next-cal",
    prevEl: ".swiper-button-prev-cal",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// Status Swiper
const statusSwiper = new Swiper(".status-swiper", {
  slidesPerView: 3,
  spaceBetween: 15,
  loop: true,
  speed: 800,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: { slidesPerView: 1.2, spaceBetween: 10 },
    768: { slidesPerView: 1.2, spaceBetween: 15 },
    1024: { slidesPerView: 3, spaceBetween: 20 },
  },
});

// video swiper
const swiper = new Swiper(".video-swiper", {
  loop: false,
  pagination: { el: ".swiper-pagination", clickable: true },
  spaceBetween: 10,
});

swiper.on("slideChange", function () {
  document.querySelectorAll(".video-poster").forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });
});

