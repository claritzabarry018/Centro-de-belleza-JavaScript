// --- Interacciones del Centro de Belleza (Productos, Promociones y Menú) ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Resaltar filas de la tabla de productos al pasar el cursor
  const filasProductos = document.querySelectorAll("table tr");
  filasProductos.forEach((fila, indice) => {
    if (indice === 0) return; // Ignora el encabezado
    fila.addEventListener("mouseenter", () => {
      fila.style.backgroundColor = "#ffeaf2";
    });
    fila.addEventListener("mouseleave", () => {
      fila.style.backgroundColor = indice % 2 === 0 ? "#f9f9f9" : "#ffffff";
    });
  });

  // 2. Mostrar detalle al hacer clic en una tarjeta de promociones
  const tarjetasPromocion = document.querySelectorAll(".contenedor-promociones > div");
  tarjetasPromocion.forEach((tarjeta) => {
    tarjeta.style.cursor = "pointer";
    tarjeta.addEventListener("click", () => {
      const titulo = tarjeta.querySelector("h3, h4, strong")?.textContent || "Promoción seleccionada";
      alert(`Has seleccionado: ${titulo}. ¡Agenda tu cita para aprovecharla!`);
    });
  });

  // 3. Marcar activo el enlace del menú según la página actual
  const enlacesMenu = document.querySelectorAll("nav a");
  enlacesMenu.forEach((enlace) => {
    if (enlace.href === window.location.href) {
      enlace.style.fontWeight = "bold";
      enlace.style.textDecoration = "underline";
    }
  });
});
