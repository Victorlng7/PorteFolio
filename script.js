const translations = {
    "nav.projects": "Projects",
    "nav.profile": "Profile",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.greeting": "Hey there! I'm -",
    "hero.highlight": "Second-year computer science student.",
    "hero.bio":
        "Passionate about building applications, from the interface to the database.",
    "hero.stageCta": "Looking for an internship - Contact me",
    "sections.projects": "Projects",
    "sections.profile": "About me",
    "sections.skills": "Skills",
    "sections.contact": "Get in touch",
    "projects.secondaryTitle": "Other projects",
    "projects.secondaryIntro": "A few additional projects, briefly presented.",
    "projects.pong": "Pong",
    "projects.deployed": "[DEPLOYED]",
    "projects.tryIt": "Try it yourself! →",
    "projects.pongDescription":
        "A TypeScript and Vite remake of the classic Pong game.",
    "projects.blockBreaker": "BlockBreaker",
    "projects.blockBreakerDescription":
        "A BlockBreaker game created in C++ with the SFML library.",
    "projects.weatherApi": "Weather API",
    "projects.weatherApiDescription":
        "A website that displays the weather for a selected area, built with HTML, CSS and Vue.js.",
    "projects.publicApi": "Public API",
    "projects.portfolio": "My portfolio",
    "projects.portfolioDescription":
        "A website showcasing my projects and skills as I look for an internship or job.",
    "projects.secondary5": "Trello with Angular / PHP",
    "projects.secondaryDescription":
        "A Trello-style application built with Angular and PHP.",
    "projects.comingSoon": "[COMING SOON]",
    "projects.github": "View source on GitHub ↗",
    "projects.stack1": "Technology 1",
    "projects.stack2": "Technology 2",
    "projects.stack3": "Technology 3",
    "profile.intro":
        "Second-year computer science student at IUT de Metz, specialising in application development. I enjoy building clear, reliable logic with polished interfaces. Mobility: holder of a Category B driving licence.",
    "profile.stageLink": "Looking for an internship, let's talk",
    "profile.education": "Education",
    "profile.educationValue": "Computer Science degree - IUT de Metz",
    "profile.location": "Location",
    "profile.locationValue": "Grand Est, France",
    "profile.environment": "Languages",
    "profile.languageFrench": "French (native)",
    "profile.languageEnglish": "English (B2)",
    "profile.languageGerman": "German (basic)",
    "profile.status": "Status",
    "profile.statusValue": "Looking for an internship",
    "profile.technical": "Environment",
    "profile.reliable": "Reliable junior profile",
    "contact.networks": "My networks",
    Email: "Email",
    PhP: "PHP",
    "HTML & CSS": "HTML & CSS",
    "ArchLinux / Omarchy": "Arch Linux / Omarchy",
    "Linux Fedora": "Fedora Linux",
    Vscode: "VS Code",
    "SCRUM / Agile": "SCRUM / Agile",
    Documentation: "Documentation",
    "C++ notions": "C++ (basic)",
    JavaScript: "JavaScript",
    TypeScript: "TypeScript",
    "MCD / MLD": "Conceptual / logical data model",
    Looping: "Looping",
    phpMyAdmin: "phpMyAdmin",
    Excel: "Excel",
    CSV: "CSV",
    "Git & GitHub": "Git & GitHub",
    Linux: "Linux",
    Overleaf: "Overleaf",
    "Vercel (deploiement)": "Vercel (deployment)",
    "C++": "C++",
    Arduino: "Arduino",
    PlatformIO: "PlatformIO",
    HTML5: "HTML5",
    CSS3: "CSS3",
    "Memoryx en C": "Memoryx in C",
    "Application interactive développée en C":
        "Interactive application developed in C",
    "Réalisé dans le cadre de ma formation en BUT Informatique, ce projet avait pour objectif la conception d'un programme en C pour structurer des données complexes (tableaux dynamiques, matrices 2D) et d'implémenter une logique algorithmique poussée":
        "Developed as part of my computer science degree, this project involved building a C program to structure complex data (dynamic arrays and 2D matrices) and implement advanced algorithms.",
    "Logique Algorithmique & Langage C":
        "Algorithms & the C programming language",
    "Développement complet du jeu en C, garantissant une gestion rigoureuse de la mémoire et des structures de données. Maîtrise des matrices 2D avec une indexation précise des coordonnées (lignes/colonnes) pour optimiser l'allocation et le rendu du plateau de jeu.":
        "The game was built entirely in C, with careful memory and data-structure management. 2D matrices use precise row and column indexing to optimise memory allocation and render the game board.",
    "Intelligence Artificielle & Modes de Jeu":
        "Artificial intelligence & game modes",
    "Conception de bots dotés de différents niveaux de difficulté, intégrant des structures de mémoire pour simuler un comportement stratégique. Implémentation de mécaniques de jeu avancées telles que des permutations de jokers et des modes de triche dynamiques.":
        "Bots with different difficulty levels use memory structures to simulate strategic behaviour. Advanced game mechanics include joker swaps and dynamic cheat modes.",
    "Architecture & Modélisation": "Architecture & modelling",
    "Avant l'écriture du code, structuration rigoureuse de l'architecture logicielle et modélisation des flux de données. Ce travail de conception en amont a permis d'assurer la modularité du code et la fluidité des interactions entre les différentes composantes du programme.":
        "Before coding began, the software architecture was carefully structured and data flows were modelled. This upfront design kept the code modular and ensured smooth interactions between the program's components.",
    "Tableau de bord de suivi et de visualisation de la consommation de nicotine":
        "Nicotine consumption tracking and visualisation dashboard",
    "Voir le Repository GitHub": "View GitHub repository",
    "Ce projet personnel est né de la volonté d'approfondir ma maîtrise du framework Vue.js à travers le développement d'une application complète et concrète.":
        "This personal project grew from a desire to deepen my knowledge of Vue.js by building a complete, practical application.",
    "L'outil permet aux utilisateurs de saisir quotidiennement leurs données de consommation afin d'en assurer un suivi précis. Grâce à un système de statistiques détaillées et d'analyse des tendances, l'application accompagne activement les utilisateurs dans leur démarche de réduction du vapotage ou de la consommation de tabac.":
        "The tool lets users enter their daily consumption data and track it accurately. Detailed statistics and trend analysis support users as they work to reduce or quit vaping or smoking.",
    "Utilisation du système de réactivité de Vue.js (comme v-model pour les nombreuses zones de saisie) pour lier instantanément les saisies de l'utilisateur aux variables d'état du composant, offrant une interface extrêmement fluide.":
        "Vue.js reactivity, including v-model for the many input fields, instantly links user input to component state for a highly responsive interface.",
    "API PHP personnalisée": "Custom PHP API",
    "Afin de structurer et d'alimenter l'interface utilisateur en temps réel, j'ai conçu et développé une API PHP personnalisée. Cette architecture back-end gère l'ensemble des points de terminaison (endpoints) nécessaires au traitement des saisies quotidiennes et au calcul des statistiques de consommation. Ce développement m'a permis de mettre en place un pont performant et sécurisé entre le front-end sous Vue.js et la base de données.":
        "To structure and update the user interface in real time, I designed and built a custom PHP API. This backend handles all the endpoints needed to process daily entries and calculate consumption statistics, providing an efficient and secure link between the Vue.js frontend and the database.",
    "Perspectives d'évolution": "Future developments",
    "La prochaine étape consiste à migrer le back-end PHP vers Java avec Quarkus, afin de bénéficier d'une architecture moderne, performante et optimisée pour le développement d'API REST. Cette évolution permettra également de renforcer la structuration du code, la sécurité des endpoints et la gestion des données, tout en préparant l'application à de nouvelles fonctionnalités comme les objectifs personnalisés, les notifications et le partage des progrès.":
        "The next step is to migrate the PHP backend to Java with Quarkus, to benefit from a modern, high-performance architecture optimised for REST API development. This evolution will also improve code structure, endpoint security and data management while preparing the application for new features such as personalised goals, notifications and progress sharing.",
    "Projet académique - 2025": "Academic project - 2025",
    "Trello avec Angular / PHP": "Trello with Angular / PHP",
    "Création d'une application de type Trello avec Angular et PHP":
        "A Trello-style application built with Angular and PHP",
    "Français (langue maternelle)": "French (native)",
    "Langues": "Languages",
    "Message envoyé avec succès !": "Message sent successfully!",
    "Oops! Un problème est survenu.": "Oops! Something went wrong.",
    "Erreur réseau. Vérifiez votre connexion.": "Network error. Check your connection.",
    "Changer de thème": "Change theme",
    "Changer de langue": "Change language",
    "Création d'un jeu Memoryx dans le cadre de ma formation":
        "A Memoryx game created as part of my studies",
    "Outil numérique interactif pour le suivi personnalisé des habitudes de consommation.":
        "An interactive digital tool for tracking personal consumption habits.",
    "L'utilisateur peut saisir le nom de n'importe quelle ville ou village dans le monde. L'application interroge alors instantanément une API météorologique externe pour récupérer les données actuelles (température, conditions, humidité) et met à jour l'interface dynamiquement sans aucun rechargement de page.":
        "Users can enter any city or village worldwide. The application queries an external weather API for current data and updates the interface instantly without reloading the page.",
    "C'est un projet très complet qui m'a poussé à sortir de ma zone de confort. J'ai dû gérer toute la chaîne de transmission de l'information : de la conception du schéma électrique à la programmation du microcontrôleur, jusqu'à l'écriture du script chargé de faire le pont avec le système d'exploitation de mon PC.":
        "This complete project pushed me outside my comfort zone. I managed the full data chain, from the circuit design and microcontroller to the script connecting the device with my computer's operating system.",
    "Avant de manipuler les composants physiques, j'ai modélisé et testé les schémas électroniques sur Tinkercad. Cette étape m'a permis de valider les branchements (broches analogiques pour les potentiomètres, résistances de tirage pour les boutons) et de sécuriser le montage final.":
        "Before working with physical components, I modelled and tested the circuits in Tinkercad. This validated the wiring and secured the final build.",
    "La plus grande difficulté (et le meilleur apprentissage) de ce projet a été le diagnostic des erreurs. Contrairement au développement web classique, un bug pouvait aussi bien provenir d'une erreur de logique dans le code C++ ou Python, que d'un faux contact dans le câblage ou d'un composant défectueux.":
        "The biggest challenge and best lesson was diagnosing errors. A bug could come from C++ or Python logic, a loose connection or a faulty component.",
    "Ce projet ayant été pensé comme un exercice purement Front-End, la clé d'API est actuellement appelée côté client. J'ai conscience que pour une mise en production réelle, la bonne pratique exigerait la création d'un micro-backend (Node.js ou PHP) afin de stocker cette clé de manière sécurisée dans un fichier .env et de masquer les requêtes au navigateur.":
        "As a front-end exercise, the API key is currently called from the client. In production, a Node.js or PHP backend should store it securely in an .env file and hide requests from the browser.",
    "Développement de l'interface entièrement en HTML, CSS et TypeScript sans framework. Ce parti pris technique permet une maîtrise totale de la manipulation du DOM et garantit un code robuste et maintenable grâce au typage fort.":
        "The interface was built entirely with HTML, CSS and TypeScript without a framework. This gives full control over the DOM while strict typing keeps the code robust and maintainable.",
    "Conception du back-end avec une base de données relationnelle SQL pour gérer l'état des salles et les créneaux. La communication avec le client s'effectue via une API métier développée sur-mesure en PHP.":
        "The backend uses a relational SQL database to manage rooms and time slots. The client communicates through a custom PHP business API.",
    "Avant d'écrire la moindre ligne de code, l'architecture visuelle et le parcours utilisateur ont été pensés, schématisés et prototypés sur Whimsical pour garantir une interface ergonomique et un développement fluide.":
        "Before writing code, the visual architecture and user journey were designed and prototyped in Whimsical to ensure an ergonomic interface and smooth development.",
    Projets: "Projects",
    Profil: "Profile",
    Compétences: "Skills",
    "Hey there! I'm -": "Hey there! I'm -",
    "Étudiant en 2e année BUT Informatique.":
        "Second-year computer science student.",
    "Passionné par le développement d'applications, de l'interface jusqu'à la base de données.":
        "Passionate about building applications, from the interface to the database.",
    "Mes projets": "My projects",
    "Mon CV": "My resume",
    "Projet académique - 2026": "Academic project - 2026",
    "Projet personnel - 2026": "Personal project - 2026",
    "Front-end : HTML / CSS / TS": "Front-end: HTML / CSS / TS",
    "Back-end : SQL / PhP": "Back-end: SQL / PHP",
    "Fonctionnement : C++ / Python": "Implementation: C++ / Python",
    "Maquettage : Tinkercad": "Prototyping: Tinkercad",
    Formation: "Education",
    "BUT Informatique - IUT de Metz": "Computer Science degree - IUT de Metz",
    "Grand Est, France": "Grand Est, France",
    Environnement: "Environment",
    "Linux Fedora - VSCode": "Linux Fedora - VS Code",
    Statut: "Status",
    "En recherche de stage": "Looking for an internship",
    "HTML / CSS": "HTML / CSS",
    "JavaScript / TypeScript": "JavaScript / TypeScript",
    "Projets académiques en équipe": "Academic team projects",
    Organisation: "Organisation",
    "Analyse statistique": "Statistical analysis",
    "Tests fonctionnels": "Functional testing",
    "Tests unitaires": "Unit testing",
    "Responsive design": "Responsive design",
    "Accessibilité web": "Web accessibility",
    "Travail en équipe": "Teamwork",
    "Python notions": "Python basics",
    "Vous@exemple.fr": "you@example.com",
    "vous@exemple.fr": "you@example.com",
    "Front-end": "Front-end",
    "Outil de gestion de salle": "Room management tool",
    "Créer un logiciel web pour gérer des salles de cours":
        "A web application for managing classrooms.",
    "API Météo": "Weather API",
    "Application interrogeant une API externe pour afficher les prévisions météorologiques en temps réel avec une interface dynamique.":
        "An application consuming an external API to display live weather forecasts through a dynamic interface.",
    "Table de son Arduino": "Arduino sound mixer",
    "Création d'un dispositif permettant d'interagir avec le mélangeur de volume Windows depuis un périphérique":
        "A device for controlling the Windows volume mixer from a physical peripheral.",
    "Voir les détails →": "View details →",
    "Mon Profil": "About me",
    "Étudiant en 2e année de BUT Informatique à l'IUT de Metz. Parcours Réalisation d'applications : conception, développement et validation. J'aime créer des applications avec une logique claire et une interface soignée.":
        "Second-year computer science student at IUT de Metz, specialising in application development. I enjoy creating applications with clear logic and a polished interface.",
    "Compétences Techniques": "Technical skills",
    "Profil Junior Fiable": "Reliable junior profile",
    "Tout ce qui figure ici est pratiqué en cours ou en projet, au niveau réel d'un étudiant de BUT.":
        "Everything listed here is practised in class or through projects, at the level of a real undergraduate student.",
    "Développement Web": "Web development",
    "Interfaces et intégration": "Interfaces and integration",
    Données: "Data",
    "Modéliser et requêter": "Modelling and querying",
    Langages: "Languages",
    "Bases solides": "Solid foundations",
    Outils: "Tools",
    "Environnement de travail": "Working environment",
    Méthodes: "Methods",
    "Travailler proprement": "Working with care",
    "Me Contacter": "Get in touch",
    "Une question, un projet ou une opportunité de stage ? N'hésitez pas à m'envoyer un message.":
        "Have a question, a project or an internship opportunity? Feel free to send me a message.",
    Localisation: "Location",
    Nom: "Name",
    "Votre nom": "Your name",
    Message: "Message",
    "Bonjour Victor...": "Hello Victor...",
    "Envoyer le message": "Send message",
    "← Retour au portfolio": "← Back to portfolio",
    "Table de Mixage Arduino": "Arduino Sound Mixer",
    "Projet personnel de conception matérielle et logicielle":
        "Personal hardware and software design project",
    "Application Météo Vue.js": "Vue.js Weather Application",
    "Projet personnel de consommation d'API en temps réel":
        "Personal project consuming a live API",
    "Gestion de Salle": "Room Management",
    "Application interactive développée en HTML et TypeScript":
        "Interactive application built with HTML and TypeScript",
    "Le Contexte": "The context",
    "Détails Techniques & Fonctionnalités": "Technical details & features",
    "Fonctionnalités & Défis Techniques": "Features & technical challenges",
    "Capture d'écran de l'interface météo":
        "Screenshot of the weather interface",
    "Capture d'écran de l'interface": "Screenshot of the interface",
    "Photo du montage Arduino / Capture du code":
        "Photo of the Arduino build / code screenshot",
    "Prototypage & Électronique (Tinkercad)":
        "Prototyping & electronics (Tinkercad)",
    Programmation: "Programming",
    "Débogage Matériel vs Logiciel": "Hardware vs software debugging",
    "Réactivité avec Vue.js": "Reactivity with Vue.js",
    "Consommation d'API REST": "REST API consumption",
    "Architecture & Sécurité (Axes d'amélioration)":
        "Architecture & security (improvement areas)",
    "Front-end Vanilla & Typage Strict": "Vanilla front-end & strict typing",
    "API REST PHP & Base SQL": "PHP REST API & SQL database",
    "Maquettage & UI/UX (Whimsical)": "Wireframing & UI/UX (Whimsical)",
    "Réalisé dans le cadre de ma formation en BUT Informatique, ce projet avait pour objectif la conception d'un système complet de gestion et de réservation de salles.":
        "Built as part of my computer science degree, this project focused on designing a complete room management and booking system.",
    "Ce projet personnel est né d'une volonté d'approfondir mes compétences sur le framework Vue.js et d'explorer la gestion de données asynchrones.":
        "This personal project was created to deepen my Vue.js skills and explore asynchronous data management.",
    "Ce projet personnel est né de la volonté de lier le monde physique au monde numérique en construisant mon propre périphérique de contrôle. L'objectif était de créer une véritable table de mixage matérielle pour gérer les flux audio de mon ordinateur, en utilisant des composants électroniques comme des potentiomètres et des boutons.":
        "This personal project connects the physical and digital worlds through a custom control device. The goal was to build a hardware mixer for managing computer audio streams with potentiometers and buttons.",
    "Le firmware a été développé en C++ avec VS Code et PlatformIO. Un script Python lit ensuite les données envoyées par la carte via USB et les traduit en commandes, notamment pour régler le volume global ou par application.":
        "The firmware was developed in C++ with VS Code and PlatformIO. A Python script reads the USB data sent by the board and translates it into commands for global or per-application volume control.",
    "Utilisation du système de réactivité de Vue.js (comme v-model pour la barre de recherche) pour lier instantanément les saisies de l'utilisateur aux variables d'état du composant, offrant une interface extrêmement fluide.":
        "Vue.js reactivity, including v-model for the search bar, links user input to component state for a fluid interface.",
    "Gestion des requêtes HTTP asynchrones via fetch vers une API externe. Traitement des réponses au format JSON, gestion des promesses et interception des erreurs (par exemple, si la ville saisie n'existe pas).":
        "Asynchronous HTTP requests use fetch to query an external API, process JSON responses, handle promises and catch errors such as an unknown city.",
};

