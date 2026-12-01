
/* =========================================
   ELEMENTOS DE LA PÁGINA
========================================= */

// Botones de navegación
const botonComenzar = document.getElementById("comenzar");
const botonSiguiente1 = document.getElementById("siguienteCapitulo");
const botonSiguiente2 = document.getElementById("siguienteCapitulo2");
const botonSiguiente3 = document.getElementById("siguienteCapitulo3");
const botonSiguiente4 = document.getElementById("siguienteCapitulo4");
const botonSiguiente5 = document.getElementById("siguienteCapitulo5");

// Secciones
const portada = document.querySelector(".portada");
const capitulo1 = document.getElementById("capitulo1");
const capitulo2 = document.getElementById("capitulo2");
const capitulo3 = document.getElementById("capitulo3");
const capitulo4 = document.getElementById("capitulo4");
const capitulo5 = document.getElementById("capitulo5");
const capitulo6 = document.getElementById("capitulo6");


/* =========================================
   FUNCIÓN PARA CAMBIAR DE CAPÍTULO
========================================= */

function mostrarCapitulo(actual, siguiente) {

    actual.classList.remove("activo");
    siguiente.classList.add("activo");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   PORTADA → CAPÍTULO 1
========================================= */

botonComenzar.addEventListener("click", () => {

    portada.style.display = "none";
    capitulo1.classList.add("activo");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   CAPÍTULO 1 → CAPÍTULO 2
========================================= */

botonSiguiente1.addEventListener("click", () => {
    mostrarCapitulo(capitulo1, capitulo2);
});


/* =========================================
   CAPÍTULO 2 → CAPÍTULO 3
========================================= */

botonSiguiente2.addEventListener("click", () => {
    mostrarCapitulo(capitulo2, capitulo3);
});


/* =========================================
   CAPÍTULO 3 → CAPÍTULO 4
========================================= */

botonSiguiente3.addEventListener("click", () => {
    mostrarCapitulo(capitulo3, capitulo4);
});


/* =========================================
   CAPÍTULO 4 → CAPÍTULO 5
========================================= */

botonSiguiente4.addEventListener("click", () => {
    mostrarCapitulo(capitulo4, capitulo5);
});


/* =========================================
   CAPÍTULO 5 → CAPÍTULO 6
========================================= */

botonSiguiente5.addEventListener("click", () => {
    mostrarCapitulo(capitulo5, capitulo6);
});


/* =========================================
   CAPÍTULO 6 - ABRIR LA CARTA
========================================= */

const botonAbrirCarta = document.getElementById("abrirCarta");
const contenedorSobre = document.getElementById("contenedorSobre");
const cartaSecreta = document.getElementById("cartaSecreta");

botonAbrirCarta.addEventListener("click", () => {

    contenedorSobre.style.display = "none";

    cartaSecreta.classList.add("visible");

    cartaSecreta.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =========================================
   MOSTRAR LA PREGUNTA FINAL
========================================= */

const botonMostrarPregunta = document.getElementById("mostrarPregunta");
const preguntaFinal = document.getElementById("preguntaFinal");

botonMostrarPregunta.addEventListener("click", () => {

    cartaSecreta.style.display = "none";

    preguntaFinal.classList.add("visible");

    preguntaFinal.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =========================================
   RESPUESTA: ¡SÍ, QUIERO!
========================================= */

const botonRespuestaSi = document.getElementById("respuestaSi");
const respuestaFinal = document.getElementById("respuestaFinal");
const botonRespuestaPensar = document.getElementById("respuestaPensar");
const mensajePensar = document.getElementById("mensajePensar");

botonRespuestaSi.addEventListener("click", () => {

    respuestaFinal.classList.add("visible");

    mensajePensar.classList.remove("visible");

    botonRespuestaSi.style.display = "none";
    botonRespuestaPensar.style.display = "none";

    respuestaFinal.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =========================================
   RESPUESTA: DÉJAME PENSARLO
========================================= */

botonRespuestaPensar.addEventListener("click", () => {

    mensajePensar.classList.add("visible");

    mensajePensar.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =========================================
   RESPUESTA: NO
========================================= */

const botonRespuestaNo = document.getElementById("respuestaNo");
const mensajeNo = document.getElementById("mensajeNo");

botonRespuestaNo.addEventListener("click", () => {

    mensajeNo.classList.add("visible");

    mensajeNo.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

/* Limpiar mensajes anteriores */
function limpiarMensajesRespuesta() {
    mensajePensar.classList.remove("visible");
    mensajeNo.classList.remove("visible");
}

/* Respuesta: Sí */
botonRespuestaSi.addEventListener("click", () => {
    limpiarMensajesRespuesta();

    respuestaFinal.classList.add("visible");

    botonRespuestaSi.style.display = "none";
    botonRespuestaPensar.style.display = "none";
    botonRespuestaNo.style.display = "none";

    respuestaFinal.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

/* Respuesta: Déjame pensarlo */
botonRespuestaPensar.addEventListener("click", () => {
    limpiarMensajesRespuesta();

    mensajePensar.classList.add("visible");

    mensajePensar.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

/* Respuesta: No */
botonRespuestaNo.addEventListener("click", () => {
    limpiarMensajesRespuesta();

    mensajeNo.classList.add("visible");

    mensajeNo.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

/* =========================================
   REPRODUCTOR DE MÚSICA
========================================= */

const reproductorAudio = document.getElementById("musicaFondo");
const botonMusica = document.getElementById("controlMusica");
const vinilo = document.getElementById("vinilo");

reproductorAudio.volume = 0.35;

// Iniciar música al comenzar la historia
botonComenzar.addEventListener("click", async () => {
    try {
        await reproductorAudio.play();
        actualizarReproductor(true);
    } catch (error) {
        console.log("No se pudo iniciar la música:", error);
    }
});

// Control para pausar y reproducir
botonMusica.addEventListener("click", async () => {
    if (reproductorAudio.paused) {
        try {
            await reproductorAudio.play();
            actualizarReproductor(true);
        } catch (error) {
            console.log("No se pudo reproducir:", error);
        }
    } else {
        reproductorAudio.pause();
        actualizarReproductor(false);
    }
});

// Actualizar apariencia
function actualizarReproductor(reproduciendo) {
    if (reproduciendo) {
        vinilo.classList.add("girando");
        botonMusica.textContent = "Ⅱ";
        botonMusica.setAttribute("aria-label", "Pausar música");
    } else {
        vinilo.classList.remove("girando");
        botonMusica.textContent = "▶";
        botonMusica.setAttribute("aria-label", "Reproducir música");
    }
}

// Mantener sincronizado el reproductor
reproductorAudio.addEventListener("play", () => actualizarReproductor(true));
reproductorAudio.addEventListener("pause", () => actualizarReproductor(false));