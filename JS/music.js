
/* =========================================
   OUR LOVE WRAPPED
   MUSIC CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("background-music");
    const musicButton = document.getElementById("music-button");
    const musicLabel = document.querySelector(".music-label");

    // Verifica se os elementos existem
    if (!music || !musicButton) {
        return;
    }

    // Estado inicial
    music.volume = 0.5;

    musicButton.classList.remove("playing");

    // FUNÇÃO DE TOCAR
    async function playMusic() {

        try {

            await music.play();

            musicButton.classList.add("playing");

            musicButton.setAttribute(
                "aria-label",
                "Pausar música"
            );

            if (musicLabel) {
                musicLabel.textContent = "Pause our song";
            }

        } catch (error) {

            console.error(
                "Não foi possível reproduzir a música:",
                error
            );

        }

    }


    // FUNÇÃO DE PAUSAR
    function pauseMusic() {

        music.pause();

        musicButton.classList.remove("playing");

        musicButton.setAttribute(
            "aria-label",
            "Tocar música"
        );

        if (musicLabel) {
            musicLabel.textContent = "Play our song";
        }

    }


    // BOTÃO DE CONTROLE
    musicButton.addEventListener("click", () => {

        if (music.paused) {
            playMusic();
        } else {
            pauseMusic();
        }

    });


    // ATUALIZA CASO A MÚSICA TERMINE OU SEJA PAUSADA
    music.addEventListener("pause", () => {

        musicButton.classList.remove("playing");

    });


    music.addEventListener("play", () => {

        musicButton.classList.add("playing");

    });

});
