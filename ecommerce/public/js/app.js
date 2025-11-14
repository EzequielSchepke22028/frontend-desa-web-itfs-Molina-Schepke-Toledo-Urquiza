document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");

  function loadPage(page) {
    fetch(page)
      .then(res => res.text())
      .then(html => {
        app.innerHTML = html;
      });
  }

  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const page = e.target.getAttribute("href");
      loadPage(page);
    });
  });
});