const sourceContent = new WeakMap();
const translatableElements = document.querySelectorAll(
    "h1, h2, h3, p, a, label, button, input, textarea, span, code, .projet-date, .card-header p, .competences-subtitle, .contact-subtitle, [data-i18n]",
);

translatableElements.forEach((element) => {
    const text =
        element.dataset.i18n ||
        (element.matches("input, textarea")
            ? element.getAttribute("placeholder")
            : element.textContent.trim().replace(/\s+/g, " "));
    sourceContent.set(element, { html: element.innerHTML, text });
});

function translatePage(language) {
    document.documentElement.lang = language;
    const logo = document.querySelector(".logo img");
    if (logo) {
        logo.alt = language === "en" ? "Victor Lelong logo" : "Logo Victor Lelong";
    }
    translatableElements.forEach((element) => {
        const source = sourceContent.get(element);
        if (!source) return;
        if (element.matches("input, textarea")) {
            if (language === "en" && translations[source.text])
                element.placeholder = translations[source.text];
            if (language === "fr") element.placeholder = source.text;
            return;
        }
        if (language === "en" && translations[source.text])
            element.textContent = translations[source.text];
        if (language === "fr" && !element.querySelector("[data-i18n]")) {
            element.innerHTML = source.html;
        }
    });
    localStorage.setItem("portfolio-language", language);
    const button = document.querySelector("[data-language-toggle]");
    if (button) {
        button.textContent = language === "fr" ? "EN" : "FR";
        button.setAttribute(
            "aria-label",
            language === "en" ? "Change language" : "Changer de langue",
        );
    }
    const themeButton = document.querySelector("[data-theme-toggle]");
    if (themeButton) {
        themeButton.setAttribute(
            "aria-label",
            language === "en" ? "Change theme" : "Changer de thème",
        );
    }
}

