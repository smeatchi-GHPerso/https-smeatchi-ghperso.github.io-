/* ═══════════════════════════════════════════════════════════════════════════
   CONTENU DU SITE — c'est le SEUL fichier à modifier au quotidien.
   ───────────────────────────────────────────────────────────────────────────
   Règles simples :
   · Chaque texte s'écrit deux fois : { fr: "...", en: "..." }
   · Pour ajouter un document : déposez le fichier dans le dossier « fichiers/ »
     puis ajoutez un bloc dans la liste « ressources » ci-dessous.
   · N'oubliez jamais la virgule entre deux blocs { … }, ni les guillemets.
   · Une apostrophe dans un texte entre guillemets doubles ne pose pas de
     problème : "l'hôtel" s'écrit tel quel.
   ═══════════════════════════════════════════════════════════════════════════ */

window.SITE = {

/* ───────────────────────────── 1. PROFIL ───────────────────────────── */
profil: {
  nom: "Sourou Meatchi",
  initiales: "SM",
  titre: {
    fr: "Enseignant-chercheur — Revenue management, données et intelligence artificielle",
    en: "Faculty Researcher — Revenue Management, Data Science and Artificial Intelligence"
  },
  accroche: {
    fr: "Tarification algorithmique, économie du numérique et transformation des services touristiques.",
    en: "Algorithmic pricing, digital economics and the transformation of tourism services."
  },
  bio: {
    fr: [
      "Mes travaux portent sur la tarification algorithmique et sur la manière dont les données et l'intelligence artificielle reconfigurent les métiers du tourisme, de l'hôtellerie et de la restauration.",
      "Je m'intéresse en particulier à l'acceptation et à l'appropriation des systèmes automatisés de décision par les professionnels : à quelles conditions un revenue manager fait-il confiance à une recommandation produite par un modèle, et que devient son expertise lorsque le prix est publié sans validation humaine ?",
      "Un second axe de mes recherches porte sur l'économie du numérique dans les pays en développement, et notamment sur le rôle des plateformes dans la structuration des marchés touristiques africains.",
      "J'enseigne le revenue management, la science des données appliquée aux services et l'économie du numérique. Je conçois pour mes cours des outils de simulation qui reproduisent les systèmes utilisés en entreprise ; ils sont librement accessibles depuis ce site."
    ],
    en: [
      "My research addresses algorithmic pricing and the ways in which data and artificial intelligence are reshaping tourism, hospitality and food-service occupations.",
      "I am particularly interested in how practitioners accept and appropriate automated decision systems: under what conditions does a revenue manager trust a model-generated recommendation, and what becomes of professional expertise once prices are published without human validation?",
      "A second strand of my work examines the digital economy in developing countries, with a focus on the role of platforms in structuring African tourism markets.",
      "I teach revenue management, data science applied to services, and digital economics. For my courses I build simulation tools that mirror the systems used in industry; they are freely available from this site."
    ]
  },
  /* Remplacez par vos identifiants réels, ou mettez "" pour masquer le lien. */
  liens: {
    email: "s.meatchi@gmail.com",
    linkedin: "",
    orcid: "",
    scholar: "",
    researchgate: "",
    hal: "",
    cv: ""
  },
  /* Photo : déposez un fichier dans assets/img/ et indiquez son nom ici.
     Laissez "" pour afficher le monogramme à la place. */
  photo: ""
},

/* ──────────────────────── 2. AXES DE RECHERCHE ──────────────────────── */
axes: [
  {
    titre: { fr: "Revenue management et tarification algorithmique",
             en: "Revenue Management and Algorithmic Pricing" },
    texte: { fr: "Optimisation tarifaire sous contrainte de capacité, contrôle d'inventaire, arbitrage volume-prix, et effets de l'automatisation sur la décision commerciale dans l'hôtellerie.",
             en: "Price optimisation under capacity constraints, inventory control, the volume–price trade-off, and the effects of automation on commercial decision-making in hospitality." },
    mots: ["revenue management", "pricing", "hôtellerie", "EMSR", "élasticité"]
  },
  {
    titre: { fr: "Intelligence artificielle et agents autonomes",
             en: "Artificial Intelligence and Autonomous Agents" },
    texte: { fr: "Apprentissage automatique appliqué à la prévision de demande, systèmes multi-agents, et degré d'autonomie souhaitable des systèmes de décision dans les services.",
             en: "Machine learning applied to demand forecasting, multi-agent systems, and the desirable degree of autonomy for decision systems in services." },
    mots: ["machine learning", "IA agentique", "prévision", "automatisation"]
  },
  {
    titre: { fr: "Acceptation des technologies",
             en: "Technology Acceptance" },
    texte: { fr: "Modèles UTAUT et UTAUT2, appropriation des outils numériques par les professionnels du tourisme, confiance envers les recommandations algorithmiques.",
             en: "UTAUT and UTAUT2 models, appropriation of digital tools by tourism professionals, and trust in algorithmic recommendations." },
    mots: ["UTAUT", "adoption", "confiance", "systèmes d'information"]
  },
  {
    titre: { fr: "Économie du numérique et développement",
             en: "Digital Economics and Development" },
    texte: { fr: "Plateformes numériques, désintermédiation et structuration des marchés touristiques dans les économies en développement, avec un intérêt particulier pour l'Afrique.",
             en: "Digital platforms, disintermediation and the structuring of tourism markets in developing economies, with particular attention to Africa." },
    mots: ["économie du numérique", "plateformes", "Afrique", "développement"]
  }
],

/* ───────────────────────── 3. ENSEIGNEMENTS ───────────────────────── */
enseignements: [
  {
    intitule: { fr: "Revenue management", en: "Revenue Management" },
    niveau: { fr: "Master 1", en: "Master 1" },
    etablissement: { fr: "", en: "" },
    volume: { fr: "", en: "" },
    resume: {
      fr: "Fondamentaux du yield management appliqués à l'hôtellerie : indicateurs de performance, prévision de la demande et analyse du pick-up, arbitrage volume-prix et élasticités, contrôle d'inventaire par la méthode EMSR-b, surréservation optimale, analyse de déplacement des groupes, et rentabilité réelle de la distribution. Le cours s'appuie sur un simulateur reproduisant un système de revenue management commercial.",
      en: "Foundations of yield management applied to hospitality: performance indicators, demand forecasting and pick-up analysis, the volume–price trade-off and elasticities, inventory control through EMSR-b, optimal overbooking, group displacement analysis, and the true profitability of distribution channels. The course is built around a simulator that mirrors a commercial revenue management system."
    },
    ressources: ["simulateur-rms", "classeur-rm", "guide-etudiant"]
  },
  {
    intitule: { fr: "Science des données appliquée aux services", en: "Data Science for Services" },
    niveau: { fr: "Master", en: "Master" },
    etablissement: { fr: "", en: "" },
    volume: { fr: "", en: "" },
    resume: {
      fr: "À compléter — description du cours, objectifs pédagogiques et compétences visées.",
      en: "To be completed — course description, learning objectives and target competences."
    },
    ressources: []
  },
  {
    intitule: { fr: "Économie du numérique", en: "Digital Economics" },
    niveau: { fr: "Licence / Master", en: "Bachelor / Master" },
    etablissement: { fr: "", en: "" },
    volume: { fr: "", en: "" },
    resume: {
      fr: "À compléter — description du cours, objectifs pédagogiques et compétences visées.",
      en: "To be completed — course description, learning objectives and target competences."
    },
    ressources: []
  }
],

/* ══════════════════════════ 4. RESSOURCES ══════════════════════════
   POUR AJOUTER UN DOCUMENT :
   1) déposez le fichier dans le dossier « fichiers/ » ;
   2) copiez-collez un bloc ci-dessous et modifiez-le.

   Champs :
     id        identifiant unique, sans espace (sert aux liens depuis les cours)
     type      pdf · docx · xlsx · pptx · html · zip · lien
     fichier   chemin depuis la racine du site, ex. "fichiers/mon-cours.pdf"
              (pour type "lien", mettez l'URL complète)
     ouvrir    true si le fichier s'ouvre directement dans le navigateur (html, pdf)
     mis_en_avant  true pour l'afficher en haut de page
   ══════════════════════════════════════════════════════════════════ */
ressources: [
  {
    id: "simulateur-rms",
    titre: { fr: "Simulateur de revenue management hôtelier",
             en: "Hotel Revenue Management Simulator" },
    type: "html",
    fichier: "fichiers/Simulateur_RMS_Angers.html",
    taille: "134 Ko",
    date: "2026-07",
    ouvrir: true,
    mis_en_avant: true,
    cours: { fr: "Revenue management — Master 1", en: "Revenue Management — Master 1" },
    description: {
      fr: "Application interactive reproduisant un système de revenue management commercial, calibrée sur un hôtel 3★ de 68 chambres à Angers. Neuf modules : tableau de bord et alertes, courbe de réservation et pick-up, moteur de tarification sur échelle BAR, allocation d'inventaire EMSR-b, surréservation, analyse de déplacement des groupes, mix de segments et canaux, veille concurrentielle, et jeu de simulation multi-tours. Fonctionne hors connexion, sans installation.",
      en: "Interactive application replicating a commercial revenue management system, calibrated on a 68-room three-star hotel in Angers. Nine modules: dashboard and alerts, booking curve and pick-up, BAR pricing engine, EMSR-b inventory allocation, overbooking, group displacement analysis, segment and channel mix, competitive benchmarking, and a multi-round simulation game. Runs offline, no installation required."
    },
    mots: ["revenue management", "simulateur", "hôtellerie", "pricing"]
  },
  {
    id: "classeur-rm",
    titre: { fr: "Classeur de calcul — revenue management",
             en: "Revenue Management Workbook" },
    type: "xlsx",
    fichier: "fichiers/Simulateur_RM_Hotel_Angers.xlsx",
    taille: "98 Ko",
    date: "2026-07",
    ouvrir: false,
    mis_en_avant: true,
    cours: { fr: "Revenue management — Master 1", en: "Revenue Management — Master 1" },
    description: {
      fr: "Le même modèle que le simulateur, mais formule par formule : neuf feuilles, calendrier de gestion sur 90 nuits, optimisation tarifaire détaillée par segment, allocation EMSR-b, surréservation par fonction de perte, analyse de déplacement d'un groupe, et tableau de bord. Cellules d'entrée signalées en bleu sur fond crème.",
      en: "The same model as the simulator, but formula by formula: nine sheets, a 90-night management calendar, detailed segment-level price optimisation, EMSR-b allocation, loss-function overbooking, group displacement analysis, and a dashboard. Input cells are marked in blue on a cream background."
    },
    mots: ["revenue management", "Excel", "EMSR", "surréservation"]
  },
  {
    id: "guide-etudiant",
    titre: { fr: "Guide de l'étudiant — travaux dirigés",
             en: "Student Guide — Tutorials" },
    type: "docx",
    fichier: "fichiers/Guide_Etudiant_Revenue_Management.docx",
    taille: "20 Ko",
    date: "2026-07",
    ouvrir: false,
    mis_en_avant: false,
    cours: { fr: "Revenue management — Master 1", en: "Revenue Management — Master 1" },
    description: {
      fr: "Notice d'utilisation des deux outils, énoncé du cas, six séries de travaux dirigés, règles du jeu de simulation et cahier des charges du livrable attendu.",
      en: "User guide for both tools, case statement, six tutorial sets, simulation game rules, and specifications for the expected deliverable."
    },
    mots: ["travaux dirigés", "cas pratique"]
  },
  {
    id: "fiche-enseignant",
    titre: { fr: "Fiche enseignant — corrigé et grille d'évaluation",
             en: "Instructor Notes — Answer Key and Marking Grid" },
    type: "docx",
    fichier: "fichiers/Fiche_Enseignant_Revenue_Management.docx",
    taille: "26 Ko",
    date: "2026-07",
    ouvrir: false,
    mis_en_avant: false,
    acces: "prive",
    cours: { fr: "Revenue management — Master 1", en: "Revenue Management — Master 1" },
    description: {
      fr: "Objectifs pédagogiques, trois formats de séance, corrigé indicatif chiffré des six travaux dirigés, conduite du jeu de simulation, erreurs fréquentes, grille d'évaluation sur 20 points et annexe mathématique.",
      en: "Learning objectives, three session formats, worked answer key for the six tutorials, running the simulation game, common pitfalls, a 20-point marking grid and a mathematical appendix."
    },
    mots: ["corrigé", "évaluation", "pédagogie"]
  }
],

/* ────────────────────────── 5. PUBLICATIONS ──────────────────────────
   Blocs à remplacer par vos références réelles.
   type : ouvrage · article · chapitre · communication · rapport
   ─────────────────────────────────────────────────────────────────── */
publications: [
  {
    annee: "",
    type: "ouvrage",
    auteurs: "Meatchi, S.",
    titre: { fr: "Le revenue management à l'ère de l'intelligence artificielle",
             en: "Revenue Management in the Age of Artificial Intelligence" },
    support: { fr: "Ouvrage — année et éditeur à compléter",
               en: "Book — year and publisher to be completed" },
    doi: "",
    lien: ""
  },
  {
    annee: "",
    type: "article",
    auteurs: "À compléter",
    titre: { fr: "Titre de l'article — à remplacer",
             en: "Article title — to be replaced" },
    support: { fr: "Nom de la revue, volume(numéro), pages",
               en: "Journal name, volume(issue), pages" },
    doi: "",
    lien: ""
  },
  {
    annee: "",
    type: "communication",
    auteurs: "À compléter",
    titre: { fr: "Titre de la communication — à remplacer",
             en: "Conference paper title — to be replaced" },
    support: { fr: "Nom du colloque, ville, pays",
               en: "Conference name, city, country" },
    doi: "",
    lien: ""
  }
],

/* ───────────────────────── 6. PIED DE PAGE ───────────────────────── */
pied: {
  mentions: {
    fr: "Les outils diffusés sur ce site sont mis à disposition à des fins pédagogiques. Les données qu'ils contiennent sont simulées et ne décrivent aucun établissement réel.",
    en: "The tools distributed on this site are provided for educational purposes. The data they contain is simulated and describes no real establishment."
  },
  licence: {
    fr: "Réutilisation autorisée pour un usage pédagogique non commercial, avec mention de la source.",
    en: "Reuse permitted for non-commercial educational purposes, with attribution."
  }
}

};
