// 上方選單和頁尾：index.html 和 report.html 都會用到

const header = document.querySelector("header");
const menuButton = document.querySelector("[data-menu-button]");
const mobileMenu = document.querySelector("[data-mobile-menu]");

// 往下捲超過 24px，選單就換成較實的底色和底線
function updateHeader() {
  const scrolled = window.scrollY > 24;
  header.classList.toggle("bg-background-50/95", scrolled);
  header.classList.toggle("border-primary-200/60", scrolled);
  header.classList.toggle("backdrop-blur", scrolled);
  header.classList.toggle("bg-background-50/70", !scrolled);
  header.classList.toggle("border-transparent", !scrolled);
}

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuButton.setAttribute("aria-expanded", open);
  menuButton.querySelector("i").className = open ? "ri-close-line text-lg" : "ri-menu-line text-lg";
}

export function setupLayout() {
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  menuButton.addEventListener("click", () => setMenu(mobileMenu.hidden));
  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.querySelector("[data-year]").textContent = new Date().getFullYear();
}
