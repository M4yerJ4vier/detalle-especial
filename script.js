
const musica = document.getElementById('musica-fondo');


// =====================================
// INTRODUCCIÓN DE FLORES
// =====================================

window.addEventListener('load', () => {

    setTimeout(() => {

        const intro = document.getElementById('intro-flores');

        intro.remove();

        document
            .getElementById('pantalla-musica')
            .classList.remove('oculto');

    }, 5500);

});


// =====================================
// CONTROL DE MÚSICA
// =====================================

function gestionarMusica(reproducir) {

    if (reproducir) {

        musica.play().catch(error => {
            console.log(
                "No se pudo reproducir la música:",
                error
            );
        });

    }

    document
        .getElementById('pantalla-musica')
        .classList.add('oculto');

    document
        .getElementById('pantalla-sobre')
        .classList.remove('oculto');

}


// =====================================
// ABRIR CARTA
// =====================================

function abrirCarta() {

    document
        .getElementById('pantalla-sobre')
        .classList.add('oculto');

    document
        .getElementById('pantalla-carta')
        .classList.remove('oculto');

}


// =====================================
// SISTEMA DE SONIDOS PARA LOS BOTONES
// =====================================

let contextoAudio;

function reproducirSonido(tipo = "click") {

    // Crear el contexto de audio cuando se pulse un botón
    if (!contextoAudio) {
        contextoAudio = new (
            window.AudioContext || window.webkitAudioContext
        )();
    }

    if (contextoAudio.state === "suspended") {
        contextoAudio.resume();
    }

    const ahora = contextoAudio.currentTime;

    function nota(frecuencia, inicio, duracion, volumen = 0.08) {

        const oscilador = contextoAudio.createOscillator();
        const ganancia = contextoAudio.createGain();

        oscilador.type = "sine";
        oscilador.frequency.setValueAtTime(frecuencia, ahora + inicio);

        ganancia.gain.setValueAtTime(0, ahora + inicio);
        ganancia.gain.linearRampToValueAtTime(
            volumen, ahora + inicio + 0.01
        );

        ganancia.gain.exponentialRampToValueAtTime(
            0.001, ahora + inicio + duracion
        );

        oscilador.connect(ganancia);
        ganancia.connect(contextoAudio.destination);

        oscilador.start(ahora + inicio);
        oscilador.stop(ahora + inicio + duracion + 0.02);
    }

    if (tipo === "click") {

        // Clic suave
        nota(750, 0, 0.08, 0.035);

    }

    if (tipo === "campanita") {

        // Dos notas delicadas
        nota(880, 0, 0.35, 0.07);
        nota(1174, 0.12, 0.45, 0.05);

    }

    if (tipo === "carta") {

        // Pequeña melodía romántica
        nota(659, 0, 0.4, 0.06);
        nota(784, 0.16, 0.45, 0.06);
        nota(1046, 0.34, 0.65, 0.05);

    }
}


// =====================================
// ASIGNAR SONIDOS A LOS BOTONES
// =====================================

document.querySelectorAll(".btn").forEach(boton => {

    boton.addEventListener("click", () => {

        if (boton.classList.contains("btn-si")) {
            reproducirSonido("campanita");
        }

        else if (boton.classList.contains("btn-abrir")) {
            reproducirSonido("carta");
        }

        else {
            reproducirSonido("click");
        }

    });

});

