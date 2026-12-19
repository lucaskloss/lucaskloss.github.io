// Import the rendercv function and all the refactored components
#import "@preview/rendercv:0.3.0": *

// Apply the rendercv template with custom configuration
#show: rendercv.with(
  name: "Lucas DE ALMEIDA KLOSS",
  title: "Lucas DE ALMEIDA KLOSS - CV",
  footer: context { [#emph[Lucas DE ALMEIDA KLOSS -- #str(here().page())\/#str(counter(page).final().first())]] },
  top-note: [ #emph[Last updated in Dec 2026] ],
  locale-catalog-language: "en",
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
  [#connection-with-icon("location-dot")[Geneva, Switzerland]],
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


== Education

#regular-entry(
  [ ],
  [ ],
  main-column-second-row: [
    #v(2.5pt)
    #grid(
      columns: (1fr, auto),
      column-gutter: 8pt,
      align: (left, right),
      [#strong[MSc in Applied Physics — Computational Physics & Machine Learning]

        EPFL],
      [#strong[2024 – 2026]

        Lausanne, Switzerland],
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
      [#strong[BSc in Physics]

        University of Geneva],
      [#strong[2020 – 2024]

        Geneva, Switzerland],
    )
  ],
)

== Experience

#regular-entry(
  [
    #strong[Master’s Thesis — Numerical Simulation & Machine Learning]

    EPFL

    - Built a Python framework to study heat capacities of metal–organic frameworks using molecular dynamics simulations in LAMMPS.

    - Used pretrained Point Edge Transformer potentials combining graph neural networks and local attention to predict energies and forces.

    - Used sparse automatic differentiation to approximate Hessians and calculated vibrational frequencies and harmonic heat capacities from the eigenvalues of the mass-weighted matrices.

    - Contributed to open-source scientific software, particularly Metatensor’s C++ integration layer.

  ],
  [
    #strong[July 2026 – Nov 2026]

    Lausanne, Switzerland

  ],
)

#regular-entry(
  [
    #strong[Software Engineering Intern — Research & Development]

    Bühler AG

    - Built a digital twin of industrial equipment in Python, integrating numerical models with real-time sensor and actuator data to simulate machine behavior.

    - Designed modular simulation components and multithreaded data processing pipelines to meet real-time requirements.

    - Built monitoring and visualization tools to analyze simulation behavior and operational data. Collaborated with the engineering team using Git, automated testing, and CI\/CD.

  ],
  [
    #strong[Jan 2026 – June 2026]

    Lausanne, Switzerland

  ],
)

== Skills

#strong[Programming:] Python, C\/C++, SQL, Bash, JavaScript; React, PyTorch, pandas, OpenCV, Metatensor; Git, Docker, Linux

#strong[Computer Science:] Networking, operating systems, databases, full-stack web development, data structures and algorithms, modular design, concurrency, parallel computing, automated testing, CI\/CD

#strong[Machine Learning:] Natural language processing (NLP), computer vision (CV), data science, deep learning, regression, classification, clustering, feature engineering

== Languages

#strong[French, Portuguese:] Native

#strong[English:] C1

#strong[German:] B2–C1

#strong[Japanese:] B1–B2

== Additional Information

#strong[Residence Status:] Swiss permanent residence permit (Permit C)
