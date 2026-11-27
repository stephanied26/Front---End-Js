import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const contenedor = document.getElementById("contenedor-carrito");
  const divAcciones = document.getElementById("acciones-carrito");
  const resumenCarrito = document.getElementById("resumen-carrito");

  // Limpiamos todo antes de volver a renderizar
  contenedor.innerHTML = "";
  divAcciones.innerHTML = "";
  resumenCarrito.innerHTML = "";

  //Si no hay productos en el carrito
  if (!carrito.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "Tu carrito está vacío";

    contenedor.appendChild(mensaje);

    return;
  }

  // Renderizado de tarjetas
  carrito.forEach((producto, index) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card", "text-dark");

    const titulo = document.createElement("h3");
    titulo.textContent = producto.title;

    const precio = document.createElement("p");
    precio.classList.add("precio");
    precio.textContent = `$${producto.price}`;

    const imagen = document.createElement("img");
    imagen.src = producto.images[0];
    imagen.alt = producto.title;

    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn", "btn-eliminar-carrito");
    btnEliminar.textContent = "Eliminar producto";

    btnEliminar.addEventListener("click", () => {
      eliminarProducto(index);
      renderizarCarrito();
    });

    tarjeta.append(imagen, titulo, precio, btnEliminar);
    contenedor.appendChild(tarjeta);
  });

  // Cálculo del total con reduce()
  const total = carrito.reduce((acumulador, producto) => {
    return acumulador + Number(producto.price);
  }, 0);

  //Renderizado del resumen
  const textoTotal = document.createElement("p");
  textoTotal.classList.add("total-carrito");
  // .toFixed(2) evita decimales infinitos en JavaScript
  textoTotal.textContent = `Total: $${total.toFixed(2)}`;

  resumenCarrito.appendChild(textoTotal);

  //Boton Vaciar Carrito
  const btnVaciar = document.createElement("button");
  btnVaciar.classList.add("btn", "btn-vaciar-carrito");
  btnVaciar.textContent = "Vaciar carrito";

  btnVaciar.addEventListener("click", () => {
    vaciarCarrito();
    renderizarCarrito();
  });

  divAcciones.appendChild(btnVaciar);
};

document.addEventListener("DOMContentLoaded", () => {
  renderizarCarrito();
});
