# Portfolio - Victor Lelong

Portfolio personnel présentant mon parcours, mes compétences et une sélection de mes projets en développement informatique.

**Site en ligne :** [www.victorlng.dev](https://www.victorlng.dev/)

## Aperçu

Ce portfolio est une application web statique conçue pour présenter :

- mes projets personnels et académiques ;
- mon profil et mon parcours en BUT Informatique ;
- mes compétences techniques ;
- mon curriculum vitae ;
- mes coordonnées et mes réseaux professionnels ;
- un formulaire de prise de contact.

Le site propose également un thème clair/sombre, une traduction français/anglais et des animations d'apparition au défilement.

## Technologies

- HTML5
- CSS3
- JavaScript
- Formspree pour l'envoi du formulaire de contact
- Font Awesome pour les icônes
- Vercel pour le déploiement

## Fonctionnalités

- Navigation par sections
- Mode clair et mode sombre mémorisés dans le navigateur
- Sélecteur de langue français/anglais mémorisé dans le navigateur
- Présentation détaillée des projets
- Téléchargement du CV
- Liens vers GitHub, LinkedIn et l'adresse électronique
- Formulaire de contact
- Mise en page responsive
- Animations au défilement

## Projets présentés

### Memoryx

Jeu Memoryx développé en C dans le cadre d'un projet académique.

- Structures de données complexes
- Matrices 2D
- Intelligence artificielle et modes de jeu
- [Code source](https://github.com/Victorlng7/SAE-1.2)

### StopVaping

Application de suivi et de visualisation de la consommation de nicotine, développée avec Vue.js et une API PHP.

Une migration du back-end vers Java avec le framework Quarkus est prévue afin de proposer une architecture REST moderne, performante et plus structurée.

- [Code source](https://github.com/Victorlng7/StopVape)

### Table de mixage Arduino

Périphérique de contrôle matériel et logiciel reliant des composants électroniques à un ordinateur.

- C++
- Python
- Arduino
- PlatformIO
- [Code source](https://github.com/Victorlng7/TableDeSon)

### Projets supplémentaires

Le portfolio présente aussi Pong, BlockBreaker, une application météo et d'autres projets disponibles depuis la page d'accueil.

## Structure du projet

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
├── img/
├── fonts/
└── pages/
    ├── indexP1.html
    ├── indexP2.html
    └── indexP3.html
```

## Lancement en local

Le projet ne nécessite aucune installation de dépendances ni outil de build.

Depuis la racine du dépôt, lancez un serveur HTTP local :

```bash
python3 -m http.server 8000
```

Puis ouvrez [http://localhost:8000](http://localhost:8000).

## Déploiement

Le site est déployé avec **Vercel** depuis ce dépôt. Vercel sert directement les fichiers HTML, CSS et JavaScript statiques.

Pour déployer une nouvelle version :

1. Publiez les modifications sur la branche suivie par Vercel.
2. Vercel détectera automatiquement la modification.
3. La mise en production sera créée à partir de la configuration du projet.

Le domaine configuré est : [www.victorlng.dev](https://www.victorlng.dev/)

## Personnalisation

- Les textes français sont présents directement dans les fichiers HTML.
- Les traductions anglaises sont centralisées dans `script.js`.
- Les styles principaux sont définis dans `style.css`.
- Le comportement du thème, de la langue et des animations est géré dans `script.js`.
- Le formulaire utilise actuellement un endpoint Formspree situé dans `index.html`.

## Contact

- Email : [contact@victorlng.dev](mailto:contact@victorlng.dev)
- GitHub : [github.com/Victorlng7](https://github.com/Victorlng7)
- LinkedIn : [Victor Lelong](https://www.linkedin.com/in/victor-lelong-74b871405/)

## Licence

Aucune licence n'est actuellement définie pour ce dépôt.
