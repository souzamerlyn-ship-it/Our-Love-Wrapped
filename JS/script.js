
/* =========================================
   OUR LOVE WRAPPED
   MAIN SCRIPT
   4YOU STUDIO
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 01. CONFIGURAÇÕES
    // =====================================

    const config = window.loveConfig;

    const screens = document.querySelectorAll(".screen");

    const startButton = document.getElementById("start-button");
    const restartButton = document.getElementById("restart-button");

    let currentScreen = "opening";


    // =====================================
    // 02. NAVEGAÇÃO ENTRE TELAS
    // =====================================

    function showScreen(screenId) {

        const targetScreen = document.getElementById(screenId);

        if (!targetScreen) {
            console.error("Tela não encontrada:", screenId);
            return;
        }

        screens.forEach(screen => {
            screen.classList.remove("active");
        });

        targetScreen.classList.add("active");

        currentScreen = screenId;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // BOTÃO INICIAL
    if (startButton) {

        startButton.addEventListener("click", () => {
    console.log("Botão inicial clicado!");
    showScreen("story");
});

    }


    // BOTÕES DE PRÓXIMA TELA
    document.querySelectorAll(".next-button").forEach(button => {

        button.addEventListener("click", () => {

            const nextScreen = button.dataset.next;

            showScreen(nextScreen);

        });

    });


    // BOTÃO DE RECOMEÇAR
    if (restartButton) {

        restartButton.addEventListener("click", () => {
            showScreen("opening");
        });

    }


    // =====================================
    // 03. CONTADOR DO RELACIONAMENTO
    // =====================================

    const startDate = new Date(
        `${config.couple.startDate}T00:00:00`
    );

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const statDays = document.getElementById("stat-days");


    function updateCounter() {

        const now = new Date();

        const difference = Math.max(
            0,
            now.getTime() - startDate.getTime()
        );

        const totalSeconds = Math.floor(difference / 1000);

        const days = Math.floor(totalSeconds / 86400);

        const hours = Math.floor(
            (totalSeconds % 86400) / 3600
        );

        const minutes = Math.floor(
            (totalSeconds % 3600) / 60
        );

        const seconds = totalSeconds % 60;


        if (daysElement) {
            daysElement.textContent = days;
        }

        if (hoursElement) {
            hoursElement.textContent = String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent = String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent = String(seconds).padStart(2, "0");
        }

        if (statDays) {
            statDays.textContent = days;
        }

    }


    updateCounter();

    setInterval(updateCounter, 1000);


    // =====================================
    // 04. PERSONALIZAÇÃO DOS NOMES
    // =====================================

    const firstName = config.couple.firstName;
    const secondName = config.couple.secondName;

    document.title = `${firstName} & ${secondName} | Our Love Wrapped`;

    const openingEyebrow = document.querySelector(
        ".opening-content .eyebrow"
    );

    if (openingEyebrow) {
        openingEyebrow.textContent =
            `${firstName} & ${secondName}'s little story`;
    }


    // =====================================
    // 05. PERSONALIZAÇÃO DA MÚSICA
    // =====================================

    const songTitle = document.querySelector(
        ".song-information h3"
    );

    const songArtist = document.querySelector(
        ".song-information p"
    );

    const audioSource = document.querySelector(
        "#background-music source"
    );

    if (songTitle) {
        songTitle.textContent = config.music.title;
    }

    if (songArtist) {
        songArtist.textContent = config.music.artist;
    }

    if (audioSource) {
        audioSource.src = config.music.file;

        const audio = document.getElementById("background-music");

        if (audio) {
            audio.load();
        }
    }


    // =====================================
    // 06. PERSONALIZAÇÃO DAS FOTOGRAFIAS
    // =====================================

    const memoryImages = document.querySelectorAll(
        ".memory-card img"
    );

    config.photos.forEach((photo, index) => {

        const image = memoryImages[index];

        if (!image) return;

        image.src = photo.file;
        image.alt = photo.description;

        const caption = image
            .closest(".memory-card")
            .querySelector("figcaption");

        if (caption) {
            const number = String(index + 1).padStart(2, "0");

            caption.innerHTML = `
                <span>${number}</span>
                ${photo.description}
            `;
        }

    });


    // =====================================
    // 07. PERSONALIZAÇÃO DAS PEQUENAS COISAS
    // =====================================

    const littleCards = document.querySelectorAll(
        ".little-card"
    );

    config.littleThings.forEach((item, index) => {

        const card = littleCards[index];

        if (!card) return;

        const icon = card.querySelector(".little-icon");
        const title = card.querySelector("h3");
        const description = card.querySelector("p");

        if (icon) icon.textContent = item.icon;
        if (title) title.textContent = item.title;
        if (description) description.textContent = item.description;

    });


    // =====================================
    // 08. PERSONALIZAÇÃO DA CARTA
    // =====================================

    const greeting = document.querySelector(".letter-greeting");

    const letterParagraphs = document.querySelectorAll(
        ".letter-text"
    );

    const signature = document.querySelector(".letter-signature");

    if (greeting) {
        greeting.textContent = config.letter.greeting;
    }

    config.letter.paragraphs.forEach((paragraph, index) => {

        if (letterParagraphs[index]) {
            letterParagraphs[index].textContent = paragraph;
        }

    });

    if (signature) {

        signature.innerHTML = `
            ${config.letter.signature}<br>
            ${config.letter.ending}
        `;

    }


    // =====================================
    // 09. PERSONALIZAÇÃO DAS CORES
    // =====================================

    const root = document.documentElement;

    root.style.setProperty(
        "--wine",
        config.theme.primaryColor
    );

    root.style.setProperty(
        "--cream",
        config.theme.secondaryColor
    );

    root.style.setProperty(
        "--pink",
        config.theme.accentColor
    );


    // =====================================
    // 10. REGISTRO INICIAL
    // =====================================

    console.log("Our Love Wrapped iniciado!");
    console.log("Casal:", firstName, "&", secondName);
    console.log("Tela atual:", currentScreen);

});
