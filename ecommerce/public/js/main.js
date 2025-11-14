// ===========================
// AGREGAR PRODUCTOS AL CARRITO
// ===========================
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarAlCarrito(id) {
  const producto = document.querySelector(`button[onclick="agregarAlCarrito(${id})"]`).parentElement;
  const nombre = producto.querySelector("h2").textContent;
  const precio = producto.querySelector("p").textContent.replace("Precio: $", "");

  carrito.push({ id, nombre, precio });
  localStorage.setItem("carrito", JSON.stringify(carrito));

  alert(`${nombre} agregado al carrito 🛒`);
}

// ===========================
// MOSTRAR EL CARRITO (solo en carrito.ejs)
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  const carritoContainer = document.getElementById("carrito");
  const btnVaciar = document.getElementById("vaciar");

  if (!carritoContainer) return; // solo ejecuta esto si estamos en /carrito

  function mostrarCarrito() {
    carritoContainer.innerHTML = "";

    if (carrito.length === 0) {
      carritoContainer.innerHTML = "<p>Tu carrito está vacío 💤</p>";
      return;
    }

    carrito.forEach((item, index) => {
      carritoContainer.innerHTML += `
        <div class="producto">
          <h2>${item.nombre}</h2>
          <p>Precio: $${item.precio}</p>
          <button onclick="eliminar(${index})">Eliminar</button>
        </div>
      `;
    });
  }

  window.eliminar = (index) => {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
  };

  btnVaciar.addEventListener("click", () => {
    localStorage.removeItem("carrito");
    carrito = [];
    mostrarCarrito();
  });

  mostrarCarrito();
});
