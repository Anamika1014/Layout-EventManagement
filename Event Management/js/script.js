// Load Navbar
fetch("navbar.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("navbar-placeholder").innerHTML = data;
  });

// Load Footer
fetch("footer.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("footer-placeholder").innerHTML = data;
  });

  // Navbar
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// FAQ
const items = document.querySelectorAll(".accordion-item");

items.forEach(item => {
  const header = item.querySelector(".accordion-header");
  const button = item.querySelector(".accordion-toggle");

  header.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    items.forEach(i => {
      i.classList.remove("active");
      i.querySelector(".accordion-toggle").textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      button.textContent = "−";
    }
  });
});

