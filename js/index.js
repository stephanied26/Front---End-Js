import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("contenedor-tarjetas");

  let categoria = "laptops";

  let urlCategoria = `https://dummyjson.com/products/category/${categoria}`;
  let url = "https://dummyjson.com/products";

  /* if (categoria) {
    const tituloCategoria = document.createElement("h3");
    tituloCategoria.textContent = `Categoria: ${categoria}`;

    contenedor.appendChild(tituloCategoria);
  } */

  fetch(urlCategoria)
    .then((response) => {
      if (!response.ok) {
        throw new Error("No se pudieron obtener los productos");
      }
      return response.json();
    })
    .then((data) =>
      data.products.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card", "text-dark");

        const titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        const descripcion = document.createElement("p");
        descripcion.textContent = producto.description;

        const precio = document.createElement("p");
        precio.classList.add("precio");
        precio.textContent = `$${producto.price}`;

        const imagen = document.createElement("img");
        imagen.src = producto.images[0];
        imagen.alt = producto.title;

        const boton = document.createElement("button");
        boton.classList.add("btn", "bg-secondary", "text-light");
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", () => {
          agregarAlCarrito(producto);
        });

        tarjeta.append(imagen, titulo, descripcion, precio, boton);
        contenedor.appendChild(tarjeta);
      }),
    )
    .catch((error) => {
      const mensajeError = document.createElement("p");
      mensajeError.textContent = error.message;
      mensajeError.style.color = "red";
      contenedor.appendChild(mensajeError);
    });
});

//El evento "DOMContentLoaded" sirve para que no intentemos acceder a un nodo HTML con el
//  codigo js antes de que el navegador lo cree:
//Por ejemplo: que no lea un getElementById cuando aun no existe ese id.
document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
  renderizarProductos();
});
