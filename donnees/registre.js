/* Registre de la bible : domaines, types de source et liste des fiches.
   Ajouter une fiche = créer donnees/fiches/<id>.js puis ajouter sa ligne dans "fiches".
   Couleurs de domaine : couleurs de lot B27, reprises du catalogue du portail b27-hub. */

window.BIBLE = {
  domaines: [
    { cle: "ventilation",  nom: "Ventilation",                 couleur: "#2f7f92", icone: "vent" },
    { cle: "chauffage",    nom: "Chauffage",                   couleur: "#3e8fb8", icone: "flamme" },
    { cle: "climatisation",nom: "Climatisation et froid",      couleur: "#4a6fb0", icone: "flocon" },
    { cle: "plomberie",    nom: "Plomberie et ECS",            couleur: "#1f7a6e", icone: "gouttes" },
    { cle: "securite",     nom: "Sécurité incendie",           couleur: "#c62828", icone: "bouclier" },
    { cle: "thermique",    nom: "Thermique et réglementation", couleur: "#c4562f", icone: "thermometre" },
    { cle: "electricite",  nom: "Électricité",                 couleur: "#b17e00", icone: "eclair" },
    { cle: "methode",      nom: "Missions et méthode",         couleur: "#6b5ba6", icone: "livre" }
  ],

  /* Chaque affirmation d'une fiche porte un de ces badges. */
  sources: {
    texte:     { nom: "Texte",       aide: "Texte réglementaire (code, arrêté, règlement) : la référence est citée." },
    norme:     { nom: "Norme",       aide: "Norme NF, EN ou DTU, citée par son numéro et reformulée, jamais recopiée." },
    fabricant: { nom: "Fabricant",   aide: "Documentation de fabricant, déclaration des performances ou procès-verbal d'essai." },
    expert:    { nom: "Expert",      aide: "Avis d'un spécialiste (coordinateur SSI, contrôleur technique...) recueilli sur une affaire, ou guide d'un organisme de référence comme l'INRS." },
    cas:       { nom: "Vu sur affaire", aide: "Constaté sur une affaire réelle, présentée de façon anonyme." },
    verifier:  { nom: "À vérifier",  aide: "Explication de principe, pas encore rattachée à un texte : à confirmer avant de s'en servir." }
  },

  fiches: [
    {
      id: "clapet-coupe-feu",
      titre: "Clapet coupe-feu",
      resume: "Un cours en 10 étapes, puis la fiche : ce qui ferme la gaine de ventilation quand elle traverse une paroi coupe-feu. Fusible ou télécommandé, émission ou rupture : comment choisir et quoi vérifier.",
      domaines: ["ventilation", "securite"],
      motscles: ["clapet", "CF", "coupe-feu", "fusible", "DAS", "émission", "rupture", "CMSI", "SSI", "compartimentage", "EI", "autocommandé", "télécommandé", "CH 32", "calfeutrement", "sécurité positive", "réarmement", "gaine"],
      vignette: "clapet",
      maj: "2026-11-03"
    },
    {
      id: "erp",
      titre: "ERP : type et catégorie",
      resume: "Un cours en 9 étapes, puis la fiche : établissement recevant du public, la lettre dit l'activité, le chiffre dit l'effectif. Comment compter et classer de la 5e à la 1re catégorie.",
      domaines: ["securite", "methode"],
      motscles: ["ERP", "établissement recevant du public", "catégorie", "type", "effectif", "5e catégorie", "1er groupe", "2e groupe", "PE", "GN", "commission de sécurité", "notice de sécurité", "unité de passage", "IGH", "dégagement", "visite de réception", "registre de sécurité", "seuil", "surface de vente"],
      vignette: "erp",
      maj: "2026-11-03"
    },
    {
      id: "locaux-techniques",
      titre: "Locaux techniques et sous-station",
      resume: "Un cours en 11 étapes, puis la fiche : chaufferie, sous-station, local électrique, groupe froid. Ce qui les distingue, ce que la réglementation impose, et la sécurité incendie d'un local technique, surtout en sous-sol.",
      domaines: ["chauffage", "securite"],
      motscles: ["local technique", "sous-station", "chaufferie", "réseau de chaleur", "échangeur", "primaire", "secondaire", "eau surchauffée", "sous-sol", "local à risques importants", "local à risques moyens", "CO 28", "arrêt d'urgence", "ventilation haute et basse", "puisard", "TGBT", "salle des machines", "NF EN 378", "70 kW", "ICPE 2910"],
      vignette: "local",
      maj: "2026-11-03"
    },
    {
      id: "bases-ventilation",
      titre: "Les bases de la ventilation",
      resume: "Un cours en 17 étapes pour débutant, chaque mot expliqué : pourquoi on change l'air, ce que veulent dire débit, pression et perte de charge, et comment tout ça se calcule.",
      domaines: ["ventilation", "methode"],
      motscles: ["ventilation", "VMC", "air neuf", "air vicié", "air recyclé", "débit", "vitesse", "section", "pression", "dépression", "surpression", "perte de charge", "simple flux", "double flux", "ventilateur", "point de fonctionnement", "compensation", "CO2", "R4222-6", "RSD", "article 64", "pollution spécifique", "bases", "débutant", "arrêté de 1982", "cours", "filtre", "batterie", "gaine", "bouche", "registre", "échangeur", "CTA", "hélicoïde", "centrifuge", "pascal", "ppm", "taux de renouvellement", "balayage", "captage", "dilution", "détalonnage", "dossier d'installation"],
      vignette: "ventilation",
      maj: "2026-11-03"
    },
    {
      id: "sorbonne",
      titre: "Sorbonne de laboratoire",
      resume: "Un cours en 8 étapes, puis la fiche : comment une sorbonne retient les vapeurs par l'air qui entre, ce qui la perturbe, comment la choisir, l'implanter et la contrôler.",
      domaines: ["ventilation", "securite"],
      motscles: ["sorbonne", "hotte", "laboratoire", "guillotine", "vitesse frontale", "confinement", "SF6", "plenum", "débit variable", "recirculation", "air de compensation", "NF EN 14175", "NF X 15-206", "NF X 15-211", "ED 795", "PSM", "boîte à gants", "ATEX", "CMR"],
      vignette: "sorbonne",
      maj: "2026-11-03"
    },
    {
      id: "bac-a-graisses",
      titre: "Bac à graisses",
      resume: "Un cours en 13 étapes, puis la fiche : comment un séparateur retient les graisses d'une cuisine, qui l'impose, comment le dimensionner et le raccorder, ce que demande la traversée d'un plancher en ERP, et comment le vidanger.",
      domaines: ["plomberie", "securite"],
      motscles: ["bac à graisses", "BAG", "séparateur à graisses", "débourbeur", "NF EN 1825", "taille nominale", "NS", "restaurant", "cuisine", "eaux grasses", "EG", "pente", "2 %", "DTU 60.11", "DTU 60.1", "DTU 60.33", "culotte", "45°", "ventilation", "vidange", "aspiration", "raccord pompier", "fonte", "PVC", "PP", "PE", "PVC pression", "lave-vaisselle", "CO 31", "pare-flammes", "collier coupe-feu", "règlement d'assainissement", "assimilé domestique", "fécules", "Avis Technique"],
      vignette: "graisses",
      maj: "2026-11-06"
    },
    {
      id: "module-regulation-debit",
      titre: "Module de régulation de débit (MR)",
      resume: "À membrane ou à clapet et ressort : ce qui se glisse dans un conduit rond pour garder le débit prévu quand la pression change. Plages de pression, réglage, pose et pièges.",
      domaines: ["ventilation"],
      motscles: ["MR", "module de régulation", "régulateur de débit", "débit constant", "autoréglable", "membrane", "clapet", "volet", "ressort", "manuel", "équilibrage", "insert", "gaine circulaire", "conduit rond", "pression différentielle", "VMC", "antenne"],
      vignette: "module",
      maj: "2026-12-08"
    },
    {
      id: "gtb-gtc",
      titre: "GTB, GTC et décret BACS",
      resume: "Un cours en 12 étapes, puis la fiche : ce que veulent dire BACS, GTB et GTC, les trois étages d'une installation, les classes A à D de la NF EN ISO 52120-1, et ce qu'impose le décret BACS selon la puissance.",
      domaines: ["thermique", "chauffage", "electricite"],
      motscles: ["GTB", "GTC", "BACS", "gestion technique du bâtiment", "gestion technique centralisée", "décret BACS", "R. 175-1", "R. 175-2", "R. 175-3", "70 kW", "290 kW", "2025", "2030", "NF EN ISO 52120-1", "NF EN 15232", "classe A", "classe B", "classe C", "classe D", "supervision", "automate", "régulation", "terrain", "capteur", "actionneur", "bus", "BACnet", "KNX", "LonWorks", "interopérable", "analyse fonctionnelle", "sous-station", "réseau de chaleur", "temps de retour", "inspection", "régulation par pièce", "L. 175-2", "tête communicante", "équilibrage"],
      vignette: "gtb",
      maj: "2026-12-10"
    },
    {
      id: "bases-feu",
      titre: "Les bases du feu : réaction et résistance",
      resume: "Un cours en 12 étapes, puis la fiche : réaction au feu (M0 à M4, Euroclasses A1 à F) et résistance au feu (SF, PF, CF, R, E, I), le degré des planchers selon le bâtiment, les isolants de la CVC et les traversées de parois.",
      domaines: ["securite", "chauffage", "ventilation"],
      motscles: ["feu", "incendie", "réaction au feu", "résistance au feu", "M0", "M1", "M2", "M3", "M4", "Euroclasse", "A1", "A2-s1,d0", "B-s3,d0", "CL-s3,d0", "incombustible", "fumée", "gouttelettes", "SF", "PF", "CF", "stable au feu", "pare-flammes", "coupe-feu", "R", "E", "I", "REI 60", "EI 60", "plancher", "famille d'habitation", "catégorie ERP", "IGH", "code du travail", "calorifuge", "isolant", "laine de roche", "traversée", "calfeutrement", "collier intumescent", "manchon", "PV", "procès-verbal", "DoP", "CO 31", "CH 32", "NF EN 13501-1", "NF EN 13501-2", "arrêté du 22 mars 2026", "bases", "débutant", "cours"],
      vignette: "feu",
      maj: "2026-12-10"
    }
  ]
};
