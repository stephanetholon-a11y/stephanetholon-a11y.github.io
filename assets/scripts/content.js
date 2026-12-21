/*
 * CONTENU DU SITE
 *
 * Modifier ce fichier suffit pour mettre à jour les textes,
 * le CV et la liste des documents.
 */
window.SITE_CONTENT = {
  profile: {
    name: "Stéphane Tholon",
    email: "stephane.tholon@gmail.com",
    github: "https://github.com/stephanetholon-a11y",
    cvFile: "assets/documents/cv-stephane-tholon.pdf"
  },

  navigation: [
    { page: "home", href: "index.html", label: "Accueil" },
    { page: "research", href: "recherche.html", label: "Recherche" },
    { page: "teaching", href: "enseignement.html", label: "Enseignement" },
    { page: "cv", href: "cv.html", label: "CV" },
    { page: "contact", href: "contact.html", label: "Contact" }
  ],

  pages: {
    home: {
      metaTitle: "Stéphane Tholon — Mathématiques",
      metaDescription: "Stéphane Tholon, étudiant en master de mathématiques à Sorbonne Université. Travaux de recherche, notes de cours, exercices et CV.",
      discipline: "Mathématiques",
      affiliation: "Sorbonne Université",
      introduction: "Analyse fonctionnelle, théorie spectrale et équations aux dérivées partielles.",
      cvAction: "Consulter le CV",
      contactAction: "Prendre contact",
      heat: {
        title: "Équation de la chaleur",
        readingTitle: "Comment lire la surface ?",
        reading: "Imaginez une plaque plane qui s’étend à l’infini. La hauteur de la surface indique la température en chaque point de la plaque. Au départ, deux pics marquent les zones chaudes et deux creux les zones froides.",
        slice: "La courbe rouge suit la température le long d’une même droite sur la plaque. Avancez le curseur jusqu’à <i>t</i> = 0,10. Au milieu de cette courbe, la température augmente légèrement alors que les deux pics s’abaissent.",
        diffusionTitle: "Pourquoi les pics s’aplatissent-ils ?",
        diffusion: "La chaleur se diffuse des régions chaudes vers les régions froides. Les pics s’élargissent, les creux se comblent et les écarts de température diminuent.",
        model: "L’équation <i>∂<sub>t </sub>u</i> = <i>Δu</i> décrit cette diffusion. Le terme <i>∂<sub>t </sub>u</i> indique à quelle vitesse la température varie en un point. Le laplacien <i>Δu</i> mesure la façon dont le profil se courbe autour de ce point."
      }
    },

    research: {
      metaTitle: "Recherche — Stéphane Tholon",
      metaDescription: "Domaines d’intérêt en analyse et rapports de stage en théorie du contrôle et en probabilités.",
      title: "Recherche",
      interestsTitle: "Domaines d’intérêt",
      interestsText: [
        "Mes principaux domaines d’intérêt sont l’analyse fonctionnelle, la théorie spectrale et la théorie des distributions, ainsi que leurs applications à l’étude des phénomènes de diffusion et de transport. Ces phénomènes interviennent, par exemple, dans la propagation de la chaleur au sein d’un matériau ou dans la dispersion d’un polluant dans l’atmosphère. Comment évoluent-ils au cours du temps ? Sous quelles conditions tendent-ils vers un état d’équilibre, et à quelle vitesse ? Ces questions conduisent notamment à étudier la régularité des solutions et leur comportement en temps long, à l’aide de la théorie des semi-groupes et de l’analyse spectrale."
      ],
      documentsTitle: "Travaux de recherche"
    },

    teaching: {
      metaTitle: "Enseignement — Stéphane Tholon",
      metaDescription: "Cours de mathématiques pour le lycée, leçon sur les hyperplans et exercices de colle pour le supérieur.",
      title: "Enseignement",
      introduction: "Notes de cours pour le lycée, leçons et exercices de colle pour l’enseignement supérieur.",
      preBacTitle: "Enseignement secondaire",
      postBacTitle: "Enseignement supérieur"
    },

    cv: {
      metaTitle: "Curriculum vitæ — Stéphane Tholon",
      metaDescription: "Curriculum vitæ académique de Stéphane Tholon.",
      title: "Curriculum vitæ",
      preview: "Ouvrir le PDF",
      download: "Télécharger le CV",
      file: "assets/documents/cv-stephane-tholon.pdf"
    },

    contact: {
      metaTitle: "Contact — Stéphane Tholon",
      metaDescription: "Écrire à Stéphane Tholon au sujet d’un rapport, d’un cours ou d’un exercice de mathématiques.",
      title: "Contact",
      emailLabel: "Adresse électronique",
      githubLabel: "Profil GitHub",
      formName: "Nom",
      formEmail: "Adresse électronique",
      formSubject: "Objet",
      formMessage: "Message",
      formAction: "Ouvrir la messagerie",
      required: "Ce champ est requis.",
      invalidEmail: "Saisissez une adresse électronique valide.",
      mailReady: "Confirmez l’envoi dans la messagerie. Si elle ne s’ouvre pas, copiez le message et l’adresse."
    },

    notFound: {
      metaTitle: "Page introuvable — Stéphane Tholon",
      eyebrow: "Erreur 404",
      title: "Page introuvable",
      text: "Le document ou la page recherchée a peut-être été déplacé.",
      action: "Retour à l’accueil"
    }
  },

  cvEntries: [
    {
      period: "Été 2026",
      place: "Inria — équipe CAGE · Laboratoire Jacques-Louis Lions",
      title: "Stage de recherche en théorie du contrôle",
      text: "Systèmes linéaires en dimension finie, contrôlabilité, observabilité et critères algébriques."
    },
    {
      period: "2025–2027",
      place: "Sorbonne Université",
      title: "Master 1 Mathématiques et Applications",
      text: "Formation approfondie en analyse fonctionnelle, théorie des distributions, analyse convexe, analyse complexe, géométrie différentielle et équations aux dérivées partielles."
    },
    {
      period: "Été 2025",
      place: "Laboratoire de Probabilités, Statistique et Modélisation",
      title: "Stage de recherche en probabilités",
      text: "Mesures sur les espaces polonais, convergence en loi, espérance conditionnelle et intégrale de Riemann–Stieltjes."
    },
    {
      period: "2024–2025",
      place: "Sorbonne Université",
      title: "Licence 3 de mathématiques",
      text: "Formation généraliste en analyse, algèbre, topologie et probabilités. Mention bien."
    },
    {
      period: "2023–2024",
      place: "Mines Saint-Étienne",
      title: "Cycle ingénieur civil des mines",
      text: "Première année du cycle ingénieur avant une réorientation vers les mathématiques fondamentales."
    },
    {
      period: "2021–2023",
      place: "Lycées Lavoisier et Fénelon, Paris",
      title: "Classes préparatoires PCSI puis PC*",
      text: ""
    }
  ],

  documents: [
    {
      id: "controle-lineaire-dimension-finie",
      section: "research",
      year: "2026",
      kind: "Rapport de stage",
      shortTitle: "Théorie du contrôle",
      title: "Éléments de théorie du contrôle en dimension finie et infinie",
      summary: "Systèmes linéaires, contrôlabilité, observabilité et critères de Kalman et de Hautus. Système adjoint et obvervabilité. Équations différentielles abstraites et semi-groupes de contractions.",
      file: "assets/documents/Theorie-du-controle-en-dimension-finie-et-infinie.pdf"
    },
    {
      id: "probabilites-analyse-fonctionnelle",
      section: "research",
      year: "2025",
      kind: "Rapport de stage",
      shortTitle: "Probabilités et analyse fonctionnelle",
      title: "Autour de quelques résultats de probabilités et d’analyse fonctionnelle",
      summary: "Intégrale de Riemann–Stieltjes et applications aux probabilités. Approximation des queues de distributions. Mesures sur les espaces polonais, convergence faible et processus stochastiques continus.",
      file: "assets/documents/Autour-de-quelques-resultats-de-probabilites-et-d-analyse-fonctionnelle.pdf"
    },
    {
      id: "cours-seconde",
      section: "teaching",
      group: "prebac",
      year: "2026",
      kind: "Notes de cours",
      title: "Cours de mathématiques — Seconde générale (à venir)",
      file: null
    },
    {
      id: "cours-premiere",
      section: "teaching",
      group: "prebac",
      year: "2026",
      kind: "Notes de cours",
      title: "Cours de mathématiques — Première générale (à venir)",
      file: null
    },
    {
      id: "test-calcul",
      section: "teaching",
      group: "prebac",
      year: "2026",
      kind: "Auto-évaluation",
      title: "Test de calcul mental",
      file: "assets/documents/nombres-et-calculs.pdf"
    },
    {
      id: "maths-pcx",
      section: "teaching",
      group: "postbac",
      year: "2026",
      kind: "Notes de cours",
      shortTitle: "Cours de mathématiques PC*",
      title: "Cours de mathématiques pour l'année de PC*",
      summary: "Analyse, algèbre et probabilités pour les classes préparatoires scientifiques.",
      file: "assets/documents/maths-pcx.pdf"
    },
    {
      id: "lecon-hyperplans",
      section: "teaching",
      group: "postbac",
      year: "2026",
      kind: "Notes de cours",
      title: "Leçon sur les hyperplans",
      summary: "Définition et propriétés des hyperplans d'un espace vectoriel de dimension finie. Éléments d'algèbre linéaire en dimension infinie.",
      file: "assets/documents/lecon_hyperplans.pdf"
    },
    {
      id: "banque-exercices",
      section: "teaching",
      group: "postbac",
      year: "2026",
      kind: "Exercices",
      title: "Questions de cours et exercices de colle",
      summary: "Regroupement de questions de cours et d'exercices pour les classes préparatoires scientifiques. Corrigés disponibles pour certains exercices.",
      file: "assets/documents/Banque-d-exercices.pdf"
    }
  ]
};
