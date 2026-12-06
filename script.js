const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const searchForm = document.querySelector("#searchForm");
const destinationInput = document.querySelector('input[name="destination"]');
const toast = document.querySelector("#toast");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const destination = destinationInput.value.trim();
  toast.textContent = destination
    ? `正在搜尋「${destination}」的精彩旅程`
    : "請輸入想前往的目的地";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
});
