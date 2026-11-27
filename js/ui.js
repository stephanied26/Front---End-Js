export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.length || "";
  }
};

export const mostrarMensaje = (texto) => {
  Swal.fire({
    title: "Listo!",
    text: texto,
    icon: "success",
    confirmButtonText: "Ok",
    confirmButtonColor: "#1a1c1b",
  });
};
