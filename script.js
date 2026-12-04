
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
