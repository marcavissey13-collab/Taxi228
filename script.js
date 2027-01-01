// TAXI228 WEBSITE

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

const openImage = document.getElementById("openImage");
const closeImage = document.getElementById("closeImage");
const imageViewer = document.getElementById("imageViewer");

const languageButton = document.getElementById("languageButton");

// MOBILE NAVIGATION

function closeMenu() {

    navigation.classList.remove("active");

    menuButton.setAttribute("aria-expanded", "false");

}

menuButton.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

document.querySelectorAll("header a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("click", event => {

    if (!event.target.closest("header")) {
        closeMenu();
    }

});

// FULLSCREEN GAMEPLAY

openImage.addEventListener("click", () => {

    imageViewer.showModal();

    document.body.style.overflow = "hidden";

});

closeImage.addEventListener("click", () => {

    imageViewer.close();

});

imageViewer.addEventListener("click", event => {

    if (event.target === imageViewer) {

        imageViewer.close();

    }

});

imageViewer.addEventListener("close", () => {

    document.body.style.overflow = "";

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMenu();

    }

});

// ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section");

const navigationLinks = document.querySelectorAll(
    ".navigation a"
);

function updateNavigation() {

    let current = "home";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 150) {

            current = section.id;

        }

    });

    const atBottom =
        window.innerHeight + window.scrollY
        >= document.documentElement.scrollHeight - 5;

    if (atBottom) {
        current = "download";
    }

    navigationLinks.forEach(link => {

        const active =
            link.getAttribute("href") === "#" + current;

        link.classList.toggle("active", active);

    });

}

window.addEventListener(
    "scroll",
    updateNavigation,
    { passive: true }
);

updateNavigation();

// ENGLISH AND FRENCH

const translations = {

    en: {

        navigation: [
            "Home",
            "The Game",
            "Gameplay",
            "Download"
        ],

        navDownload: "Get Taxi228",

        heroDescription:
            "Take the wheel and experience life as a taxi driver in Lomé.",

        heroDownload:
            "Download game",

        heroGameplay:
            "View gameplay",

        availability:
            "For Windows and macOS",

        aboutLabel:
            "THE GAME",

        aboutTitle:
            "Welcome to Lomé.",

        aboutOne:
            "Your day begins at home. Choose your taxi, start the engine and head into the city.",

        aboutTwo:
            "From the busy Grand Marché to the Atlantic coastline, transport passengers through the streets of Togo's capital.",

        aboutThree:
            "Earn money in FCFA, reach your daily target and decide whether to work overtime or return home.",

        gameplayLabel:
            "GAMEPLAY",

        gameplayTitle:
            "Behind the wheel.",

        gameplayNote:
            "Captured in-game",

        cameraView:
            "First-person view",

        featureOneTitle:
            "Explore the city",

        featureOneText:
            "Discover local neighborhoods, markets, coastal roads and familiar landmarks around Lomé.",

        featureTwoTitle:
            "Drive through the day",

        featureTwoText:
            "Navigate traffic, changing weather, busy intersections and nighttime journeys.",

        featureThreeTitle:
            "Life outside the taxi",

        featureThreeText:
            "Explore on foot, take a meal break and return home to rest after a long shift.",

        downloadTitle:
            "Download Taxi228",

        downloadDescription:
            "Choose your operating system.",

        windowsDescription:
            "Windows installer · .exe",

        macDescription:
            "Mac disk image · .dmg",

        copyright:
            "© 2027 Taxi228. All rights reserved."

    },

    fr: {

        navigation: [
            "Accueil",
            "Le jeu",
            "Gameplay",
            "Télécharger"
        ],

        navDownload:
            "Obtenir Taxi228",

        heroDescription:
            "Prenez le volant et découvrez le quotidien d'un chauffeur de taxi à Lomé.",

        heroDownload:
            "Télécharger le jeu",

        heroGameplay:
            "Voir le gameplay",

        availability:
            "Pour Windows et macOS",

        aboutLabel:
            "LE JEU",

        aboutTitle:
            "Bienvenue à Lomé.",

        aboutOne:
            "Votre journée commence à la maison. Choisissez votre taxi, démarrez le moteur et prenez la route.",

        aboutTwo:
            "Du Grand Marché au bord de mer, transportez vos passagers dans les rues de la capitale togolaise.",

        aboutThree:
            "Gagnez de l'argent en FCFA, atteignez votre objectif quotidien et choisissez de prolonger votre journée ou de rentrer chez vous.",

        gameplayLabel:
            "GAMEPLAY",

        gameplayTitle:
            "Au volant.",

        gameplayNote:
            "Capture du jeu",

        cameraView:
            "Vue à la première personne",

        featureOneTitle:
            "Explorez la ville",

        featureOneText:
            "Découvrez les quartiers, les marchés, les routes côtières et les lieux emblématiques de Lomé.",

        featureTwoTitle:
            "Conduisez de jour comme de nuit",

        featureTwoText:
            "Affrontez la circulation, les changements de météo, les carrefours animés et les trajets nocturnes.",

        featureThreeTitle:
            "La vie en dehors du taxi",

        featureThreeText:
            "Explorez la ville à pied, faites une pause pour manger et rentrez vous reposer après une longue journée.",

        downloadTitle:
            "Télécharger Taxi228",

        downloadDescription:
            "Choisissez votre système d'exploitation.",

        windowsDescription:
            "Programme d'installation Windows · .exe",

        macDescription:
            "Image disque Mac · .dmg",

        copyright:
            "© 2027 Taxi228. Tous droits réservés."

    }

};

// LANGUAGE PREFERENCE

let currentLanguage = "en";

try {

    currentLanguage =
        localStorage.getItem("taxi228Language") ||
        (navigator.language.startsWith("fr") ? "fr" : "en");

} catch {

    currentLanguage = "en";

}

function changeLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    const data = translations[language];

    document.documentElement.lang = language;

    document.title = language === "fr"
        ? "Taxi228 — Site officiel"
        : "Taxi228 — Official Website";

    navigationLinks.forEach((link, index) => {

        link.textContent = data.navigation[index];

    });

    document.querySelector(".nav-download").textContent =
        data.navDownload;

    Object.keys(data).forEach(key => {

        const element = document.getElementById(key);

        if (element && typeof data[key] === "string") {

            element.textContent = data[key];

        }

    });

    languageButton.textContent =
        language === "en" ? "FR" : "EN";

    languageButton.setAttribute(
        "aria-label",
        language === "en"
            ? "Switch to French"
            : "Passer en anglais"
    );

    currentLanguage = language;

    try {

        localStorage.setItem(
            "taxi228Language",
            language
        );

    } catch {

        // Continue without saving the preference.

    }

}

languageButton.addEventListener("click", () => {

    const nextLanguage =
        currentLanguage === "en" ? "fr" : "en";

    changeLanguage(nextLanguage);

});

changeLanguage(currentLanguage);