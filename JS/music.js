
/* =========================================
   OUR LOVE WRAPPED
   MUSIC CONTROLLER
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("background-music");
    const musicButton = document.getElementById("music-button");
    const musicLabel = document.querySelector(".music-label");

    if (!music || !musicButton) {
        console.error("Elementos de música não encontrados.");
        return;
    }

    music.volume = 0.5;

    function updateButton(isPlaying) {

        musicButton.classList.toggle("playing", isPlaying);

        musicButton.setAttribute(
            "aria-label",
            isPlaying ? "Pausar música" : "Tocar música"
        );

        if (musicLabel) {
            musicLabel.textContent = isPlaying
                ? "Pause our song"
                : "Play our song";
        }

    }

    async function playMusic() {

        try {

            await music.play();
            updateButton(true);

        } catch (error) {

            console.error("Erro ao tocar música:", error);

            updateButton(false);

        }

    }

    function pauseMusic() {

        music.pause();
        updateButton(false);

    }

    musicButton.addEventListener("click", () => {

        if (music.paused) {
            playMusic();
        } else {
            pauseMusic();
        }

    });

    music.addEventListener("play", () => updateButton(true));

    music.addEventListener("pause", () => updateButton(false));

    music.addEventListener("error", () => {

        console.error(
            "Erro ao carregar o arquivo de áudio:",
            music.error
        );

    });

    updateButton(false);

});
