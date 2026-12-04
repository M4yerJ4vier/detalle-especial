
const musica = document.getElementById('musica-fondo');

const transicion = document.getElementById('pantalla-transicion');
const tituloTransicion = document.getElementById('titulo-transicion');
const textoTransicion = document.getElementById('texto-transicion');
const iconoTransicion = document.getElementById('icono-transicion');
const cargaTransicion = document.getElementById('carga-transicion');

let contextoAudio;


// =====================================
// INTRODUCCIÓN DE FLORES
// =====================================

window.addEventListener('load', () => {

    setTimeout(() => {

        document.getElementById('intro-flores').remove();

        document
            .getElementById('pantalla-musica')
            .classList.remove('oculto');

    }, 5500);

});


// =====================================
// SISTEMA DE SONIDOS
// =====================================

function reproducirSonido(tipo) {

    if (!contextoAudio) {

        contextoAudio = new (
            window.AudioContext || window.webkitAudioContext
        )();

    }

    if (contextoAudio.state === "suspended") {
        contextoAudio.resume();
    }

    const ahora = contextoAudio.currentTime;

    function nota(frecuencia, inicio, duracion, volumen = 0.06) {

        const oscilador = contextoAudio.createOscillator();
        const ganancia = contextoAudio.createGain();

        oscilador.type = "sine";

        oscilador.frequency.setValueAtTime(
            frecuencia,
            ahora + inicio
        );

        ganancia.gain.setValueAtTime(0, ahora + inicio);

        ganancia.gain.linearRampToValueAtTime(
            volumen,
            ahora + inicio + 0.01
        );

        ganancia.gain.exponentialRampToValueAtTime(
            0.001,
            ahora + inicio + duracion
        );

        oscilador.connect(ganancia);
        ganancia.connect(contextoAudio.destination);

        oscilador.start(ahora + inicio);

        oscilador.stop(
            ahora + inicio + duracion + 0.02
        );

    }

    if (tipo === "click") {

        nota(750, 0, 0.08, 0.035);

    }

    if (tipo === "campanita") {

        nota(880, 0, 0.35, 0.07);
        nota(1174, 0.12, 0.45, 0.05);

    }

    if (tipo === "carta") {

        nota(659, 0, 0.4, 0.06);
        nota(784, 0.16, 0.45, 0.06);
        nota(1046, 0.34, 0.65, 0.05);

    }

}


// =====================================
// MOSTRAR MENSAJES ANIMADOS
// =====================================

function mostrarTransicion(titulo, texto, icono, conCarga = true) {

    tituloTransicion.textContent = titulo;
    textoTransicion.textContent = texto;
    iconoTransicion.textContent = icono;

    cargaTransicion.classList.toggle(
        'sin-carga',
        !conCarga
    );

    // Reiniciar animación de la barra
    const barra = cargaTransicion.querySelector('.barra-carga');

    barra.style.animation = 'none';

    void barra.offsetWidth;

    barra.style.animation = '';

    transicion.classList.add('activa');

}


// =====================================
// OCULTAR TRANSICIÓN
// =====================================

function ocultarTransicion() {

    transicion.classList.remove('activa');

}


// =====================================
// CAMBIAR PANTALLAS
// =====================================

function mostrarSobre() {

    ocultarTransicion();

    document
        .getElementById('pantalla-musica')
        .classList.add('oculto');

    document
        .getElementById('pantalla-sobre')
        .classList.remove('oculto');

}


// =====================================
// BOTÓN DE MÚSICA
// =====================================

function gestionarMusica(reproducir) {

    if (reproducir) {

        reproducirSonido("campanita");

        mostrarTransicion(
            "Reproduciendo nuestra canción...",
            "Una pequeña melodía para acompañar este momento. ♡",
            "♫",
            true
        );

        musica.play().catch(error => {

            console.log("No se pudo reproducir la música:", error);

            tituloTransicion.textContent = "Un pequeño inconveniente...";
            textoTransicion.textContent = "No se pudo iniciar la música, pero la sorpresa continúa. ♡";

        });

    } else {

        reproducirSonido("click");

        mostrarTransicion(
            "¡Te lo perdiste! XD",
            "Pero no importa, todavía tengo una sorpresa para ti. ♡",
            "😹",
            false
        );

    }

    setTimeout(() => {

        mostrarSobre();

    }, 2000);

}


// =====================================
// BOTÓN ABRIR CARTA
// =====================================

function abrirCarta() {

    reproducirSonido("carta");

    mostrarTransicion(
        "Abriendo tu carta...",
        "He preparado unas palabras especialmente para ti. ♡",
        "✉",
        true
    );

    setTimeout(() => {

        ocultarTransicion();

        document
            .getElementById('pantalla-sobre')
            .classList.add('oculto');

        document
            .getElementById('pantalla-carta')
            .classList.remove('oculto');

    }, 2000);

}