function addControls() {
    const controls = document.createElement("div");
    controls.className = "site-controls";
    controls.innerHTML =
        '<button type="button" class="control-button" data-theme-toggle aria-label="Changer de thème">☼</button><button type="button" class="control-button language-button" data-language-toggle aria-label="Changer de langue">EN</button>';
    document.body.append(controls);
    controls
        .querySelector("[data-theme-toggle]")
        .addEventListener("click", () => {
            const light = document.body.classList.toggle("light-theme");
            localStorage.setItem("portfolio-theme", light ? "light" : "dark");
        });
    controls
        .querySelector("[data-language-toggle]")
        .addEventListener("click", () => {
            translatePage(document.documentElement.lang === "fr" ? "en" : "fr");
        });
}

function initRevealAnimations() {
    const elements = document.querySelectorAll(".element-cache");
    elements.forEach((element, index) =>
        element.style.setProperty(
            "--reveal-delay",
            `${Math.min(index * 25, 220)}ms`,
        ),
    );
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                entry.target.classList.toggle(
                    "est-visible",
                    entry.isIntersecting,
                );
            });
        },
        { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
}

if (localStorage.getItem("portfolio-theme") === "light")
    document.body.classList.add("light-theme");
addControls();
translatePage(localStorage.getItem("portfolio-language") || "fr");
initRevealAnimations();

const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        const data = new FormData(event.target);

        try {
            const response = await fetch(event.target.action, {
                method: "POST",
                body: data,
                headers: { Accept: "application/json" },
            });

            if (response.ok) {
                alert(
                    document.documentElement.lang === "en"
                        ? translations["Message envoyé avec succès !"]
                        : "Message envoyé avec succès !",
                );
                form.reset();
            } else {
                alert(
                    document.documentElement.lang === "en"
                        ? translations["Oops! Un problème est survenu."]
                        : "Oops! Un problème est survenu.",
                );
            }
        } catch (error) {
            alert(
                document.documentElement.lang === "en"
                    ? translations["Erreur réseau. Vérifiez votre connexion."]
                    : "Erreur réseau. Vérifiez votre connexion.",
            );
            console.log(error);
        }
    });
}
