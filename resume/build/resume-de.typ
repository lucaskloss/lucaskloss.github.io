// Import the rendercv function and all the refactored components
#import "@preview/rendercv:0.3.0": *

// Apply the rendercv template with custom configuration
#show: rendercv.with(
  name: "Lucas DE ALMEIDA KLOSS",
  title: "Lucas DE ALMEIDA KLOSS - CV",
  footer: context { [#emph[Lucas DE ALMEIDA KLOSS -- #str(here().page())\/#str(counter(page).final().first())]] },
  top-note: [ #emph[Zuletzt aktualisiert Dez 2026] ],
  locale-catalog-language: "de",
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
  [#connection-with-icon("location-dot")[Genf, Schweiz]],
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


== Ausbildung

#regular-entry(
  [ ],
  [ ],
  main-column-second-row: [
    #v(2.5pt)
    #grid(
      columns: (1fr, auto),
      column-gutter: 8pt,
      align: (left, right),
      [#strong[Master of Science in Angewandter Physik – Computational Physics & Machine Learning]

        EPFL],
      [#strong[2024 – 2026]

        Lausanne, Schweiz],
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
      [#strong[Bachelor of Science in Physik]

        Universität Genf],
      [#strong[2020 – 2024]

        Genf, Schweiz],
    )
  ],
)

== Berufserfahrung

#regular-entry(
  [
    #strong[Masterarbeit – Numerische Simulation & Machine Learning]

    EPFL

    - Entwicklung eines Python-Frameworks zur Untersuchung der Wärmekapazität metallorganischer Gerüstverbindungen mittels Molekulardynamiksimulationen in LAMMPS.

    - Vorhersage von Energien und Kräften mit vortrainierten Point-Edge-Transformer-Potenzialen, die Graphennetzwerke mit lokaler Aufmerksamkeit kombinieren.

    - Näherungsweise Berechnung der Hesse-Matrizen durch dünnbesetzte automatische Differenzierung und Bestimmung von Schwingungsfrequenzen und harmonischen Wärmekapazitäten aus den Eigenwerten der massengewichteten Matrizen.

    - Mitarbeit an wissenschaftlicher Open-Source-Software, insbesondere an der C++-Integrationsschicht von Metatensor.

  ],
  [
    #strong[Jul 2026 – Nov 2026]

    Lausanne, Schweiz

  ],
)

#regular-entry(
  [
    #strong[Praktikant Softwareentwicklung – Forschung & Entwicklung]

    Bühler AG

    - Entwicklung eines digitalen Zwillings industrieller Anlagen in Python zur Simulation des Maschinenverhaltens durch Integration numerischer Modelle und Echtzeitdaten von Sensoren und Aktoren.

    - Konzeption modularer Simulationskomponenten und multithreadfähiger Datenverarbeitungspipelines zur Einhaltung von Echtzeitanforderungen.

    - Entwicklung von Monitoring- und Visualisierungstools zur Analyse des Simulationsverhaltens und der Betriebsdaten. Zusammenarbeit im Entwicklungsteam mit Git, automatisierten Tests und CI\/CD.

  ],
  [
    #strong[Jan 2026 – Jun 2026]

    Lausanne, Schweiz

  ],
)

== Kompetenzen

#strong[Programmierung:] Python, C\/C++, SQL, Bash, JavaScript; React, PyTorch, pandas, OpenCV, Metatensor; Git, Docker, Linux

#strong[Informatik:] Rechnernetze, Betriebssysteme, Datenbanken, Full-Stack-Webentwicklung, Datenstrukturen und Algorithmen, modularer Entwurf, Nebenläufigkeit, paralleles Rechnen, automatisierte Tests, CI\/CD

#strong[Machine Learning:] Natural Language Processing (NLP), Computer Vision (CV), Data Science, Deep Learning, Regression, Klassifikation, Clustering, Feature Engineering

== Sprachkenntnisse

#strong[Französisch, Portugiesisch:] Muttersprache

#strong[Englisch:] C1

#strong[Deutsch:] B2–C1

#strong[Japanisch:] B1–B2

== Weitere Angaben

#strong[Aufenthaltsstatus:] Niederlassungsbewilligung C
