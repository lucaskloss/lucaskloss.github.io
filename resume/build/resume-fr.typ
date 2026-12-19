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
  typography-line-spacing: 0.6em,
  typography-alignment: "justified",
  typography-date-and-location-column-alignment: right,
  typography-font-family-body: "EB Garamond",
  typography-font-family-name: "EB Garamond",
  typography-font-family-headline: "EB Garamond",
  typography-font-family-connections: "EB Garamond",
  typography-font-family-section-titles: "EB Garamond",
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
  section-titles-space-above: 0.30cm,
  section-titles-space-below: 0.20cm,
  sections-allow-page-break: true,
  sections-space-between-text-based-entries: 0.3em,
  sections-space-between-regular-entries: 1em,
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
    day: 19,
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
  [#link("https://lucaskloss.github.io/", icon: false, if-underline: false, if-color: false)[#connection-with-icon("link")[lucaskloss.github.io]]],
)

  ],
  [#pad(left: 0.4cm, right: 0.4cm, image("Lucas_De_Almeida_Kloss.jpeg", width: 3.2cm))
],
)


== Formation

#regular-entry(
  [ ],
  [ ],
  main-column-second-row: [
    #v(2.5pt)
    #grid(
      columns: (1fr, auto),
      column-gutter: 8pt,
      align: (left, right),
      [#strong[Master en physique appliquée — physique numérique et apprentissage automatique]

        EPFL],
      [#strong[2024 – 2026]

        Lausanne, Suisse],
    )
  ],
)

#regular-entry(
  [ ],
  [ ],
  main-column-second-row: [
    #v(2.5pt)
    #grid(
      columns: (1fr, auto),
      column-gutter: 8pt,
      align: (left, right),
      [#strong[Bachelor en physique]

        Université de Genève],
      [#strong[2020 – 2024]

        Genève, Suisse],
    )
  ],
)

== Expérience professionnelle

#regular-entry(
  [
    #strong[Travail de master — simulation numérique et apprentissage automatique]

    EPFL

    - Développement d’un framework Python pour étudier la capacité thermique de réseaux métallo-organiques par simulation de dynamique moléculaire dans LAMMPS.

    - Prédiction des énergies et des forces à l’aide de potentiels Point Edge Transformer préentraînés combinant réseaux de neurones sur graphes et mécanismes d’attention locale.

    - Calcul approché des matrices hessiennes par différentiation automatique creuse et détermination des fréquences de vibration et des capacités thermiques harmoniques à partir des valeurs propres des hessiennes pondérées par les masses.

    - Contribution à des logiciels scientifiques libres, notamment à la couche d’intégration C++ de Metatensor.

  ],
  [
    #strong[Juil 2026 – Nov 2026]

    Lausanne, Suisse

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
    #strong[Jan 2026 – Juin 2026]

    Lausanne, Suisse

  ],
)

== Compétences

#strong[Programmation:] Python, C\/C++, SQL, Bash, JavaScript ; React, PyTorch, pandas, OpenCV, Metatensor ; Git, Docker, Linux

#strong[Informatique:] Réseaux informatiques, systèmes d’exploitation, bases de données, développement web full stack, structures de données et algorithmes, conception modulaire, programmation concurrente, calcul parallèle, tests automatisés, CI\/CD

#strong[Apprentissage automatique:] Traitement automatique du langage naturel (TALN), vision par ordinateur, science des données, apprentissage profond, régression, classification, clustering, ingénierie des variables

== Langues

#strong[Français, portugais:] Langues maternelles

#strong[Anglais:] C1

#strong[Allemand:] B2–C1

#strong[Japonais:] B1–B2

== Informations complémentaires

#strong[Statut de séjour:] Permis d’établissement suisse (permis C)
