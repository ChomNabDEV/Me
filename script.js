document.querySelectorAll(".navRight a").forEach((link) => {
  link.addEventListener("click", function () {
    document
      .querySelectorAll(".navRight a")
      .forEach((l) => l.classList.remove("locked"));
    this.classList.add("locked");
  });
});

const navLeft = document.getElementById("navLeft");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navLeft.classList.add("scrolled");
  } else {
    navLeft.classList.remove("scrolled");
  }
});
