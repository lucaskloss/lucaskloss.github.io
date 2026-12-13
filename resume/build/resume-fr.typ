// Import the rendercv function and all the refactored components
#import "@preview/rendercv:0.3.0": *

// Apply the rendercv template with custom configuration
#show: rendercv.with(
  name: "Lucas DE ALMEIDA KLOSS",
  title: "Lucas DE ALMEIDA KLOSS - CV",
  footer: context { [#emph[Lucas DE ALMEIDA KLOSS -- #str(here().page())\/#str(counter(page).final().first())]] },
  top-note: [ #emph[Dernière mise à jour Déc 2026] ],
  locale-catalog-language: "fr",
  text-direction: ltr,
  page-size: "a4",
  page-top-margin: 15mm,
  page-bottom-margin: 15mm,
  page-left-margin: 15mm,
  page-right-margin: 15mm,
  page-show-footer: false,
  page-show-top-note: false,
  colors-body: rgb(0, 0, 0),
  colors-name: rgb(128, 0, 32),
  colors-headline: rgb(0, 79, 144),
  colors-connections: rgb(128, 0, 32),
  colors-section-titles: rgb(128, 0, 32),
  colors-links: rgb(128, 0, 32),
  colors-footer: rgb(128, 128, 128),
  colors-top-note: rgb(128, 128, 128),
  typography-line-spacing: 0.75em,
  typography-alignment: "justified",
  typography-date-and-location-column-alignment: right,
  typography-font-family-body: "Source Sans 3",
  typography-font-family-name: "Source Sans 3",
  typography-font-family-headline: "Source Sans 3",
  typography-font-family-connections: "Source Sans 3",
  typography-font-family-section-titles: "Source Sans 3",
  typography-font-size-body: 10pt,
  typography-font-size-name: 30pt,
  typography-font-size-headline: 10pt,
  typography-font-size-connections: 10pt,
  typography-font-size-section-titles: 1.4em,
  typography-small-caps-name: false,
  typography-small-caps-headline: false,
  typography-small-caps-connections: false,
  typography-small-caps-section-titles: false,
  typography-bold-name: true,
  typography-bold-headline: false,
  typography-bold-connections: false,
  typography-bold-section-titles: true,
  links-underline: false,
  links-show-external-link-icon: false,
  header-alignment: left,
  header-photo-width: 3.2cm,
  header-space-below-name: 0.35cm,
  header-space-below-headline: 0.7cm,
  header-space-below-connections: 0.35cm,
  header-connections-hyperlink: true,
  header-connections-show-icons: true,
  header-connections-display-urls-instead-of-usernames: false,
  header-connections-separator: "",
  header-connections-space-between-connections: 0.5cm,
  section-titles-type: "with_partial_line",
  section-titles-line-thickness: 0.5pt,
  section-titles-space-above: 0.35cm,
  section-titles-space-below: 0.25cm,
  sections-allow-page-break: true,
  sections-space-between-text-based-entries: 0.3em,
  sections-space-between-regular-entries: 1.2em,
  entries-date-and-location-width: 3.8cm,
  entries-side-space: 0.2cm,
  entries-space-between-columns: 0.1cm,
  entries-allow-page-break: false,
  entries-short-second-row: true,
  entries-degree-width: 1cm,
  entries-summary-space-left: 0cm,
  entries-summary-space-above: 0cm,
  entries-highlights-bullet:  "•" ,
  entries-highlights-nested-bullet:  "•" ,
  entries-highlights-space-left: 0.15cm,
  entries-highlights-space-above: 0cm,
  entries-highlights-space-between-items: 0cm,
  entries-highlights-space-between-bullet-and-text: 0.5em,
  date: datetime(
    year: 2026,
    month: 12,
    day: 13,
  ),
)



#grid(
  columns: (1fr, auto),
  column-gutter: 0cm,
  align: horizon + left,
  [
= Lucas DE ALMEIDA KLOSS


#connections(
  [#connection-with-icon("location-dot")[Genève, Suisse]],
  [#link("mailto:lucaskloss64@gmail.com", icon: false, if-underline: false, if-color: false)[#connection-with-icon("envelope")[lucaskloss64\@gmail.com]]],
  [#link("tel:+41-78-218-85-10", icon: false, if-underline: false, if-color: false)[#connection-with-icon("phone")[+41 78 218 85 10]]],
)

#v(0.5em)
#connections(
  [#link("https://github.com/lucaskloss", icon: false, if-underline: false, if-color: false)[#connection-with-icon("github")[lucaskloss]]],
  [#link("https://linkedin.com/in/lucaskloss", icon: false, if-underline: false, if-color: false)[#connection-with-icon("linkedin")[lucaskloss]]],
)

  ],
  [#pad(left: 0.4cm, right: 0.4cm, image("Lucas_De_Almeida_Kloss.jpeg", width: 3.2cm))
],
)


== Formation

#education-entry(
  [
    #strong[Master en physique appliquée — physique numérique et apprentissage automatique]

    EPFL

  ],
  [
    Lausanne, Suisse

    2024 – 2026

  ],
  degree-column: [
    
  ],
)

#education-entry(
  [
    #strong[Bachelor en physique]

    Université de Genève

  ],
  [
    Genève, Suisse

    2020 – 2024

  ],
  degree-column: [
    
  ],
)

== Expérience professionnelle

#regular-entry(
  [
    #strong[Travail de master — simulation numérique et apprentissage automatique]

    EPFL

    - Développement d’un framework Python combinant la simulation numérique et l’apprentissage automatique pour modéliser et calculer les propriétés thermiques des matériaux.

    - Conception d’algorithmes numériques efficaces pour le calcul scientifique à grande échelle, avec différentiation automatique, vectorisation, compilation à la volée (JIT) et parallélisation.

    - Contribution à des logiciels scientifiques libres, notamment à la couche d’intégration C++ de Metatensor.

  ],
  [
    Lausanne, Suisse

    Juil 2026 – Nov 2026

  ],
)

#regular-entry(
  [
    #strong[Stage en développement logiciel — recherche et développement]

    Bühler AG

    - Développement en Python d’un jumeau numérique d’équipements industriels, intégrant des modèles numériques et des données de capteurs et d’actionneurs en temps réel pour simuler le comportement des machines.

    - Conception de composants de simulation modulaires et de chaînes de traitement de données multithread pour répondre aux contraintes de temps réel.

    - Développement d’outils de suivi et de visualisation pour analyser le comportement de la simulation et les données d’exploitation. Collaboration avec l’équipe de développement avec Git, des tests automatisés et la CI\/CD.

  ],
  [
    Lausanne, Suisse

    Jan 2026 – Juin 2026

  ],
)

== Compétences techniques

#strong[Programmation et outils:] Python, C\/C++, SQL, Bash, JavaScript, Git, Docker, Linux

#strong[Méthodes quantitatives:] Analyse statistique, systèmes dynamiques, méthodes numériques, analyse de séries temporelles, analyse de données

#strong[Apprentissage automatique:] Apprentissage profond, régression, classification, clustering, ingénierie des variables, différentiation automatique, traitement automatique du langage naturel (TALN), vision par ordinateur

#strong[Calcul scientifique:] Simulation numérique, calcul haute performance, calcul parallèle

== Langues

#strong[Français, portugais:] Langues maternelles

#strong[Anglais:] C1

#strong[Allemand:] B2–C1

#strong[Japonais:] B1–B2

== Informations complémentaires

#strong[Statut de séjour:] Permis d’établissement suisse (permis C)
