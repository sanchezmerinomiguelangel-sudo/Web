const musicaFondo = document.getElementById("musicaFondo");

// Muestra una diapositiva y oculta las demás.
function mostrarPantalla(numero) {
    const totalPantallas = 23;

    // Pausar los vídeos al cambiar de diapositiva.
    document.querySelectorAll(".video-gato").forEach(video => {
        video.pause();
    });

    for (let i = 1; i <= totalPantallas; i++) {
        document.getElementById(`pantalla${i}`).hidden = (i !== numero);
    }

    // Música de fondo entre las diapositivas 2 y 11.
    if (numero >= 1 && numero <= 11) {
        if (musicaFondo.paused) {
            musicaFondo.play().catch(error => {
                console.warn("No se pudo reproducir la música:", error);
            });
        }
    } else {
        musicaFondo.pause();

        if (numero === 1) {
            musicaFondo.currentTime = 0;
        }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}