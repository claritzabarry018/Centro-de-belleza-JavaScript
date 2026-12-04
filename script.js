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
// === Parte de Youmelky: formulario de citas ===
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario-cita");

    // Evita errores en páginas que no tienen este formulario.
    if (!formulario) {
        return;
    }

    const nombre = document.getElementById("nombre");
    const telefono = document.getElementById("telefono");
    const fecha = document.getElementById("fecha");
    const hora = document.getElementById("hora");
    const mensaje = document.getElementById("mensaje");

    // JavaScript mostrará los errores dentro de la página.
    formulario.noValidate = true;

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        mensaje.textContent = "";

        const errores = [];

        // Leer y limpiar los datos escritos.
        const nombreCompleto = nombre.value.trim().replace(/\s+/g, " ");
        const contacto = telefono.value.trim();
        const digitosTelefono = contacto.replace(/\D/g, "");

        const serviciosSeleccionados = formulario.querySelectorAll(
            'input[name="servicios"]:checked'
        );

        // Validar nombre y apellido, admitiendo letras y acentos.
        const formatoNombre =
            /^[\p{L}\p{M}]+(?:[ '’-][\p{L}\p{M}]+)*$/u;

        if (
            !formatoNombre.test(nombreCompleto) ||
            nombreCompleto.split(" ").length < 2
        ) {
            errores.push("Escribe tu nombre y al menos un apellido.");
        }

        // Admitir espacios, guiones, paréntesis y el prefijo +1.
        const caracteresTelefono = /^\+?[\d\s().-]+$/;

        const longitudTelefonoValida =
            digitosTelefono.length === 10 ||
            (
                digitosTelefono.length === 11 &&
                digitosTelefono.startsWith("1")
            );

        if (
            !caracteresTelefono.test(contacto) ||
            !longitudTelefonoValida
        ) {
            errores.push(
                "Escribe un teléfono de 10 dígitos o de 11 comenzando por 1."
            );
        }

        // Comprobar la selección de servicios.
        if (serviciosSeleccionados.length === 0) {
            errores.push("Selecciona al menos un servicio.");
        }

        // Comprobar fecha y hora.
        if (!fecha.value || !fecha.validity.valid) {
            errores.push("Selecciona una fecha válida.");
        }

        if (!hora.value || !hora.validity.valid) {
            errores.push("Selecciona una hora válida.");
        }

        // Detener el proceso cuando haya datos incorrectos.
        if (errores.length > 0) {
            mensaje.textContent = errores.join(" ");
            return;
        } else {
            mensaje.textContent =
                "Datos correctos. Solicitud simulada; la cita no está confirmada.";

           // Sumar los precios y las duraciones de los servicios seleccionados.
let precioTotal = 0;
let duracionTotal = 0;

for (const servicio of serviciosSeleccionados) {
    const precio = Number(servicio.dataset.precio);
    const duracion = Number(servicio.dataset.duracion);

    // Comprobar que el servicio tenga datos numéricos válidos.
    if (
        !Number.isFinite(precio) ||
        !Number.isFinite(duracion) ||
        precio <= 0 ||
        duracion <= 0
    ) {
        mensaje.textContent =
            "No se pudo calcular uno de los servicios. Revisa su información.";
        return;
    }

    precioTotal += precio;
    duracionTotal += duracion;
}

// Mostrar los resultados dentro de la página.
mensaje.textContent =
    "Datos correctos. Solicitud simulada; la cita no está confirmada. " +
    "Total estimado: RD$" +
    precioTotal.toLocaleString("es-DO") +
    ". Duración total: " +
    duracionTotal +
    " minutos.";
        }
    });
});