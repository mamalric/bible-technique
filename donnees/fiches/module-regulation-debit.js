/* Fiche : module de régulation de débit (MR), à membrane ou à clapet et ressort.
   Chaque affirmation : { t: texte, s: type de source (voir registre.js), ref: référence }.
   Lues le 8 décembre 2026 : la documentation technique d'un fabricant de modules à membrane (pages 4, 5, 10 et 11) et celle d'un fabricant de modules à clapet et ressort, édition de 2007 (pages 3 à 6).
   Aucune norme propre à ces appareils n'a été lue.
   Site public : aucun nom d'affaire, de client, d'entreprise ni de personne. */

window.BIBLE_FICHE = {
  id: "module-regulation-debit",
  titre: "Module de régulation de débit (MR)",
  soustitre: "Glissé dans la gaine, il garde le débit prévu quand la pression du réseau change, sans courant ni câble.",
  schema: "module-regulation",

  essentiel: [
    { t: "Un module autoréglable se glisse dans un conduit rond et y maintient un débit constant, sur une plage de pression donnée.", s: "fabricant", ref: "documentations des deux fabricants" },
    { t: "<b>À membrane</b> : une membrane en silicone se gonfle ou se dégonfle avec la différence de pression, et change la section laissée à l'air.", s: "fabricant", ref: "documentation d'un fabricant de modules à membrane, p. 4" },
    { t: "<b>À clapet et ressort</b> : un clapet avec amortisseur bouge avec la pression, un ressort en inox le règle. Aucune membrane.", s: "fabricant", ref: "documentation d'un fabricant de modules à clapet, p. 3 et p. 6" },
    { t: "<b>Les deux se règlent à la main</b>, avant de les glisser dans la gaine : bague graduée sur l'un, échelle de réglage sur l'autre. Il existe aussi des modules à débit fixe réglé en usine.", s: "fabricant", ref: "documentation à membrane, p. 4 et p. 10 ; documentation à clapet, p. 5" }
  ],

  chiffres: [
    { valeur: "50 à 200 Pa", libelle: "Plage de pression d'un module à membrane de Ø125. En Ø150 et plus : 50 à 250 Pa. Version haute pression : 150 à 650 Pa.", s: "fabricant", ref: "documentation à membrane, p. 4 et p. 5" },
    { valeur: "30 à 300 Pa", libelle: "Plage de pression d'un module à clapet et ressort.", s: "fabricant", ref: "documentation à clapet, p. 3" },
    { valeur: "± 10 %", libelle: "Précision annoncée. À membrane : ± 5 m³/h jusqu'à 50 m³/h.", s: "fabricant", ref: "documentation à membrane, p. 5 ; documentation à clapet, p. 3" },
    { valeur: "80 à 250", libelle: "Diamètres en millimètres des conduits ronds qui les reçoivent.", s: "fabricant", ref: "documentations des deux fabricants" }
  ],

  decision: {
    titre: "Quel module poser ?",
    depart: "q1",
    noeuds: {
      q1: { q: "La gaine est-elle ronde, de 80 à 250 mm ?", choix: [{ r: "Oui", vers: "q2" }, { r: "Non", vers: "v_caisson" }] },
      v_caisson: { verdict: "Pas un module à glisser", texte: "En gaine rectangulaire ou en grand diamètre, on passe à un régulateur en caisson, avec ses brides.", s: "verifier" },
      q2: { q: "Quelle pression le module doit-il absorber à cet endroit ?", choix: [{ r: "30 à 50 Pa", vers: "v_clapet" }, { r: "50 à 200 Pa", vers: "v_deux" }, { r: "200 à 300 Pa", vers: "v_haut" }, { r: "Plus de 300 Pa", vers: "v_hp" }, { r: "Je ne sais pas", vers: "v_calcul" }] },
      v_clapet: { verdict: "Module à clapet et ressort", texte: "Il commence à réguler dès 30 Pa, le module à membrane lu à partir de 50 Pa.", s: "fabricant", ref: "documentation à clapet, p. 3 ; documentation à membrane, p. 5" },
      v_deux: { verdict: "Les deux conviennent", texte: "Choisir sur le bruit annoncé par le fabricant au débit réglé, puis sur la place et le prix.", s: "verifier" },
      v_haut: { verdict: "Module à clapet, ou membrane en Ø150 et plus", texte: "Le clapet va jusqu'à 300 Pa. La membrane standard s'arrête à 200 Pa jusqu'au Ø125, à 250 Pa au-dessus.", s: "fabricant", ref: "documentation à clapet, p. 3 ; documentation à membrane, p. 5" },
      v_hp: { verdict: "Version haute pression", texte: "Un module à membrane haute pression est donné de 150 à 650 Pa, à débit fixe.", s: "fabricant", ref: "documentation à membrane, p. 4 et p. 5" },
      v_calcul: { verdict: "Calculer les pertes de charge d'abord", texte: "Le module régule seulement dans sa plage : la pression au point vient du calcul du réseau.", s: "verifier" }
    }
  },

  verifications: [
    { titre: "Au VISA", icone: "plan", points: [
      { t: "Débit demandé dans la plage de réglage du module pour ce diamètre.", s: "fabricant", ref: "documentation à membrane, p. 5 et p. 11 ; documentation à clapet, p. 4" },
      { t: "Plage de pression du module compatible avec le calcul du réseau.", s: "verifier" },
      { t: "Bruit annoncé au débit et à la pression prévus : il change avec les deux.", s: "fabricant", ref: "documentation à membrane, p. 6 à p. 9 ; documentation à clapet, p. 4" }
    ] },
    { titre: "Sur le chantier", icone: "casque", points: [
      { t: "Débit réglé avant de glisser le module dans la gaine.", s: "fabricant", ref: "documentation à membrane, p. 10 ; documentation à clapet, p. 5" },
      { t: "Module à membrane : sens de l'air marqué sur le corps respecté.", s: "fabricant", ref: "documentation à membrane, p. 10" },
      { t: "Module à membrane : au moins 1 diamètre avant la bouche en extraction, 3 en soufflage.", s: "fabricant", ref: "documentation à membrane, p. 10" },
      { t: "Module à clapet : au moins 1 diamètre de conduit droit en amont.", s: "fabricant", ref: "documentation à clapet, p. 5" },
      { t: "Étiquette collée sur la gaine à l'endroit du module, avec son diamètre et son réglage.", s: "fabricant", ref: "documentation à membrane, p. 10 ; documentation à clapet, p. 5" }
    ] },
    { titre: "À la réception", icone: "cle", points: [
      { t: "Débit mesuré à la bouche, comparé au débit réglé avec la tolérance du fabricant.", s: "verifier" },
      { t: "Accès au module pour le nettoyer : un manchon à fenêtre à côté de lui.", s: "fabricant", ref: "documentation à membrane, p. 11" }
    ] }
  ],

  pieges: [
    { t: "Écrire au CCTP une plage de pression trop large, jusqu'à 1 000 Pa : aucun des modules lus ne la couvre.", s: "cas" },
    { t: "Croire qu'il régule à toute pression : sous le minimum de sa plage, il reste grand ouvert et le débit manque.", s: "verifier" },
    { t: "Nettoyer un module à membrane sans boucher l'orifice à la base de la membrane : l'eau ou la poussière entre dedans.", s: "fabricant", ref: "documentation à membrane, p. 11" },
    { t: "Appeler \"manuel\" le seul module à clapet : le module à membrane réglable se règle aussi à la main.", s: "fabricant", ref: "documentation à membrane, p. 4" }
  ],

  confondre: [
    { titre: "Registre d'équilibrage", t: "Un volet qu'on bloque à la mise au point. Il ne bouge plus ensuite : si la pression change, le débit change.", s: "verifier" },
    { titre: "Régulateur à débit variable", t: "Motorisé et raccordé à une commande : il change de débit selon le besoin du local.", s: "verifier" },
    { titre: "Bouche autoréglable", t: "Le même principe, logé dans la bouche elle-même.", s: "verifier" }
  ],

  vu_sur: [
    { date: "Décembre 2026", contexte: "Rénovation énergétique d'un bâtiment de bureaux", fait: "Un module sur chaque antenne de bureau. Le CCTP demandait une régulation de 50 à 1 000 Pa, plus large que ce que couvrent les notices lues." }
  ],

  references: [
    { s: "fabricant", t: "Documentation technique d'un fabricant de modules de régulation à membrane, à débit fixe ou réglable, Ø80 à Ø250, lue en décembre 2026." },
    { s: "fabricant", t: "Documentation d'un fabricant de modules de régulation à clapet et ressort, Ø80 à Ø250, édition de 2007, lue en décembre 2026." },
    { s: "verifier", t: "Les deux symboles de plan du schéma sont des usages de dessin : aucune norme de symboles n'a été relue pour cette fiche." }
  ]
};
