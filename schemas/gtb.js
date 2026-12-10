/* Schéma interactif : GTB d'un immeuble de bureaux, en trois étages (terrain, automates, supervision).
   Quatre classes de la NF EN ISO 52120-1 (D, C, B, A) ; une panne de pompe et un arrêt de la supervision.
   Dessiné pour la bible d'après le principe (aucun dessin de fabricant repris). */

(function () {
  "use strict";
  window.BIBLE_SCHEMAS = window.BIBLE_SCHEMAS || {};

  var N52 = "NF EN ISO 52120-1, mars 2022";
  var FACTEURS = { D: 144, C: 100, B: 79, A: 70 };

  var STYLE =
    ".gs-t{fill:var(--encre-2);font-size:14px;font-family:inherit}" +
    ".gs-b{fill:var(--encre);font-size:16px;font-weight:700;font-family:inherit}" +
    ".gs-tt{fill:var(--discret);font-size:12.5px;font-weight:700;letter-spacing:1.5px;font-family:inherit}" +
    ".gs-bat{fill:var(--s-gaine);stroke:var(--s-gaine-bord);stroke-width:2}" +
    ".gs-dalle{fill:var(--s-paroi)}" +
    ".gs-tuyau{fill:none;stroke:var(--s-chaud);stroke-width:3.5;stroke-linecap:round}" +
    ".gs-rad{fill:var(--carte);stroke:var(--encre-2);stroke-width:2}" +
    ".gs-chaleur{fill:none;stroke:var(--s-chaud);stroke-width:2.5;stroke-linecap:round;stroke-dasharray:5 6;animation:gs-monte 1.2s linear infinite}" +
    "@keyframes gs-monte{to{stroke-dashoffset:-22}}" +
    ".gs-boite{fill:var(--carte);stroke:var(--s-gaine-bord);stroke-width:1.5}" +
    ".gs-bus{fill:none;stroke:var(--accent);stroke-width:3;stroke-dasharray:7 6;animation:gs-flux .9s linear infinite}" +
    "@keyframes gs-flux{to{stroke-dashoffset:-26}}" +
    ".gs-ecran{fill:var(--fond-2);stroke:var(--encre-2);stroke-width:2}" +
    ".gs-pompe{fill:var(--carte);stroke:var(--encre);stroke-width:2.5;transition:fill .3s}" +
    ".panne .gs-pompe{fill:var(--danger)}" +
    ".panne .gs-chaleur{animation-play-state:paused;opacity:.25}" +
    ".coupee .gs-ecran{fill:#1b1b1b}" +
    ".gs-barre{transition:width .5s cubic-bezier(.2,.7,.2,1),fill .3s}";

  var RAD = [148, 245, 340];   // bas des radiateurs, un par niveau
  var PLAFOND = [70, 170, 267];

  function radiateur(i, y) {
    var s = '<rect class="gs-rad" x="140" y="' + (y - 34) + '" width="70" height="34" rx="3"/>', c = PLAFOND[i];
    for (var k = 0; k < 6; k++) s += '<path d="M' + (150 + k * 10) + " " + (y - 30) + "V" + (y - 4) + '" stroke="var(--s-gaine-bord)" stroke-width="2"/>';
    s += '<path class="gs-chaleur" d="M158 ' + (y - 38) + "q5 -7 0 -14M178 " + (y - 38) + "q5 -7 0 -14M198 " + (y - 38) + 'q5 -7 0 -14"/>';
    // tête du radiateur : redessinée selon la classe
    s += '<g id="gs-tete-' + i + '"></g>';
    // régulateur de pièce et détecteur de présence
    s += '<g id="gs-sonde-' + i + '"><rect x="250" y="' + (y - 52) + '" width="22" height="30" rx="4" fill="var(--carte)" stroke="var(--accent)" stroke-width="2.5"/><path d="M255 ' + (y - 40) + 'h12M255 ' + (y - 32) + 'h8" stroke="var(--encre-2)" stroke-width="2"/></g>';
    s += '<g id="gs-pres-' + i + '"><path d="M310 ' + c + 'a12 12 0 0 0 24 0z" fill="var(--carte)" stroke="var(--encre)" stroke-width="2"/><path d="M316 ' + (c + 14) + "l-6 8M328 " + (c + 14) + 'l6 8" stroke="var(--accent)" stroke-width="2"/></g>';
    s += '<path class="gs-bus" id="gs-bus-' + i + '" d="M272 ' + (y - 37) + "H398" + '"/>';
    return s;
  }

  var SVG =
    '<svg viewBox="0 0 900 400" role="img" aria-label="Immeuble de bureaux en coupe relié à des automates et à une supervision ; selon la classe, chaque niveau est plus ou moins piloté">' +
    "<style>" + STYLE + "</style>" +
    '<text class="gs-tt" x="30" y="30">1 · TERRAIN</text>' +
    '<rect class="gs-bat" x="30" y="70" width="370" height="290"/>' +
    '<rect class="gs-dalle" x="30" y="164" width="370" height="6"/><rect class="gs-dalle" x="30" y="261" width="370" height="6"/>' +
    '<rect x="250" y="40" width="110" height="30" rx="4" fill="var(--carte)" stroke="var(--encre-2)" stroke-width="2"/>' +
    '<text class="gs-t" x="305" y="60" text-anchor="middle">CTA</text>' +
    '<path class="gs-tuyau" d="M60 332V100M60 131H140M60 228H140M60 323H140"/>' +
    '<circle class="gs-pompe" cx="60" cy="345" r="13"/><path d="M53 345h14M60 338l7 7-7 7" fill="none" stroke="var(--encre)" stroke-width="2"/>' +
    '<text class="gs-t" x="60" y="378" text-anchor="middle">pompe</text>' +
    radiateur(0, RAD[0]) + radiateur(1, RAD[1]) + radiateur(2, RAD[2]) +
    '<path class="gs-bus" id="gs-bus-tronc" d="M398 81V345"/>' +
    '<path class="gs-bus" id="gs-bus-pompe" d="M73 345H398"/>' +
    '<path class="gs-bus" id="gs-bus-cta" d="M360 55H398V81"/>' +

    /* automates */
    '<text class="gs-tt" x="470" y="140">2 · AUTOMATES</text>' +
    '<rect class="gs-boite" x="470" y="148" width="400" height="58" rx="10"/>' +
    '<rect x="484" y="160" width="40" height="34" rx="4" fill="var(--fond-2)" stroke="var(--encre-2)" stroke-width="2"/><path d="M492 170h8M492 178h14M492 186h10" stroke="var(--accent)" stroke-width="2.5"/>' +
    '<text class="gs-t" x="538" y="182" id="gs-aut"></text>' +
    '<path class="gs-bus" d="M398 182H470"/>' +

    /* supervision */
    '<text class="gs-tt" x="470" y="30">3 · SUPERVISION</text>' +
    '<rect class="gs-boite" x="470" y="40" width="400" height="76" rx="10"/>' +
    '<rect class="gs-ecran" x="484" y="50" width="88" height="56" rx="4"/>' +
    '<polyline id="gs-courbe" points="492,94 506,84 520,88 534,72 548,78 562,64" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
    '<g id="gs-alerte"><path d="M528 58l14 24h-28z" fill="var(--danger)"/><path d="M528 66v8M528 78v1" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>' +
    '<text class="gs-b" x="586" y="70" id="gs-sup1"></text><text class="gs-t" x="586" y="94" id="gs-sup2"></text>' +
    '<path class="gs-bus" id="gs-bus-sup" d="M670 116V148"/>' +

    /* jauge : énergie de chauffage d'un bureau */
    '<text class="gs-tt" x="470" y="240">CHAUFFAGE D\'UN BUREAU · CLASSE C = 100</text>' +
    ["D", "C", "B", "A"].map(function (c, i) {
      var y = 254 + i * 30;
      return '<text class="gs-b" x="476" y="' + (y + 17) + '">' + c + "</text>" +
        '<rect x="500" y="' + y + '" width="346" height="22" rx="5" fill="var(--fond-2)"/>' +
        '<rect class="gs-barre" id="gs-barre-' + c + '" x="500" y="' + y + '" width="' + FACTEURS[c] * 2.4 + '" height="22" rx="5" fill="var(--s-paroi)"/>' +
        '<text class="gs-t" x="' + (506 + FACTEURS[c] * 2.4) + '" y="' + (y + 16) + '" id="gs-val-' + c + '">' + FACTEURS[c] + "</text>";
    }).join("") +
    "</svg>";

  var CLASSES = {
    D: { aut: "aucune régulation automatique par pièce", sup1: "Pas de poste central", sup2: "les défauts ne remontent pas",
      note: ["Classe D : pas de régulation automatique de l'émission, aucune remontée centrale des défauts. Un bâtiment ainsi équipé est à remettre à niveau.", "norme", N52 + ", § 5.5 ; tableau 6, fonctions 1.1 et 7.3"] },
    C: { aut: "loi d'eau, régulation par pièce", sup1: "Poste central", sup2: "alarmes et valeurs mesurées",
      note: ["Classe C, la référence : un robinet thermostatique par pièce, les alarmes renvoyées à un poste central, les valeurs mesurées affichées.", "norme", N52 + ", tableau 6, fonctions 1.1, 7.3 et 7.4"] },
    B: { aut: "régulation par pièce communicante", sup1: "Supervision", sup2: "tendances de consommation",
      note: ["Classe B : chaque pièce régule et communique avec l'automatisation du bâtiment, on suit les tendances de consommation.", "norme", N52 + ", § 5.5 ; tableau 6, fonctions 1.1 et 7.4"] },
    A: { aut: "pièces pilotées selon la présence", sup1: "Gestion technique", sup2: "performance évaluée, lots reliés",
      note: ["Classe A : en plus, détection de présence dans chaque pièce, et gestion technique qui relie chauffage, ventilation, éclairage et stores.", "norme", N52 + ", § 3.13 et § 5.5 ; tableau 6, fonctions 1.1 et 7.4"] }
  };

  function tete(classe, y) {
    if (classe === "D") return '<circle cx="132" cy="' + (y - 17) + '" r="8" fill="var(--s-paroi)" stroke="var(--encre-2)" stroke-width="2"/>';
    if (classe === "C") return '<rect x="124" y="' + (y - 29) + '" width="16" height="24" rx="5" fill="var(--carte)" stroke="var(--encre)" stroke-width="2"/><path d="M128 ' + (y - 21) + 'h8M128 ' + (y - 15) + 'h8" stroke="var(--s-chaud)" stroke-width="2"/>';
    return '<rect x="124" y="' + (y - 29) + '" width="16" height="24" rx="5" fill="var(--accent)" stroke="var(--encre)" stroke-width="2"/>' +
      '<path d="M118 ' + (y - 35) + "a10 10 0 0 1 10 -6M114 " + (y - 39) + 'a16 16 0 0 1 16 -9" fill="none" stroke="var(--accent)" stroke-width="2"/>';
  }

  window.BIBLE_SCHEMAS.gtb = function (cadre, ctx) {
    cadre.innerHTML =
      '<div class="schema-onglets">' +
      ["D", "C", "B", "A"].map(function (c) { return '<button class="bouton' + (c === "C" ? " actif" : "") + '" type="button" data-classe="' + c + '">Classe ' + c + "</button>"; }).join("") +
      "</div>" +
      '<div class="schema-cadre">' + SVG + "</div>" +
      '<div class="schema-commandes"></div><p class="schema-note"></p>';

    var svg = cadre.querySelector("svg"), commandes = cadre.querySelector(".schema-commandes"), note = cadre.querySelector(".schema-note");
    var classe = "C", panne = false, coupee = false;
    function q(id) { return svg.querySelector("#" + id); }
    function vu(id, oui) { q(id).style.display = oui ? "" : "none"; }
    function dire(t, s, ref) { note.innerHTML = t + " " + ctx.badge(s, ref); }

    function dessiner() {
      var c = CLASSES[classe];
      svg.setAttribute("class", (panne ? "panne " : "") + (coupee ? "coupee" : ""));
      RAD.forEach(function (y, i) {
        q("gs-tete-" + i).innerHTML = tete(classe, y);
        vu("gs-sonde-" + i, classe === "B" || classe === "A");
        vu("gs-pres-" + i, classe === "A");
        vu("gs-bus-" + i, classe === "B" || classe === "A");
      });
      vu("gs-bus-tronc", classe !== "D");
      vu("gs-bus-pompe", classe !== "D");
      vu("gs-bus-cta", classe === "A");
      vu("gs-bus-sup", classe !== "D" && !coupee);
      q("gs-aut").textContent = c.aut;
      q("gs-sup1").textContent = coupee ? "Supervision arrêtée" : c.sup1;
      q("gs-sup2").textContent = coupee ? "les automates continuent seuls" : (panne && classe !== "D" ? (classe === "C" ? "ALARME : défaut pompe" : "ALARME pompe, débit nul : diagnostic") : c.sup2);
      q("gs-sup2").style.fill = panne && classe !== "D" && !coupee ? "var(--danger)" : "";
      vu("gs-courbe", (classe === "B" || classe === "A") && !coupee);
      vu("gs-alerte", panne && classe !== "D" && !coupee);
      ["D", "C", "B", "A"].forEach(function (k) {
        q("gs-barre-" + k).setAttribute("fill", k === classe ? "var(--accent)" : "var(--s-paroi)");
        q("gs-val-" + k).style.fontWeight = k === classe ? "700" : "";
      });
      var e = commandes.querySelector(".schema-etat");
      e.className = "schema-etat " + (panne ? "ferme" : "ouvert");
      e.textContent = "Classe " + classe + " : chauffage " + FACTEURS[classe] + " % de la classe C";
    }

    function boutons() {
      commandes.innerHTML = "";
      [["Panne de la pompe", function () {
        if (panne) return;
        panne = true; dessiner();
        if (coupee) dire("La pompe est en panne, mais la supervision est arrêtée : l'alarme attendra son retour. L'automate, lui, a vu le défaut.", "verifier");
        else if (classe === "D") dire("En classe D, rien ne remonte à un poste central : la panne passe inaperçue.", "norme", N52 + ", tableau 6, fonction 7.3, niveau 0");
        else if (classe === "C") dire("L'alarme remonte au poste central : c'est le minimum de la classe C.", "norme", N52 + ", tableau 6, fonction 7.3, niveau 1");
        else dire("L'alarme arrive avec une aide au diagnostic : c'est ce qu'exigent les classes B et A.", "norme", N52 + ", tableau 6, fonction 7.3, niveau 2");
      }], ["Arrêter la supervision", function () {
        if (classe === "D") { dire("Ici, aucun poste central ne reçoit les défauts : il n'y a rien à arrêter.", "norme", N52 + ", tableau 6, fonction 7.3"); return; }
        coupee = true; dessiner();
        dire("Supervision arrêtée : les automates continuent de réguler et les installations marchent seules. Le décret l'exige, avec la possibilité d'un arrêt manuel.", "texte", "code de la construction et de l'habitation, article R. 175-3, 4°");
      }], ["Remettre en état", function () { panne = false; coupee = false; dessiner(); dire(CLASSES[classe].note[0], CLASSES[classe].note[1], CLASSES[classe].note[2]); }]
      ].forEach(function (b, i) {
        var el = document.createElement("button");
        el.type = "button"; el.className = "bouton" + (i === 0 ? " actif" : ""); el.textContent = b[0];
        el.addEventListener("click", b[1]);
        commandes.appendChild(el);
      });
      var e = document.createElement("span"); e.className = "schema-etat"; commandes.appendChild(e);
    }

    cadre.querySelector(".schema-onglets").addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-classe]"); if (!b) return;
      classe = b.getAttribute("data-classe"); panne = false; coupee = false;
      Array.prototype.forEach.call(cadre.querySelectorAll(".schema-onglets .bouton"), function (x) { x.classList.toggle("actif", x === b); });
      dessiner();
      dire(CLASSES[classe].note[0], CLASSES[classe].note[1], CLASSES[classe].note[2]);
    });

    boutons();
    dessiner();
    dire(CLASSES.C.note[0], CLASSES.C.note[1], CLASSES.C.note[2] + " ; facteurs du tableau A.5 pour la jauge");
  };

  /* ---------- dessins du cours (donnees/fiches/gtb-gtc.js) ---------- */
  window.BIBLE_DESSINS = window.BIBLE_DESSINS || {};
  window.BIBLE_ICONES = window.BIBLE_ICONES || {};

  var STYLE_COURS =
    ".gc-t{fill:var(--encre-2);font-size:16px;font-family:inherit}" +
    ".gc-b{fill:var(--encre);font-size:17px;font-weight:700;font-family:inherit}" +
    ".gc-p{fill:var(--discret);font-size:14.5px;font-family:inherit}" +
    ".gc-tt{fill:var(--discret);font-size:12.5px;font-weight:700;letter-spacing:1.5px;font-family:inherit}" +
    ".gc-g{fill:var(--encre);font-size:30px;font-weight:800;font-family:inherit}" +
    ".gc-boite{fill:var(--carte);stroke:var(--s-gaine-bord);stroke-width:2}" +
    ".gc-fort{fill:var(--carte);stroke:var(--accent);stroke-width:3}" +
    ".gc-bus{fill:none;stroke:var(--accent);stroke-width:3;stroke-dasharray:7 6;animation:gc-flux .9s linear infinite}" +
    "@keyframes gc-flux{to{stroke-dashoffset:-26}}" +
    ".gc-rep{stroke:var(--discret);stroke-width:1.3;fill:none}" +
    ".gc-boutons{display:flex;gap:8px;flex-wrap:wrap;align-items:center;width:100%}" +
    ".gc-reglage{display:grid;grid-template-columns:auto 1fr auto;gap:8px 12px;align-items:center;width:100%}" +
    ".gc-reglage label{font-weight:600;font-size:15px}.gc-reglage input[type=range]{width:100%}" +
    ".gc-coche{display:flex;gap:8px;align-items:center;font-size:15px}" +
    "@media (max-width:600px){.gc-reglage{grid-template-columns:1fr}}";

  function gcStyle() {
    if (document.getElementById("gc-style")) return;
    var s = document.createElement("style");
    s.id = "gc-style"; s.textContent = STYLE_COURS;
    document.head.appendChild(s);
  }
  function dessinSvg(h, aria, c) { return '<svg viewBox="0 0 560 ' + h + '" role="img" aria-label="' + aria + '">' + c + "</svg>"; }
  function tx(x, y, s, cls, ancre, id) {
    return '<text class="' + (cls || "gc-t") + '" x="' + x + '" y="' + y + '"' + (ancre ? ' text-anchor="' + ancre + '"' : "") + (id ? ' id="' + id + '"' : "") + ">" + s + "</text>";
  }
  function monterCours(fn) {
    return function (el, ctx) {
      gcStyle();
      el.innerHTML = '<div class="schema-cadre"></div><div class="schema-commandes"></div><p class="schema-note"></p>';
      var note = el.querySelector(".schema-note"), cmd = el.querySelector(".schema-commandes");
      fn(el.querySelector(".schema-cadre"), cmd, function (texte, s, ref) { note.innerHTML = texte + " " + ctx.badge(s, ref); });
      if (!cmd.children.length) cmd.parentNode.removeChild(cmd);
      if (!note.textContent) note.parentNode.removeChild(note);
    };
  }
  function boutonsChoix(commandes, liste, attr) {
    commandes.innerHTML = '<div class="gc-boutons">' + liste.map(function (x) {
      return '<button class="bouton" type="button" data-' + attr + '="' + x[0] + '">' + x[1] + "</button>";
    }).join("") + "</div>";
  }
  function marquer(commandes, attr, val) {
    Array.prototype.forEach.call(commandes.querySelectorAll("button[data-" + attr + "]"), function (b) { b.classList.toggle("actif", b.getAttribute("data-" + attr) === val); });
  }

  var GUIDE = "guide d'application du décret BACS, version 2, janvier 2026";
  var CCH = "code de la construction et de l'habitation, article ";

  /* 1. Une semaine de chauffage, sans et avec pilotage */
  window.BIBLE_DESSINS.gtb_semaine = monterCours(function (cadre, commandes, dire) {
    var X0 = 70, J = 67, JOURS = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
    function x(jour, heure) { return X0 + jour * J + heure / 24 * J; }
    var occ = "", grille = "";
    for (var d = 0; d < 7; d++) {
      grille += '<path class="gc-rep" d="M' + x(d, 0) + " 40V200" + '"/>' + tx(x(d, 12), 222, JOURS[d], "gc-p", "middle");
      if (d < 5) occ += '<rect x="' + x(d, 8) + '" y="170" width="' + (11 / 24 * J) + '" height="22" rx="3" fill="var(--s-paroi)"/>';
    }
    cadre.innerHTML = dessinSvg(260, "Une semaine de chauffage dans des bureaux : sans pilotage la consigne reste haute jour et nuit, avec pilotage elle baisse la nuit et le week-end",
      grille + '<path class="gc-rep" d="M' + x(7, 0) + ' 40V200"/>' + occ +
      tx(X0 - 8, 186, "présence", "gc-p", "end") +
      '<path d="M' + X0 + " 66H" + x(7, 0) + '" stroke="var(--discret)" stroke-width="1" stroke-dasharray="4 5"/>' + tx(X0 - 8, 70, "haute", "gc-p", "end") +
      '<path d="M' + X0 + " 136H" + x(7, 0) + '" stroke="var(--discret)" stroke-width="1" stroke-dasharray="4 5"/>' + tx(X0 - 8, 140, "réduite", "gc-p", "end") +
      '<path id="gs-courbe-s" fill="none" stroke="var(--s-chaud)" stroke-width="4" stroke-linejoin="round" d=""/>' +
      tx(280, 22, "TEMPÉRATURE DE CONSIGNE DU CHAUFFAGE", "gc-tt", "middle") +
      tx(280, 252, "", "gc-b", "middle", "gs-heures"));
    boutonsChoix(commandes, [["sans", "Sans pilotage"], ["avec", "Avec pilotage"]], "m");
    function choisir(m) {
      var d = "M" + X0 + " 66";
      if (m === "avec") {
        d = "M" + X0 + " 136";
        for (var j = 0; j < 5; j++) d += "H" + x(j, 7) + "V66H" + x(j, 19) + "V136";
        d += "H" + x(7, 0);
      } else d += "H" + x(7, 0);
      cadre.querySelector("#gs-courbe-s").setAttribute("d", d);
      cadre.querySelector("#gs-heures").textContent = m === "avec" ? "consigne haute 60 h sur 168 : 5 jours de 7 h à 19 h" : "consigne haute 168 h sur 168, bureaux vides compris";
      marquer(commandes, "m", m);
      if (m === "avec") dire("Avec pilotage, la consigne baisse quand les bureaux sont vides, et remonte un peu avant l'arrivée des occupants. Horaires pris pour l'exemple.", "expert", GUIDE + ", § 5.2, p. 22");
      else dire("Sans pilotage, on chauffe autant la nuit et le week-end que pendant les heures de bureau.", "verifier");
    }
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-m]"); if (b) choisir(b.getAttribute("data-m")); });
    choisir("sans");
  });

  /* 2. Les sigles */
  window.BIBLE_DESSINS.gtb_mots = monterCours(function (cadre) {
    function etiquette(x, y, l, s, cls) { return '<rect class="' + (cls || "gc-boite") + '" x="' + x + '" y="' + y + '" width="' + l + '" height="44" rx="8"/>' + tx(x + l / 2, y + 28, s, "gc-b", "middle"); }
    cadre.innerHTML = dessinSvg(300, "Les sigles des textes et ceux du chantier mènent à la même chose : une classe et une liste de fonctions",
      tx(140, 24, "DANS LES TEXTES", "gc-tt", "middle") + tx(420, 24, "SUR LES CHANTIERS", "gc-tt", "middle") +
      etiquette(40, 40, 200, "BACS") + tx(140, 104, "décret, norme", "gc-p", "middle") +
      etiquette(40, 116, 200, "GTB") + tx(140, 180, "norme, § 3.13", "gc-p", "middle") +
      etiquette(320, 40, 90, "GTB") + etiquette(430, 40, 90, "GTC") +
      etiquette(320, 116, 200, "supervision") + tx(420, 180, "mots sans définition fixée", "gc-p", "middle") +
      '<path class="gc-rep" d="M140 186V214L280 232M420 186V214L280 232" stroke-width="2"/>' +
      '<rect class="gc-fort" x="60" y="236" width="440" height="52" rx="10"/>' +
      tx(280, 268, "Ce qui fait foi : une classe et une liste de fonctions", "gc-b", "middle"));
  });

  /* 3. Le tri : ce qu'on appelle à tort GTB */
  var TRI = {
    regul: ["Régulateur de chaufferie", "un étage seulement", "Il régule une installation, seul. Il ne suit ni n'enregistre la consommation par zone et par heure : ce n'est que l'étage des automates.", "texte", CCH + "R. 175-3, 1°"],
    compteurs: ["Compteurs d'énergie", "mesure sans action", "Ils mesurent sans rien commander : il manque l'ajustement des installations.", "texte", CCH + "R. 175-3, 1°"],
    logiciel: ["Logiciel d'un fabricant", "pas interopérable", "S'il ne parle qu'à ses propres machines, on ne pourra rien y brancher d'autre : le décret veut un système interopérable.", "texte", CCH + "R. 175-1, 7°, et R. 175-3, 3°"],
    sms: ["Alarme par SMS", "une fonction parmi d'autres", "Remonter les défauts est une fonction de la liste, exigée dès la classe C. Seule, elle ne pilote rien.", "norme", "NF EN ISO 52120-1, mars 2022, tableau 6, fonction 7.3"],
    ssi: ["SSI", "jamais dedans", "Le système de sécurité incendie reste indépendant de la GTB et de la GTC : il peut seulement leur envoyer ses états.", "norme", "NF S 61-932, décembre 2024, § 4.2"],
    domotique: ["Domotique d'un logement", "hors décret", "Le décret BACS ne vise que les bâtiments tertiaires : un logement n'y est pas soumis.", "texte", CCH + "R. 175-2, I"]
  };
  window.BIBLE_DESSINS.gtb_tri = monterCours(function (cadre, commandes, dire) {
    cadre.innerHTML = dessinSvg(200, "Un objet présenté comme une GTB, et ce qu'il est vraiment",
      tx(280, 30, "ON ME PRÉSENTE COMME UNE GTB", "gc-tt", "middle") +
      '<rect class="gc-boite" x="60" y="44" width="440" height="56" rx="10"/>' + tx(280, 80, "", "gc-b", "middle", "gs-tri-nom") +
      '<path d="M280 104V124M272 116l8 10 8-10" fill="none" stroke="var(--discret)" stroke-width="2"/>' +
      '<rect class="gc-fort" x="60" y="130" width="440" height="56" rx="10" id="gs-tri-boite"/>' + tx(280, 166, "", "gc-g", "middle", "gs-tri-verdict"));
    boutonsChoix(commandes, Object.keys(TRI).map(function (k) { return [k, TRI[k][0]]; }), "k");
    function choisir(k) {
      var v = TRI[k];
      cadre.querySelector("#gs-tri-nom").textContent = v[0];
      cadre.querySelector("#gs-tri-verdict").textContent = v[1];
      cadre.querySelector("#gs-tri-verdict").style.fontSize = "24px";
      cadre.querySelector("#gs-tri-boite").style.stroke = k === "ssi" ? "var(--danger)" : "";
      marquer(commandes, "k", k);
      dire(v[2], v[3], v[4]);
    }
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) choisir(b.getAttribute("data-k")); });
    choisir("regul");
  });

  /* 4. Les trois étages */
  var ETAGES = {
    sup: ["Supervision", "un poste, un écran, des scénarios", "Elle transmet, traite et présente les données à ceux qui exploitent le bâtiment, et programme les scénarios : horaires, consignes, alarmes.", "expert", GUIDE + ", § 1.1, p. 7"],
    aut: ["Automates", "régulateurs, automates, unités locales", "Ils lisent les mesures et commandent les équipements tout seuls, sans personne, pour tenir les consignes. Si la supervision s'arrête, ils continuent.", "texte", CCH + "R. 175-3, 4° ; " + GUIDE + ", p. 6 et 7"],
    ter: ["Terrain", "capteurs, compteurs, actionneurs", "Les capteurs, détecteurs et compteurs mesurent ; les moteurs de vannes, de registres, de stores et les relais agissent. Toute la régulation dépend de la qualité de ces mesures.", "expert", GUIDE + ", § 1.1, p. 6"]
  };
  window.BIBLE_DESSINS.gtb_niveaux = monterCours(function (cadre, commandes, dire) {
    function etage(id, y, l, nom, sous) {
      var x = 280 - l / 2;
      return '<g data-e="' + id + '" style="cursor:pointer"><rect id="gs-e-' + id + '" class="gc-boite" x="' + x + '" y="' + y + '" width="' + l + '" height="64" rx="10"/>' +
        tx(280, y + 28, nom, "gc-b", "middle") + tx(280, y + 50, sous, "gc-p", "middle") + "</g>";
    }
    cadre.innerHTML = dessinSvg(300, "Les trois étages d'une GTB : le terrain en bas, les automates au milieu, la supervision en haut, reliés par un bus",
      '<path class="gc-bus" d="M30 60V244M30 60H130M30 152H90M30 244H50"/>' + tx(30, 294, "bus", "gc-p", "middle") +
      etage("sup", 28, 300, ETAGES.sup[0], ETAGES.sup[1]) + etage("aut", 120, 380, ETAGES.aut[0], ETAGES.aut[1]) + etage("ter", 212, 460, ETAGES.ter[0], ETAGES.ter[1]));
    boutonsChoix(commandes, [["sup", "Supervision"], ["aut", "Automates"], ["ter", "Terrain"]], "e");
    function choisir(k) {
      ["sup", "aut", "ter"].forEach(function (x) { cadre.querySelector("#gs-e-" + x).setAttribute("class", x === k ? "gc-fort" : "gc-boite"); });
      marquer(commandes, "e", k);
      dire(ETAGES[k][2], ETAGES[k][3], ETAGES[k][4]);
    }
    function clic(e) { var b = e.target.closest("[data-e]"); if (b) choisir(b.getAttribute("data-e")); }
    commandes.addEventListener("click", clic);
    cadre.addEventListener("click", clic);
    choisir("ter");
  });

  /* 5. Les classes et leur facteur */
  var CL = {
    D: ["inefficace", "à remettre à niveau ; interdit dans le neuf", "§ 5.5"],
    C: ["standard", "la référence ; réputée conforme au décret par le guide", "§ 5.5 et § 5.6 b)"],
    B: ["avancée", "pièces qui communiquent avec l'automatisation", "§ 5.5"],
    A: ["haute performance", "gestion technique, pilotage selon les besoins", "§ 5.5"]
  };
  window.BIBLE_DESSINS.gtb_classes = monterCours(function (cadre, commandes, dire) {
    var s = tx(280, 22, "CHAUFFAGE DES BUREAUX · FACTEUR DE CLASSE, C = 1", "gc-tt", "middle");
    ["D", "C", "B", "A"].forEach(function (c, i) {
      var y = 40 + i * 52, l = FACTEURS[c] * 2.6;
      s += '<g data-c="' + c + '" style="cursor:pointer">' + tx(30, y + 30, c, "gc-g", "middle") +
        '<rect id="gs-cl-' + c + '" x="60" y="' + (y + 6) + '" width="' + l + '" height="34" rx="6" fill="var(--s-paroi)"/>' +
        tx(68 + l, y + 30, (FACTEURS[c] / 100).toFixed(2).replace(".", ","), "gc-b") + "</g>";
    });
    cadre.innerHTML = dessinSvg(260, "Les quatre classes D, C, B et A et l'énergie de chauffage d'un bureau, relative à la classe C", s);
    boutonsChoix(commandes, [["D", "Classe D"], ["C", "Classe C"], ["B", "Classe B"], ["A", "Classe A"]], "c");
    function choisir(c) {
      ["D", "C", "B", "A"].forEach(function (k) { cadre.querySelector("#gs-cl-" + k).setAttribute("fill", k === c ? (c === "D" ? "var(--danger)" : "var(--accent)") : "var(--s-paroi)"); });
      marquer(commandes, "c", c);
      dire("Classe " + c + ", " + CL[c][0] + " : " + CL[c][1] + ". Facteur de chauffage des bureaux : " + (FACTEURS[c] / 100).toFixed(2).replace(".", ",") + ".", "norme", "NF EN ISO 52120-1, mars 2022, " + CL[c][2] + " et tableau A.5");
    }
    function clic(e) { var b = e.target.closest("[data-c]"); if (b) choisir(b.getAttribute("data-c")); }
    commandes.addEventListener("click", clic);
    cadre.addEventListener("click", clic);
    choisir("C");
  });

  /* 6. Un radiateur selon la classe */
  var RADC = {
    C: ["robinet thermostatique", "réglage fixe", "En classe C : une régulation par pièce, souvent un robinet thermostatique, et un réglage fixe du débit de chaque radiateur, le groupe étant réglé automatiquement.", "tableau 6, fonctions 1.1 (niveau 2) et 1.4.a (niveau 3)"],
    B: ["tête qui communique", "réglage automatique", "En classe B : une régulation modulante par pièce qui communique avec l'automatisation, et un réglage automatique du débit de chaque radiateur.", "tableau 6, fonctions 1.1 (niveau 3) et 1.4.a (niveau 4)"],
    A: ["tête qui communique", "réglage automatique", "En classe A : la même chose, et une détection de présence qui adapte la consigne pièce par pièce.", "tableau 6, fonctions 1.1 (niveau 4) et 1.4.a (niveau 4)"]
  };
  window.BIBLE_DESSINS.gtb_radiateur = monterCours(function (cadre, commandes, dire) {
    cadre.innerHTML = dessinSvg(270, "Un bureau avec son radiateur : selon la classe, la tête, la vanne de réglage, le capteur et le détecteur de présence changent",
      '<rect x="20" y="20" width="520" height="220" fill="var(--s-gaine)" stroke="var(--s-gaine-bord)" stroke-width="2"/>' +
      '<rect x="20" y="232" width="520" height="8" fill="var(--s-paroi)"/>' +
      '<rect x="150" y="150" width="140" height="64" rx="4" fill="var(--carte)" stroke="var(--encre-2)" stroke-width="2"/>' +
      [0, 1, 2, 3, 4, 5, 6].map(function (k) { return '<path d="M' + (166 + k * 18) + ' 156V208" stroke="var(--s-gaine-bord)" stroke-width="2"/>'; }).join("") +
      '<path d="M60 232V170H130M310 214H340V232" fill="none" stroke="var(--s-chaud)" stroke-width="4"/>' +
      '<g id="gs-r-tete"></g>' +
      '<g id="gs-r-vanne"></g>' +
      '<g id="gs-r-sonde"><rect x="400" y="110" width="26" height="36" rx="5" fill="var(--carte)" stroke="var(--accent)" stroke-width="2.5"/><path d="M406 124h14M406 132h9" stroke="var(--encre-2)" stroke-width="2"/></g>' +
      '<g id="gs-r-pres"><path d="M430 20a16 16 0 0 0 32 0z" fill="var(--carte)" stroke="var(--encre)" stroke-width="2"/><path d="M438 40l-8 12M454 40l8 12" stroke="var(--accent)" stroke-width="2"/></g>' +
      '<path class="gc-bus" id="gs-r-bus" d="M413 110V70H520M140 146V70H413"/>' +
      tx(220, 140, "", "gc-b", "middle", "gs-r-t1") + tx(344, 200, "", "gc-p", "start", "gs-r-t2") +
      tx(413, 168, "capteur de pièce", "gc-p", "middle", "gs-r-t3") + tx(470, 34, "présence", "gc-p", "start", "gs-r-t4"));
    boutonsChoix(commandes, [["C", "Classe C"], ["B", "Classe B"], ["A", "Classe A"]], "c");
    function choisir(c) {
      var v = RADC[c], com = c !== "C";
      cadre.querySelector("#gs-r-tete").innerHTML = com ?
        '<rect x="128" y="150" width="22" height="34" rx="6" fill="var(--accent)" stroke="var(--encre)" stroke-width="2"/><path d="M122 144a12 12 0 0 1 12-8M116 138a20 20 0 0 1 20-12" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' :
        '<rect x="128" y="150" width="22" height="34" rx="6" fill="var(--carte)" stroke="var(--encre)" stroke-width="2"/><path d="M133 160h12M133 168h12M133 176h12" stroke="var(--s-chaud)" stroke-width="2"/>';
      cadre.querySelector("#gs-r-vanne").innerHTML = '<circle cx="324" cy="214" r="10" fill="' + (com ? "var(--accent)" : "var(--carte)") + '" stroke="var(--encre)" stroke-width="2"/>';
      cadre.querySelector("#gs-r-sonde").style.display = com ? "" : "none";
      cadre.querySelector("#gs-r-t3").style.display = com ? "" : "none";
      cadre.querySelector("#gs-r-pres").style.display = c === "A" ? "" : "none";
      cadre.querySelector("#gs-r-t4").style.display = c === "A" ? "" : "none";
      cadre.querySelector("#gs-r-bus").style.display = com ? "" : "none";
      cadre.querySelector("#gs-r-t1").textContent = v[0];
      cadre.querySelector("#gs-r-t2").textContent = v[1];
      marquer(commandes, "c", c);
      dire(v[2], "norme", "NF EN ISO 52120-1, mars 2022, " + v[3] + ", bâtiments non résidentiels");
    }
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-c]"); if (b) choisir(b.getAttribute("data-c")); });
    choisir("C");
  });

  /* 7. Le décret : puissance, neuf ou existant, renouvellement */
  window.BIBLE_DESSINS.gtb_decret = monterCours(function (cadre, commandes, dire) {
    var X0 = 40, L = 480, PMAX = 600;
    function x(p) { return X0 + p / PMAX * L; }
    cadre.innerHTML = dessinSvg(230, "Échelle de puissance avec les seuils de 70 et 290 kW, et l'échéance qui en découle",
      '<rect x="' + X0 + '" y="70" width="' + (x(70) - X0) + '" height="20" fill="var(--s-paroi)"/>' +
      '<rect x="' + x(70) + '" y="70" width="' + (x(290) - x(70)) + '" height="20" fill="var(--b-expert)" fill-opacity=".55"/>' +
      '<rect x="' + x(290) + '" y="70" width="' + (X0 + L - x(290)) + '" height="20" fill="var(--danger)" fill-opacity=".55"/>' +
      '<path d="M' + x(70) + " 60V100M" + x(290) + ' 60V100" stroke="var(--encre)" stroke-width="2"/>' +
      tx(x(70), 52, "70 kW", "gc-b", "middle") + tx(x(290), 52, "290 kW", "gc-b", "middle") +
      tx(X0, 116, "0", "gc-p", "start") + tx(X0 + L, 116, "600 kW", "gc-p", "end") +
      '<path id="gs-d-curseur" d="" fill="var(--encre)"/>' +
      tx(280, 24, "", "gc-tt", "middle", "gs-d-p") +
      '<rect class="gc-fort" x="40" y="140" width="480" height="76" rx="10"/>' +
      tx(280, 172, "", "gc-g", "middle", "gs-d-date") + tx(280, 202, "", "gc-p", "middle", "gs-d-sous"));
    commandes.innerHTML =
      '<div class="gc-reglage"><label for="gs-d-r">Puissance</label><input id="gs-d-r" type="range" min="0" max="600" step="10" value="230"><b id="gs-d-v"></b></div>' +
      '<div class="gc-boutons"><button class="bouton" type="button" data-b="existant">Bâtiment existant</button><button class="bouton" type="button" data-b="neuf">Bâtiment neuf, permis récent</button>' +
      '<label class="gc-coche"><input type="checkbox" id="gs-d-ren"> chauffage ou climatisation renouvelé depuis le 9 avril 2023</label></div>';
    var r = commandes.querySelector("#gs-d-r"), ren = commandes.querySelector("#gs-d-ren"), bat = "existant";
    function maj() {
      var p = +r.value, date, sous, ref = CCH + "R. 175-2", s = "texte";
      commandes.querySelector("#gs-d-v").textContent = p + " kW";
      cadre.querySelector("#gs-d-curseur").setAttribute("d", "M" + x(p) + " 96l-8 14h16z");
      cadre.querySelector("#gs-d-p").textContent = "PUISSANCE NOMINALE UTILE : " + p + " KW";
      ren.disabled = bat === "neuf" || p <= 70;
      if (p <= 70) { date = "Pas d'obligation"; sous = "sous le seuil de 70 kW"; ref += ", I"; }
      else if (bat === "neuf") {
        date = "À la livraison"; sous = "permis déposé depuis le " + (p > 290 ? "22 juillet 2021" : "9 avril 2024") + ", tous systèmes reliés";
        ref += ", II, " + (p > 290 ? "1°" : "3°") + " ; dates du guide d'application, p. 4";
      } else if (p > 290) { date = "1er janvier 2025"; sous = "échéance passée pour l'existant de plus de 290 kW"; ref += ", II, 2°"; }
      else if (ren.checked) { date = "Dès le renouvellement"; sous = "renouvelé depuis le 9 avril 2023 : sans attendre 2030"; ref += ", II, 4°, en vigueur depuis le 9 avril 2023 (décret n° 2023-259)"; }
      else { date = "1er janvier 2030"; sous = "au plus tard, si rien n'est renouvelé depuis le 9 avril 2023"; ref += ", II, 4°"; }
      cadre.querySelector("#gs-d-date").textContent = date;
      cadre.querySelector("#gs-d-date").style.fill = date === "1er janvier 2025" ? "var(--danger)" : "";
      cadre.querySelector("#gs-d-sous").textContent = sous;
      marquer(commandes, "b", bat);
      dire(p <= 70 ? "Le décret ne s'applique qu'au-delà de 70 kW. Sur un réseau de chaleur, on lit la puissance de la sous-station." :
        "Hors étude montrant un retour sur investissement de plus de dix ans. Sur un réseau de chaleur, la puissance est celle de la sous-station.", s, ref);
    }
    r.addEventListener("input", maj); ren.addEventListener("change", maj);
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-b]"); if (b) { bat = b.getAttribute("data-b"); maj(); } });
    maj();
  });

  /* 8. La frise */
  window.BIBLE_DESSINS.gtb_frise = monterCours(function (cadre) {
    var X0 = 40, L = 480, A0 = 2020, A1 = 2031;
    function x(an) { return X0 + (an - A0) / (A1 - A0) * L; }
    var EV = [
      [2020.55, "juil. 2020", "décret BACS", 0], [2021.55, "22 juil. 2021", "neuf > 290 kW", 1], [2023.27, "9 avr. 2023", "renouvelé > 70 kW", 2],
      [2024.27, "9 avr. 2024", "neuf > 70 kW", 1], [2025.0, "1er janv. 2025", "existant > 290 kW", 2], [2025.98, "déc. 2025", "décret 2025-1343", 0],
      [2030.0, "1er janv. 2030", "existant > 70 kW", 2]
    ];
    var RANGS = [[26, 52], [184, 170], [72, 98], [230, 216]];   // haut, bas, haut décalé, bas décalé
    var ORDRE = [0, 1, 2, 3, 0, 1, 2];
    var s = '<path d="M' + X0 + " 130H" + (X0 + L) + '" stroke="var(--encre-2)" stroke-width="3"/>';
    for (var a = A0; a <= A1; a++) s += '<path d="M' + x(a) + " 124V136" + '" stroke="var(--encre-2)" stroke-width="2"/>' + (a % 5 === 0 ? tx(x(a), 152, a, "gc-p", "middle") : "");
    EV.forEach(function (e, i) {
      var r = RANGS[ORDRE[i]], haut = r[0] < 130, coul = e[3] === 2 ? "var(--danger)" : e[3] === 1 ? "var(--accent)" : "var(--discret)";
      s += '<circle cx="' + x(e[0]) + '" cy="130" r="6" fill="' + coul + '"/>' +
        '<path class="gc-rep" d="M' + x(e[0]) + " 130V" + r[1] + '"/>' +
        tx(x(e[0]), r[0], e[1], "gc-b", "middle") + tx(x(e[0]), r[0] + 20, e[2], "gc-p", "middle");
    });
    cadre.innerHTML = dessinSvg(264, "Frise des dates du décret BACS, de 2020 à 2030", s);
  });

  /* 9. Le VISA */
  window.BIBLE_DESSINS.gtb_visa = monterCours(function (cadre) {
    var L = ["classe visée et liste des fonctions", "fonctions écartées, avec motif", "comptage par zone, à l'heure", "protocole ouvert ou interface documentée", "analyse fonctionnelle au marché", "SSI à part, arrêt d'urgence indépendant"];
    var s = '<rect class="gc-boite" x="120" y="14" width="320" height="292" rx="6"/>' + tx(280, 44, "CCTP · GTB", "gc-tt", "middle");
    L.forEach(function (l, i) {
      var y = 76 + i * 38;
      s += '<rect x="140" y="' + (y - 16) + '" width="20" height="20" rx="4" fill="var(--accent)"/><path d="M144 ' + (y - 6) + "l5 5 8-10" + '" fill="none" stroke="#fff" stroke-width="2.5"/>' + tx(172, y, l, "gc-t");
    });
    cadre.innerHTML = dessinSvg(320, "Les six points à regarder au VISA d'une GTB", s);
  });

  /* 10. L'exemple */
  window.BIBLE_DESSINS.gtb_exemple = monterCours(function (cadre) {
    function ligne(n, y, q, r) {
      return '<circle cx="34" cy="' + y + '" r="16" fill="var(--carte)" stroke="var(--encre-2)" stroke-width="2"/>' + tx(34, y + 5, n, "gc-b", "middle") +
        tx(62, y + 5, q, "gc-t") + tx(530, y + 5, r, "gc-b", "end") +
        (n < 5 ? '<path class="gc-rep" d="M34 ' + (y + 16) + "V" + (y + 36) + '"/>' : "");
    }
    cadre.innerHTML = dessinSvg(330, "Les cinq questions de l'exemple et le système qui en sort",
      ligne(1, 30, "Tertiaire, sous-station de 230 kW ?", "décret applicable") + ligne(2, 82, "Échéance ?", "1er janv. 2030") +
      ligne(3, 134, "Classe exigée par le décret ?", "C suffit") + ligne(4, 186, "Classe B : sur chaque radiateur ?", "tête communicante") +
      ligne(5, 238, "Climatisation absente ?", "écartée par écrit") +
      '<rect x="20" y="272" width="520" height="48" rx="8" fill="var(--carte)" stroke="var(--accent)" stroke-width="3"/>' +
      tx(280, 302, "Classe B, chauffage et double flux, fonctions listées", "gc-b", "middle"));
  });

  /* pictogrammes des tuiles du cours, dessinés pour la bible */
  function ico(c) { return '<svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" fill="none" stroke="var(--encre-2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' + c + "</svg>"; }
  window.BIBLE_ICONES.gtb_bacs = ico('<rect x="8" y="10" width="48" height="32" rx="4"/><path d="M24 54h16M32 42v12"/><path stroke="var(--accent)" d="M14 34l8-8 8 5 10-12 8 6"/>');
  window.BIBLE_ICONES.gtb_gtb = ico('<path d="M10 56V22l22-12 22 12v34z"/><path d="M22 30h8v8h-8zM34 30h8v8h-8zM22 42h8v8h-8zM34 42h8v8h-8z"/><path stroke="var(--accent)" d="M30 34h4M30 46h4M26 38v4"/>');
  window.BIBLE_ICONES.gtb_egal = ico('<path d="M14 26h36M14 38h36" stroke="var(--accent)" stroke-width="4"/>');
  window.BIBLE_ICONES.gtb_gtc = ico('<circle cx="32" cy="32" r="8"/><circle cx="10" cy="14" r="5"/><circle cx="54" cy="14" r="5"/><circle cx="10" cy="50" r="5"/><circle cx="54" cy="50" r="5"/><path stroke="var(--accent)" d="M14 18l12 9M50 18l-12 9M14 46l12-9M50 46l-12-9"/>');
  window.BIBLE_ICONES.gtb_bus = ico('<path stroke="var(--accent)" stroke-dasharray="6 5" d="M6 32h52"/><rect x="10" y="12" width="12" height="12" rx="2"/><rect x="42" y="12" width="12" height="12" rx="2"/><rect x="26" y="40" width="12" height="12" rx="2"/><path d="M16 24v8M48 24v8M32 32v8"/>');
  window.BIBLE_ICONES.gtb_api = ico('<path d="M22 18L10 32l12 14M42 18l12 14-12 14"/><path stroke="var(--accent)" d="M36 14L28 50"/>');
  window.BIBLE_ICONES.gtb_prise = ico('<rect x="14" y="14" width="36" height="36" rx="8"/><path d="M26 28v8M38 28v8"/><path stroke="var(--accent)" d="M32 50v8"/>');
  window.BIBLE_ICONES.gtb_suivi = ico('<path d="M8 54h48M8 54V10"/><path stroke="var(--accent)" d="M12 44l10-10 8 6 10-14 10 8"/>');
  window.BIBLE_ICONES.gtb_ref = ico('<path d="M8 40h48" stroke-dasharray="5 5"/><path stroke="var(--accent)" d="M10 46l10-6 10 2 10-16 12 0"/><path stroke="var(--danger)" d="M44 14v10M44 30v1"/>');
  window.BIBLE_ICONES.gtb_arret = ico('<circle cx="32" cy="34" r="20"/><path stroke="var(--danger)" stroke-width="4" d="M32 8v24"/>');
  window.BIBLE_ICONES.gtb_cle = ico('<path d="M38 26a12 12 0 1 0-6 10l18 18 6-6-4-4 4-4-6-6"/><circle cx="26" cy="22" r="3"/>');
  window.BIBLE_ICONES.gtb_inspect = ico('<path d="M14 6h28l10 10v42H14z"/><path d="M42 6v10h10"/><path stroke="var(--accent)" d="M22 34l6 6 12-14"/>');
})();
