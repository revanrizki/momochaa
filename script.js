// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

hamburger.onclick = () => {
  navbarNav.classList.toggle("active");
  searchForm.classList.remove("active");
};

// Toggle class active untuk Search Form
const searchForm = document.querySelector(".search-form");
const searchButton = document.querySelector("#search-button");
const searchBox = document.querySelector("#search-box");

searchButton.onclick = (e) => {
  e.preventDefault();
  searchForm.classList.toggle("active");
  navbarNav.classList.remove("active");

  if (searchForm.classList.contains("active")) {
    searchBox.focus();
  }
};

// Klik di luar sidebar / search box untuk menghilangkan keduanya
document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }

  if (!searchButton.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }
});

// Fitur Filter Menu dan Otomatis Scroll ke Bagian Menu
if (searchBox) {
  searchBox.addEventListener("input", function (e) {
    const keyword = e.target.value.toLowerCase().trim();
    const menuCards = document.querySelectorAll(".menu-card");

    let adaHasil = false;

    menuCards.forEach((card) => {
      const cardText = card.innerText.toLowerCase();

      if (keyword !== "" && cardText.includes(keyword)) {
        card.style.display = "";
        adaHasil = true;
      } else if (keyword === "") {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

    // Jika sedang mengetik sesuatu, otomatis scroll ke section menu agar produknya terlihat
    if (keyword !== "" && adaHasil) {
      const menuSection = document.querySelector("#menu");
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
}
