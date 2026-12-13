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
  [#connection-with-icon("location-dot")[Genf, Schweiz]],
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


== Ausbildung

#education-entry(
  [
    #strong[Master of Science in Angewandter Physik – Computational Physics & Machine Learning]

    EPFL

  ],
  [
    Lausanne, Schweiz

    2024 – 2026

  ],
  degree-column: [
    
  ],
)

#education-entry(
  [
    #strong[Bachelor of Science in Physik]

    Universität Genf

  ],
  [
    Genf, Schweiz

    2020 – 2024

  ],
  degree-column: [
    
  ],
)

== Berufserfahrung

#regular-entry(
  [
    #strong[Masterarbeit – Numerische Simulation & Machine Learning]

    EPFL

    - Entwicklung eines Python-Frameworks, das numerische Simulation und maschinelles Lernen kombiniert, um thermische Materialeigenschaften zu modellieren und zu berechnen.

    - Konzeption effizienter numerischer Algorithmen für umfangreiche wissenschaftliche Berechnungen mittels automatischer Differenzierung, Vektorisierung, JIT-Kompilierung und Parallelisierung.

    - Mitarbeit an wissenschaftlicher Open-Source-Software, insbesondere an der C++-Integrationsschicht von Metatensor.

  ],
  [
    Lausanne, Schweiz

    Jul 2026 – Nov 2026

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
    Lausanne, Schweiz

    Jan 2026 – Jun 2026

  ],
)

== Technische Kompetenzen

#strong[Programmierung & Tools:] Python, C\/C++, SQL, Bash, JavaScript, Git, Docker, Linux

#strong[Quantitative Methoden:] Statistische Analyse, dynamische Systeme, numerische Methoden, Zeitreihenanalyse, Datenanalyse

#strong[Machine Learning:] Deep Learning, Regression, Klassifikation, Clustering, Feature Engineering, automatische Differenzierung, Natural Language Processing (NLP), Computer Vision

#strong[Wissenschaftliches Rechnen:] Numerische Simulation, High-Performance Computing, paralleles Rechnen

== Sprachkenntnisse

#strong[Französisch, Portugiesisch:] Muttersprache

#strong[Englisch:] C1

#strong[Deutsch:] B2–C1

#strong[Japanisch:] B1–B2

== Weitere Angaben

#strong[Aufenthaltsstatus:] Niederlassungsbewilligung C
