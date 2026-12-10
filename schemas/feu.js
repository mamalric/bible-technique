/* Schéma interactif : les bases du feu.
   Onglet réaction : composer une Euroclasse (A1 à F, s, d) et lire son équivalent M.
   Onglet résistance : un élément au four, minute par minute, avec ses critères R, E et I.
   Dessiné pour la bible d'après les textes (aucun dessin de fabricant repris). */

(function () {
  "use strict";
  window.BIBLE_SCHEMAS = window.BIBLE_SCHEMAS || {};

  var A02 = "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1";
  var N1 = "NF EN 13501-1, décembre 2018";
  var N2 = "NF EN 13501-2, mai 2023";
  var A26 = "arrêté du 22 mars 2026, annexe 2";

  /* équivalent M d'une Euroclasse (tableau IV-1, produits autres que sols) */
  function equivalentM(c, s, d) {
    if (c === "A1") return ["incombustible", "A1 est la seule classe dite incombustible."];
    if (c === "F") return ["aucun", "La classe F n'atteint aucune catégorie M."];
    if (c === "E") return d === "d2" ? ["aucun", "E-d2 est exclu de toutes les catégories M."] : ["M4", "E sans gouttes classées d2 répond au plus à M4."];
    if (d === "d2") return ["M4", "Avec d2, le produit ne répond qu'à M4."];
    if (c === "A2" && s === "s1" && d === "d0") return ["M0", "A2-s1,d0 : la seule combinaison qui vaut M0."];
    if (c === "A2" || c === "B") return ["M1", "A2 ou B, s1 à s3, d0 ou d1 (d1 seulement si le produit ne fond pas à l'essai)."];
    if (c === "C") return ["M2", "C, d0 ou d1 : M2 (M1 seulement pour une couche mince non substantielle)."];
    return ["M3", "D, d0 ou d1 : M3."];
  }
  var SENS = {
    A1: "rien à brûler", A2: "presque rien à brûler", B: "combustible, flamme très limitée", C: "combustible, flamme limitée",
    D: "combustible, flamme modérée", E: "combustible, résiste à une petite flamme", F: "n'atteint pas E",
    s1: "très peu de fumée", s2: "fumée limitée", s3: "fumée non limitée", d0: "aucune goutte enflammée", d1: "gouttes enflammées brèves", d2: "gouttes enflammées"
  };
  var HAUTEUR = { A1: 0, A2: 18, B: 40, C: 70, D: 110, E: 160, F: 220 };

  /* éléments de l'onglet résistance : durée tenue pour R, E, I (0 = non demandé) */
  var ELEMENTS = {
    poteau: { nom: "Poteau R 60", R: 60, E: 0, I: 0, ancien: "SF 1 h", role: "il porte" },
    porte: { nom: "Porte E 30", R: 0, E: 30, I: 0, ancien: "PF une demi-heure", role: "elle sépare sans isoler" },
    cloison: { nom: "Cloison EI 60", R: 0, E: 60, I: 60, ancien: "CF 1 h", role: "elle sépare et isole" },
    plancher: { nom: "Plancher REI 90", R: 90, E: 90, I: 90, ancien: "CF 1 h 30, porteur", role: "il porte, sépare et isole" }
  };

  var STYLE =
    ".fs-t{fill:var(--encre-2);font-size:14px;font-family:inherit}" +
    ".fs-b{fill:var(--encre);font-size:17px;font-weight:700;font-family:inherit}" +
    ".fs-g{fill:var(--encre);font-size:44px;font-weight:800;font-family:inherit}" +
    ".fs-tt{fill:var(--discret);font-size:12.5px;font-weight:700;letter-spacing:1.5px;font-family:inherit}" +
    ".fs-paroi{fill:var(--s-paroi);stroke:var(--encre-2);stroke-width:1.5}" +
    ".fs-carte{fill:var(--carte);stroke:var(--s-gaine-bord);stroke-width:1.5}" +
    ".fs-flamme{transform-box:fill-box;transform-origin:50% 100%;animation:fs-danse .5s ease-in-out infinite alternate}" +
    "@keyframes fs-danse{to{transform:scaleY(1.12) skewX(-4deg)}}" +
    ".fs-fumee{fill:var(--discret);opacity:.35;transition:all .4s}" +
    ".fs-goutte{fill:var(--s-chaud);animation:fs-chute 1.1s linear infinite}" +
    "@keyframes fs-chute{from{transform:translateY(0);opacity:1}to{transform:translateY(46px);opacity:0}}" +
    ".fs-elem{transition:transform .5s,fill .4s}" +
    ".fs-vert{fill:var(--ok)}.fs-rouge{fill:var(--danger)}.fs-gris{fill:var(--discret)}";

  function flamme(x, y, h) {
    if (!h) return "";
    var l = Math.max(10, h * 0.42);
    return '<g class="fs-flamme"><path fill="var(--danger)" d="M' + x + " " + y + "C" + (x - l) + " " + y + " " + (x - l) + " " + (y - h * 0.5) + " " + (x - l * 0.35) + " " + (y - h * 0.7) + "C" + (x - l * 0.2) + " " + (y - h * 0.45) + " " + x + " " + (y - h * 0.5) + " " + x + " " + (y - h) + "C" + (x + l * 0.4) + " " + (y - h * 0.6) + " " + (x + l) + " " + (y - h * 0.4) + " " + (x + l * 0.7) + " " + y + 'z"/>' +
      '<path fill="var(--s-chaud)" d="M' + x + " " + y + "C" + (x - l * 0.5) + " " + y + " " + (x - l * 0.4) + " " + (y - h * 0.35) + " " + x + " " + (y - h * 0.5) + "C" + (x + l * 0.4) + " " + (y - h * 0.3) + " " + (x + l * 0.5) + " " + y + " " + x + " " + y + 'z"/></g>';
  }

  window.BIBLE_SCHEMAS.feu = function (cadre, ctx) {
    cadre.innerHTML =
      '<div class="schema-onglets"><button class="bouton actif" type="button" data-onglet="reaction">Réaction au feu</button><button class="bouton" type="button" data-onglet="resistance">Résistance au feu</button></div>' +
      '<div class="schema-cadre"></div><div class="schema-commandes"></div><p class="schema-note"></p>';
    var zone = cadre.querySelector(".schema-cadre"), commandes = cadre.querySelector(".schema-commandes"), note = cadre.querySelector(".schema-note");
    function dire(t, s, ref) { note.innerHTML = t + " " + ctx.badge(s, ref); }

    /* ---------- réaction ---------- */
    var cl = "B", fu = "s2", go = "d0";
    function reaction() {
      zone.innerHTML = '<svg viewBox="0 0 900 400" role="img" aria-label="Essai de réaction au feu d\'un panneau : hauteur de flamme, fumée et gouttes selon la classe, et équivalent M">' +
        "<style>" + STYLE + "</style>" +
        '<text class="fs-tt" x="210" y="30" text-anchor="middle">LE PRODUIT À L\'ESSAI</text>' +
        '<rect class="fs-paroi" x="120" y="60" width="40" height="300"/>' +
        '<rect id="fr-panneau" x="160" y="60" width="150" height="300" fill="var(--carte)" stroke="var(--s-gaine-bord)" stroke-width="2"/>' +
        '<rect x="140" y="360" width="200" height="12" fill="var(--encre-2)"/>' +
        '<g id="fr-fumee"></g><g id="fr-flamme"></g><g id="fr-gouttes"></g>' +
        '<rect x="170" y="340" width="40" height="16" rx="3" fill="var(--encre)"/><text class="fs-t" x="190" y="392" text-anchor="middle">brûleur</text>' +
        '<text class="fs-tt" x="640" y="30" text-anchor="middle">SON CLASSEMENT</text>' +
        '<rect class="fs-carte" x="440" y="46" width="400" height="96" rx="12"/>' +
        '<text class="fs-g" x="640" y="110" text-anchor="middle" id="fr-code"></text>' +
        '<text class="fs-t" x="460" y="178" id="fr-l1"></text><text class="fs-t" x="460" y="206" id="fr-l2"></text><text class="fs-t" x="460" y="234" id="fr-l3"></text>' +
        '<rect class="fs-carte" x="440" y="262" width="400" height="96" rx="12" id="fr-mcadre"/>' +
        '<text class="fs-tt" x="640" y="290" text-anchor="middle">ÉQUIVALENT DANS L\'ANCIEN CLASSEMENT</text>' +
        '<text class="fs-g" x="640" y="342" text-anchor="middle" id="fr-m"></text>' +
        "</svg>";
      commandes.innerHTML = '<div class="schema-onglets" style="margin:0">' + ["A1", "A2", "B", "C", "D", "E", "F"].map(function (c) { return '<button class="bouton" type="button" data-c="' + c + '">' + c + "</button>"; }).join("") + "</div>" +
        '<div class="schema-onglets" style="margin:0">' + ["s1", "s2", "s3"].map(function (c) { return '<button class="bouton" type="button" data-s="' + c + '">' + c + "</button>"; }).join("") +
        ["d0", "d1", "d2"].map(function (c) { return '<button class="bouton" type="button" data-d="' + c + '">' + c + "</button>"; }).join("") + "</div>";
      majReaction();
    }
    function majReaction() {
      var avecS = ["A2", "B", "C", "D"].indexOf(cl) >= 0, avecD = avecS || cl === "E";
      if (cl === "E" && go !== "d2") go = "";
      if (avecS && !go) go = "d0";
      var code = cl + (avecS ? "-" + fu + "," + go : (cl === "E" && go === "d2" ? "-d2" : ""));
      var m = equivalentM(cl, fu, go);
      var q = function (id) { return zone.querySelector("#" + id); };
      q("fr-code").textContent = code;
      q("fr-l1").textContent = cl + " : " + SENS[cl];
      q("fr-l2").textContent = avecS ? fu + " : " + SENS[fu] : "fumée : sans objet pour " + cl;
      q("fr-l3").textContent = avecS || (cl === "E" && go === "d2") ? go + " : " + SENS[go] : (cl === "E" ? "gouttes : sans classement" : "gouttes : sans objet pour " + cl);
      q("fr-m").textContent = m[0];
      q("fr-m").style.fill = m[0] === "aucun" ? "var(--danger)" : m[0] === "M0" || m[0] === "incombustible" ? "var(--ok)" : "";
      q("fr-flamme").innerHTML = flamme(190, 340, HAUTEUR[cl]);
      var f = avecS ? { s1: 0, s2: 1, s3: 2 }[fu] : (cl === "A1" ? -1 : 1);
      q("fr-fumee").innerHTML = f < 0 ? "" : [0, 1, 2].slice(0, f + 1).map(function (k) { return '<ellipse class="fs-fumee" cx="' + (200 + k * 34) + '" cy="' + Math.max(44, 290 - HAUTEUR[cl] - k * 45) + '" rx="' + (30 + k * 14) + '" ry="' + (18 + k * 8) + '"/>'; }).join("");
      var n = go === "d2" ? 4 : go === "d1" ? 2 : 0;
      q("fr-gouttes").innerHTML = [0, 1, 2, 3].slice(0, n).map(function (k) { return '<circle class="fs-goutte" cx="' + (215 + k * 22) + '" cy="' + (300 - k * 8) + '" r="4" style="animation-delay:' + (k * 0.25) + 's"/>'; }).join("");
      Array.prototype.forEach.call(commandes.querySelectorAll("button[data-c]"), function (b) { b.classList.toggle("actif", b.getAttribute("data-c") === cl); });
      Array.prototype.forEach.call(commandes.querySelectorAll("button[data-s]"), function (b) { b.classList.toggle("actif", avecS && b.getAttribute("data-s") === fu); b.disabled = !avecS; });
      Array.prototype.forEach.call(commandes.querySelectorAll("button[data-d]"), function (b) {
        var v = b.getAttribute("data-d");
        b.classList.toggle("actif", avecD && v === go);
        b.disabled = !avecD || (cl === "E" && v !== "d2");
      });
      dire(m[1] + (cl === "E" ? " Pour E, un clic sur d2 ajoute ou retire le d2." : ""), "texte", A02 + " ; " + N1 + ", § 11");
    }

    /* ---------- résistance ---------- */
    var el = "cloison", t = 0;
    function resistance() {
      zone.innerHTML = '<svg viewBox="0 0 900 400" role="img" aria-label="Un élément de construction dans un four d\'essai : selon le temps écoulé, il porte encore ou non, laisse passer les flammes ou la chaleur">' +
        "<style>" + STYLE + "</style>" +
        '<text class="fs-tt" x="190" y="30" text-anchor="middle">CÔTÉ FEU, LE FOUR</text><text class="fs-tt" x="560" y="30" text-anchor="middle">CÔTÉ PROTÉGÉ</text>' +
        '<rect x="30" y="50" width="330" height="310" fill="var(--danger)" fill-opacity=".10"/>' +
        flamme(110, 350, 120) + flamme(190, 350, 160) + flamme(270, 350, 110) +
        '<path id="fx-charge" d="M410 40V70M400 58l10 14 10-14" stroke="var(--encre)" stroke-width="4" fill="none"/>' +
        '<g id="fx-elem" class="fs-elem" style="transform-origin:400px 360px"><rect id="fx-mur" x="370" y="74" width="60" height="286" fill="var(--s-paroi)" stroke="var(--encre-2)" stroke-width="2"/>' +
        '<rect id="fx-chaud" x="428" y="74" width="8" height="286" fill="var(--s-chaud)" opacity="0"/></g>' +
        '<g id="fx-fuite" opacity="0"><path d="M398 190l6 14-6 14 6 14" stroke="var(--encre)" stroke-width="3" fill="none"/>' + flamme(470, 236, 60) + "</g>" +
        '<rect x="440" y="372" width="420" height="1" fill="none"/>' +
        '<text class="fs-b" x="660" y="74" text-anchor="middle" id="fx-nom"></text>' +
        '<text class="fs-g" x="660" y="132" text-anchor="middle" id="fx-temps"></text>' +
        ["R", "E", "I"].map(function (k, i) {
          var y = 170 + i * 58;
          return '<rect class="fs-carte" x="480" y="' + y + '" width="380" height="46" rx="10"/>' +
            '<text class="fs-b" x="500" y="' + (y + 30) + '">' + k + "</text>" +
            '<text class="fs-t" x="530" y="' + (y + 29) + '">' + { R: "porte sa charge", E: "arrête flammes et gaz chauds", I: "arrête la chaleur" }[k] + "</text>" +
            '<circle cx="836" cy="' + (y + 23) + '" r="11" id="fx-' + k + '" class="fs-gris"/>';
        }).join("") +
        '<text class="fs-t" x="660" y="364" text-anchor="middle" id="fx-ancien"></text>' +
        "</svg>";
      commandes.innerHTML = '<div class="schema-onglets" style="margin:0">' + Object.keys(ELEMENTS).map(function (k) { return '<button class="bouton" type="button" data-el="' + k + '">' + ELEMENTS[k].nom + "</button>"; }).join("") + "</div>" +
        '<label style="display:flex;gap:12px;align-items:center;width:100%;font-weight:600">Temps de feu <input type="range" min="0" max="120" step="5" value="' + t + '" id="fx-t" style="flex:1"></label>';
      commandes.querySelector("#fx-t").addEventListener("input", function (e) { t = +e.target.value; majResistance(); });
      majResistance();
    }
    function majResistance() {
      var E = ELEMENTS[el], q = function (id) { return zone.querySelector("#" + id); };
      var perdu = { R: E.R && t > E.R, E: E.E && t > E.E, I: E.I && t > E.I };
      ["R", "E", "I"].forEach(function (k) { q("fx-" + k).setAttribute("class", !E[k] ? "fs-gris" : perdu[k] ? "fs-rouge" : "fs-vert"); });
      q("fx-nom").textContent = E.nom + " : " + E.role;
      q("fx-temps").textContent = t + " min";
      q("fx-elem").style.transform = perdu.R ? "rotate(-8deg)" : "";
      q("fx-mur").setAttribute("fill", perdu.R ? "var(--danger)" : "var(--s-paroi)");
      q("fx-charge").style.display = E.R ? "" : "none";
      q("fx-fuite").setAttribute("opacity", perdu.E || (!E.E && t > 0 && E.R && perdu.R) ? 1 : 0);
      q("fx-chaud").setAttribute("opacity", perdu.I || (!E.I && t > 0) ? (perdu.I ? 1 : 0.5) : 0);
      q("fx-ancien").textContent = "Dans l'ancien langage : " + E.ancien;
      Array.prototype.forEach.call(commandes.querySelectorAll("button[data-el]"), function (b) { b.classList.toggle("actif", b.getAttribute("data-el") === el); });
      var fin = Math.max(E.R, E.E, E.I);
      if (t === 0) dire("Le four suit la courbe température/temps normalisée, la même pour tous. Faire avancer le temps : chaque critère demandé doit tenir au moins la durée du classement.", "norme", N2 + ", § 4.2");
      else if (t <= fin) dire("À " + t + " min, " + E.nom + " remplit encore ses critères. Les critères non demandés (gris) ne sont pas vérifiés : " + (E.R && E.I ? "ici les trois sont demandés." : !E.I ? "sans I, la face protégée peut chauffer." : "sans R, elle n'a rien à porter."), "norme", N2 + ", § 5.2");
      else dire("Au-delà de " + fin + " min, plus rien n'est garanti : le chiffre est la durée prouvée à l'essai. " + E.nom.split(" ")[1] + " " + fin + " correspond à " + E.ancien + ".", "texte", A26 + ", § 1.1, § 2.1 et § 3.1");
    }

    commandes.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.getAttribute("data-c")) { cl = b.getAttribute("data-c"); majReaction(); }
      else if (b.getAttribute("data-s")) { fu = b.getAttribute("data-s"); majReaction(); }
      else if (b.getAttribute("data-d")) { var v = b.getAttribute("data-d"); go = cl === "E" ? (go === "d2" ? "" : "d2") : v; majReaction(); }
      else if (b.getAttribute("data-el")) { el = b.getAttribute("data-el"); majResistance(); }
    });
    cadre.querySelector(".schema-onglets").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-onglet]"); if (!b) return;
      Array.prototype.forEach.call(cadre.querySelectorAll("[data-onglet]"), function (x) { x.classList.toggle("actif", x === b); });
      if (b.getAttribute("data-onglet") === "reaction") reaction(); else resistance();
    });
    reaction();
  };

  /* ---------- dessins du cours (donnees/fiches/bases-feu.js) ---------- */
  window.BIBLE_DESSINS = window.BIBLE_DESSINS || {};

  var STYLE_COURS =
    ".fc-t{fill:var(--encre-2);font-size:16px;font-family:inherit}" +
    ".fc-b{fill:var(--encre);font-size:17px;font-weight:700;font-family:inherit}" +
    ".fc-p{fill:var(--discret);font-size:14.5px;font-family:inherit}" +
    ".fc-tt{fill:var(--discret);font-size:12.5px;font-weight:700;letter-spacing:1.5px;font-family:inherit}" +
    ".fc-g{fill:var(--encre);font-size:30px;font-weight:800;font-family:inherit}" +
    ".fc-code{fill:var(--encre);font-size:34px;font-weight:800;font-family:inherit}" +
    ".fc-boite{fill:var(--carte);stroke:var(--s-gaine-bord);stroke-width:2}" +
    ".fc-fort{fill:var(--carte);stroke:var(--accent);stroke-width:3}" +
    ".fc-paroi{fill:var(--s-paroi);stroke:var(--encre-2);stroke-width:1.5}" +
    ".fc-rep{stroke:var(--discret);stroke-width:1.3;fill:none}" +
    ".fc-flamme{transform-box:fill-box;transform-origin:50% 100%;animation:fs-danse .5s ease-in-out infinite alternate}" +
    "@keyframes fs-danse{to{transform:scaleY(1.12) skewX(-4deg)}}" +
    ".fc-boutons{display:flex;gap:8px;flex-wrap:wrap;align-items:center;width:100%}" +
    ".fc-reglage{display:grid;grid-template-columns:auto 1fr auto;gap:8px 12px;align-items:center;width:100%}" +
    ".fc-reglage label{font-weight:600;font-size:15px}.fc-reglage input[type=range]{width:100%}" +
    "@media (max-width:600px){.fc-reglage{grid-template-columns:1fr}}";

  function fcStyle() {
    if (document.getElementById("fc-style")) return;
    var s = document.createElement("style");
    s.id = "fc-style"; s.textContent = STYLE_COURS;
    document.head.appendChild(s);
  }
  function dessinSvg(h, aria, c) { return '<svg viewBox="0 0 560 ' + h + '" role="img" aria-label="' + aria + '">' + c + "</svg>"; }
  function tx(x, y, s, cls, ancre, id) {
    return '<text class="' + (cls || "fc-t") + '" x="' + x + '" y="' + y + '"' + (ancre ? ' text-anchor="' + ancre + '"' : "") + (id ? ' id="' + id + '"' : "") + ">" + s + "</text>";
  }
  function petiteFlamme(x, y, e) {
    return '<g transform="translate(' + x + " " + y + ") scale(" + (e || 1) + ')"><g class="fc-flamme"><path fill="var(--danger)" d="M0 0C-16 0-20-16-12-28C-10-20-6-18-4-20C-8-32-2-44 6-50C4-38 14-32 16-20C18-8 12 0 0 0z"/><path fill="var(--s-chaud)" d="M0 0C-8 0-10-8-6-14C-4-10 0-10 0-14C4-10 8-6 6-2C5 0 3 0 0 0z"/></g></g>';
  }
  function monterCours(fn) {
    return function (el, ctx) {
      fcStyle();
      el.innerHTML = '<div class="schema-cadre"></div><div class="schema-commandes"></div><p class="schema-note"></p>';
      var note = el.querySelector(".schema-note"), cmd = el.querySelector(".schema-commandes");
      fn(el.querySelector(".schema-cadre"), cmd, function (texte, s, ref) { note.innerHTML = texte + " " + ctx.badge(s, ref); });
      if (!cmd.children.length) cmd.parentNode.removeChild(cmd);
      if (!note.textContent) note.parentNode.removeChild(note);
    };
  }
  function boutonsChoix(commandes, liste, attr) {
    commandes.innerHTML = '<div class="fc-boutons">' + liste.map(function (x) { return '<button class="bouton" type="button" data-' + attr + '="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>";
  }
  function marquer(commandes, attr, val) {
    Array.prototype.forEach.call(commandes.querySelectorAll("button[data-" + attr + "]"), function (b) { b.classList.toggle("actif", b.getAttribute("data-" + attr) === val); });
  }
  function decoder(h, aria, morceaux) {
    var s = "";
    morceaux.forEach(function (m) {
      s += tx(m[0], 54, m[1], "fc-code", "middle") + '<path class="fc-rep" d="M' + m[0] + " 64V" + m[2] + '"/>' + tx(m[4] ? m[0] - 7 : m[0] + 7, m[2], m[3], "fc-t", m[4] ? "end" : "start");
    });
    return dessinSvg(h, aria, s);
  }

  var CO = "arrêté du 25 juin 1980, article ";

  /* 1. Réaction ou résistance */
  window.BIBLE_DESSINS.feu_deux = monterCours(function (cadre, commandes, dire) {
    cadre.innerHTML = dessinSvg(290, "Un local en feu : à gauche le revêtement du mur brûle, c'est la réaction ; à droite la cloison retient le feu, c'est la résistance",
      '<rect x="20" y="30" width="520" height="230" fill="var(--s-gaine)" stroke="var(--s-gaine-bord)" stroke-width="2"/>' +
      '<rect x="20" y="252" width="520" height="8" fill="var(--encre-2)"/>' +
      '<rect id="fd-rev" x="24" y="40" width="22" height="212" fill="var(--s-chaud)" fill-opacity=".5"/>' +
      petiteFlamme(150, 250, 1.6) + petiteFlamme(190, 250, 1.1) +
      '<rect id="fd-mur" class="fc-paroi" x="330" y="30" width="34" height="222"/>' +
      tx(450, 140, "à l'abri", "fc-b", "middle") +
      tx(280, 22, "", "fc-tt", "middle", "fd-titre") +
      '<g id="fd-r1">' + petiteFlamme(40, 160, 0.9) + petiteFlamme(36, 110, 0.7) + "</g>" +
      '<g id="fd-r2"><circle cx="347" cy="100" r="22" fill="var(--carte)" stroke="var(--accent)" stroke-width="3"/><path d="M347 86v14l10 6" stroke="var(--encre)" stroke-width="3" fill="none"/></g>' +
      tx(280, 284, "", "fc-b", "middle", "fd-legende"));
    boutonsChoix(commandes, [["reac", "La réaction"], ["resi", "La résistance"]], "m");
    function choisir(m) {
      var reac = m === "reac";
      cadre.querySelector("#fd-r1").style.display = reac ? "" : "none";
      cadre.querySelector("#fd-r2").style.display = reac ? "none" : "";
      cadre.querySelector("#fd-rev").setAttribute("stroke", reac ? "var(--danger)" : "none");
      cadre.querySelector("#fd-mur").setAttribute("stroke", reac ? "var(--encre-2)" : "var(--accent)");
      cadre.querySelector("#fd-mur").setAttribute("stroke-width", reac ? "1.5" : "4");
      cadre.querySelector("#fd-titre").textContent = reac ? "RÉACTION : LE REVÊTEMENT NOURRIT-IL LE FEU ?" : "RÉSISTANCE : COMBIEN DE TEMPS LA CLOISON TIENT-ELLE ?";
      cadre.querySelector("#fd-legende").textContent = reac ? "une question de matériau : M0, A2-s1,d0" : "une question d'ouvrage et de durée : CF 1 h, EI 60";
      marquer(commandes, "m", m);
      if (reac) dire("La réaction dit comment le produit participe au départ et à la propagation du feu et des fumées dans le local.", "texte", "arrêté du 21 novembre 2002 modifié, annexe 1");
      else dire("La résistance dit pendant combien de temps l'élément garde sa fonction.", "texte", "arrêté du 22 mars 2026, article 4");
    }
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-m]"); if (b) choisir(b.getAttribute("data-m")); });
    choisir("reac");
  });

  /* 2. L'échelle M */
  window.BIBLE_DESSINS.feu_m = monterCours(function (cadre) {
    var s = tx(280, 24, "DU MEILLEUR AU MOINS BON", "fc-tt", "middle");
    ["M0", "M1", "M2", "M3", "M4"].forEach(function (m, i) {
      var x = 30 + i * 104;
      s += '<rect class="fc-boite" x="' + x + '" y="150" width="90" height="56" rx="8"/>' + tx(x + 45, 186, m, "fc-g", "middle") +
        (i ? petiteFlamme(x + 45, 144, 0.35 + i * 0.28) : tx(x + 45, 138, "presque rien", "fc-p", "middle"));
    });
    s += '<path d="M40 230H520M508 222l12 8-12 8" stroke="var(--discret)" stroke-width="2" fill="none"/>' + tx(280, 256, "de plus en plus de matière qui brûle et qui propage", "fc-p", "middle");
    cadre.innerHTML = dessinSvg(270, "L'échelle française de réaction au feu, de M0 à M4", s);
  });

  /* 3. Décoder une Euroclasse */
  window.BIBLE_DESSINS.feu_euro = monterCours(function (cadre) {
    cadre.innerHTML = decoder(250, "Le classement B-s2,d0 décodé : la lettre, la fumée, les gouttes",
      [[150, "B", 112, "B : combustible, flamme très limitée"], [290, "-s2", 160, "s2 : fumée limitée", true], [410, ",d0", 206, "d0 : aucune goutte enflammée", true]]) ;
  });

  /* 4. La correspondance */
  window.BIBLE_DESSINS.feu_table = monterCours(function (cadre) {
    var L = [["Incombustible", "A1", "var(--ok)"], ["M0", "A2-s1,d0", "var(--ok)"], ["M1", "A2 ou B, s1 à s3, d0 ou d1", "var(--accent)"], ["M2", "C, d0 ou d1", "var(--b-expert)"], ["M3", "D, d0 ou d1", "var(--s-chaud)"], ["M4", "tout sauf E-d2 et F", "var(--danger)"]];
    var s = tx(120, 24, "ANCIEN", "fc-tt", "middle") + tx(380, 24, "EUROCLASSES", "fc-tt", "middle");
    L.forEach(function (l, i) {
      var y = 36 + i * 44;
      s += '<rect x="20" y="' + y + '" width="200" height="36" rx="6" fill="' + l[2] + '" fill-opacity=".22" stroke="' + l[2] + '" stroke-width="2"/>' + tx(120, y + 24, l[0], "fc-b", "middle") +
        '<path d="M224 ' + (y + 18) + "H250M242 " + (y + 12) + "l8 6-8 6" + '" stroke="var(--discret)" stroke-width="2" fill="none"/>' +
        '<rect class="fc-boite" x="256" y="' + y + '" width="284" height="36" rx="6"/>' + tx(398, y + 24, l[1], "fc-t", "middle");
    });
    cadre.innerHTML = dessinSvg(310, "Correspondance entre les catégories M et les Euroclasses", s);
  });

  /* 5. M0 n'est pas incombustible */
  window.BIBLE_DESSINS.feu_m0 = monterCours(function (cadre) {
    function bocal(x, titre, plein, l1, l2) {
      return '<rect class="fc-boite" x="' + x + '" y="60" width="200" height="150" rx="14"/>' +
        '<rect x="' + (x + 8) + '" y="' + (202 - plein) + '" width="184" height="' + plein + '" rx="6" fill="var(--s-chaud)" fill-opacity=".75"/>' +
        tx(x + 100, 44, titre, "fc-g", "middle") + tx(x + 100, 238, l1, "fc-t", "middle") + tx(x + 100, 262, l2, "fc-p", "middle");
    }
    cadre.innerHTML = dessinSvg(280, "Comparaison de A1, incombustible, et de A2-s1,d0, qui vaut M0 : A2 contient un peu plus de matière qui brûle",
      bocal(40, "A1", 14, "incombustible", "2 MJ/kg au plus") + bocal(320, "A2-s1,d0", 22, "= M0", "3 MJ/kg au plus, s1, d0") +
      tx(280, 140, "≠", "fc-code", "middle"));
  });

  /* 6. SF, PF, CF */
  var TROIS = {
    SF: ["Stable au feu : l'élément continue de porter.", ["R"]],
    PF: ["Pare-flammes : il porte s'il doit porter, et arrête flammes et gaz chauds.", ["R", "E"]],
    CF: ["Coupe-feu : il arrête aussi la chaleur, pour ne pas enflammer l'autre côté.", ["R", "E", "I"]]
  };
  window.BIBLE_DESSINS.feu_trois = monterCours(function (cadre, commandes, dire) {
    cadre.innerHTML = dessinSvg(280, "Une paroi entre un local en feu et un local protégé : ce que demandent SF, PF et CF",
      '<rect x="20" y="40" width="250" height="210" fill="var(--danger)" fill-opacity=".1"/>' + petiteFlamme(100, 248, 1.6) + petiteFlamme(170, 248, 1.2) +
      '<rect class="fc-paroi" x="270" y="40" width="40" height="210"/>' +
      '<g id="ft-R"><path d="M290 8V36M280 24l10 12 10-12" stroke="var(--encre)" stroke-width="4" fill="none"/>' + tx(306, 24, "porter", "fc-b") + "</g>" +
      '<g id="ft-E"><path d="M310 130h50M350 120l12 10-12 10" stroke="var(--danger)" stroke-width="4" fill="none"/><path d="M380 116l20 28M400 116l-20 28" stroke="var(--danger)" stroke-width="4"/>' + tx(420, 136, "flammes", "fc-b") + "</g>" +
      '<g id="ft-I"><path d="M310 200h50M350 190l12 10-12 10" stroke="var(--s-chaud)" stroke-width="4" fill="none"/><path d="M380 186l20 28M400 186l-20 28" stroke="var(--s-chaud)" stroke-width="4"/>' + tx(420, 206, "chaleur", "fc-b") + "</g>" +
      tx(145, 30, "local en feu", "fc-p", "middle") + tx(460, 268, "local protégé", "fc-p", "middle"));
    boutonsChoix(commandes, [["SF", "SF"], ["PF", "PF"], ["CF", "CF"]], "k");
    function choisir(k) {
      ["R", "E", "I"].forEach(function (c) { cadre.querySelector("#ft-" + c).style.opacity = TROIS[k][1].indexOf(c) >= 0 ? 1 : 0.15; });
      marquer(commandes, "k", k);
      dire(TROIS[k][0], "texte", "arrêté du 22 mars 2026, annexe 2, préambule");
    }
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) choisir(b.getAttribute("data-k")); });
    choisir("SF");
  });

  /* 7. REI 90 */
  window.BIBLE_DESSINS.feu_lettres = monterCours(function (cadre) {
    cadre.innerHTML = decoder(240, "Le classement REI 90 décodé : capacité portante, étanchéité, isolation, durée",
      [[60, "R", 220, "R : il porte"], [96, "E", 180, "E : étanche aux flammes"], [132, "I", 140, "I : isole de la chaleur"], [200, "90", 100, "90 minutes, soit CF 1 h 30"]]);
  });

  /* 8. Les durées */
  window.BIBLE_DESSINS.feu_durees = monterCours(function (cadre) {
    var D = [[15, "un quart d'heure"], [30, "une demi-heure"], [60, "1 h"], [90, "1 h 30"], [120, "2 h"]];
    var s = tx(280, 22, "DURÉE DE CLASSEMENT, EN MINUTES", "fc-tt", "middle");
    D.forEach(function (d, i) {
      var y = 40 + i * 46, l = d[0] * 3.2;
      s += '<rect x="80" y="' + y + '" width="' + l + '" height="30" rx="6" fill="var(--accent)" fill-opacity="' + (0.35 + i * 0.15) + '"/>' +
        tx(70, y + 21, d[0], "fc-b", "end") + tx(90 + l, y + 21, d[1], "fc-t");
    });
    cadre.innerHTML = dessinSvg(280, "Les durées de résistance au feu les plus courantes, de 15 à 120 minutes", s);
  });

  /* 9. Les planchers */
  var H86 = "arrêté du 31 janvier 1986 modifié, article 6";
  var PL = {
    h1: ["Maison, 1re famille", 1, "CF ¼ h", "plancher haut du sous-sol", "En 1re famille, seul le plancher haut du sous-sol est visé : coupe-feu un quart d'heure.", H86],
    h2: ["Collectif, 2e famille", 4, "CF ½ h", "soit REI 30", "Planchers coupe-feu une demi-heure, soit REI 30.", H86],
    h3: ["Logements, 3e famille", 8, "CF 1 h", "soit REI 60", "Planchers coupe-feu 1 h, soit REI 60.", H86],
    h4: ["Logements, 4e famille", 14, "CF 1 h 30", "soit REI 90", "Planchers coupe-feu 1 h 30, soit REI 90.", H86],
    e1: ["ERP à 8 m au plus", 3, "CF ½ h", "CF 1 h en 1re catégorie", "Planchers coupe-feu une demi-heure, 1 h en 1re catégorie.", CO + "CO 12"],
    e2: ["ERP de 8 à 28 m", 7, "CF 1 h", "CF 1 h 30 en 1re catégorie", "Planchers coupe-feu 1 h, 1 h 30 en 1re catégorie.", CO + "CO 12"],
    t: ["Travail, au-delà de 8 m", 5, "CF 1 h", "et structure SF 1 h", "Au-delà de 8 m : planchers coupe-feu 1 h, structure stable au feu 1 h.", "code du travail, article R. 4216-24"],
    igh: ["IGH", 18, "R 120", "SF 2 h, planchers compris", "Toute la structure, planchers compris, est stable au feu 2 h, soit R 120.", "arrêté du 30 décembre 2011, article GH 9"]
  };
  window.BIBLE_DESSINS.feu_planchers = monterCours(function (cadre, commandes, dire) {
    cadre.innerHTML = dessinSvg(300, "Un bâtiment dont la hauteur varie, et le degré de résistance au feu de ses planchers",
      '<path d="M20 270H540" stroke="var(--encre-2)" stroke-width="3"/><g id="fp-bat"></g>' +
      '<rect class="fc-fort" x="300" y="80" width="240" height="110" rx="12"/>' +
      tx(420, 112, "", "fc-b", "middle", "fp-nom") + tx(420, 152, "", "fc-g", "middle", "fp-deg") + tx(420, 178, "", "fc-p", "middle", "fp-sous"));
    boutonsChoix(commandes, Object.keys(PL).map(function (k) { return [k, PL[k][0]]; }), "k");
    function choisir(k) {
      var v = PL[k], n = v[1], h = Math.min(240, 16 + n * 12.5), s = '<rect x="60" y="' + (270 - h) + '" width="180" height="' + h + '" fill="var(--s-gaine)" stroke="var(--s-gaine-bord)" stroke-width="2"/>';
      for (var i = 1; i < n; i++) s += '<rect x="60" y="' + (270 - i * h / n - 2) + '" width="180" height="4" fill="var(--accent)"/>';
      if (n === 1) s += '<rect x="60" y="262" width="180" height="4" fill="var(--accent)"/>';
      cadre.querySelector("#fp-bat").innerHTML = s;
      cadre.querySelector("#fp-nom").textContent = v[0];
      cadre.querySelector("#fp-deg").textContent = v[2];
      cadre.querySelector("#fp-sous").textContent = v[3];
      marquer(commandes, "k", k);
      dire(v[4], "texte", v[5]);
    }
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) choisir(b.getAttribute("data-k")); });
    choisir("e2");
  });

  /* 10. Les isolants de la CVC */
  var ISO = {
    gaine: ["Conduit de ventilation", "conduit M0 ou A2-s1,d0", "isolant extérieur M1 ou B-s3,d0, intérieur M0", "Le conduit est M0 ou A2-s1,d0. Isolé sur place : M0 ou A2-s1,d0, ou M1 ou B-s3,d0 placé à l'extérieur, et seulement sur un conduit en acier.", CO + "CH 32, § 1"],
    chauffage: ["Tuyau de chauffage", "tube métallique, ou M1 ou B-s3,d0", "calorifuge M1 ou CL-s3,d0 en zone publique", "Calorifuge M1 ou CL-s3,d0 dans les locaux et dégagements ouverts au public, M3 ou DL-s3,d0 ailleurs.", CO + "CH 25, § 3"],
    ecs: ["Tuyau d'eau chaude", "", "calorifuge M1 ou CL-s3,d0 en zone publique", "Même règle pour l'eau chaude sanitaire : M1 ou CL-s3,d0 en zone publique, M3 ou DL-s3,d0 ailleurs.", CO + "CH 27"]
  };
  window.BIBLE_DESSINS.feu_isolants = monterCours(function (cadre, commandes, dire) {
    cadre.innerHTML = dessinSvg(260, "Un réseau de la CVC en coupe avec son isolant, et la classe de réaction exigée en ERP",
      '<g id="fi-dessin"></g>' + tx(280, 214, "", "fc-b", "middle", "fi-l1") + tx(280, 240, "", "fc-p", "middle", "fi-l2"));
    boutonsChoix(commandes, Object.keys(ISO).map(function (k) { return [k, ISO[k][0]]; }), "k");
    function choisir(k) {
      var v = ISO[k], d;
      if (k === "gaine") d = '<rect x="60" y="60" width="440" height="100" fill="var(--s-chaud)" fill-opacity=".35" stroke="var(--s-chaud)" stroke-width="2"/><rect x="60" y="80" width="440" height="60" fill="var(--s-gaine)" stroke="var(--encre-2)" stroke-width="3"/>' + tx(280, 116, "conduit en acier", "fc-t", "middle") + tx(280, 52, "isolant à l'extérieur", "fc-p", "middle");
      else d = '<rect x="60" y="70" width="440" height="80" rx="40" fill="var(--s-chaud)" fill-opacity=".35" stroke="var(--s-chaud)" stroke-width="2"/><rect x="60" y="96" width="440" height="28" rx="14" fill="var(--s-gaine)" stroke="var(--encre-2)" stroke-width="3"/>' + tx(280, 116, k === "ecs" ? "eau chaude sanitaire" : "eau de chauffage", "fc-t", "middle") + tx(280, 60, "calorifuge", "fc-p", "middle");
      cadre.querySelector("#fi-dessin").innerHTML = d;
      cadre.querySelector("#fi-l1").textContent = v[2];
      cadre.querySelector("#fi-l2").textContent = v[1];
      marquer(commandes, "k", k);
      dire(v[3], "texte", v[4]);
    }
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) choisir(b.getAttribute("data-k")); });
    choisir("gaine");
  });

  /* 11. Les traversées de plancher en ERP */
  var TUBES = { eau: "Eau sous pression", metal: "Évacuation en fonte", pvc: "Évacuation PVC NF Me", pp: "Évacuation en PP", vmc: "Conduit de ventilation" };
  window.BIBLE_DESSINS.feu_traversee = monterCours(function (cadre, commandes, dire) {
    cadre.innerHTML = dessinSvg(280, "Un tube traverse un plancher : selon sa nature et son diamètre, rien n'est exigé, ou il faut un pare-flammes, un collier, une gaine ou un clapet",
      '<rect class="fc-paroi" x="20" y="120" width="520" height="40"/>' + tx(530, 112, "plancher", "fc-p", "end") +
      '<g id="fx-tube"></g><g id="fx-collier"></g>' +
      '<rect class="fc-fort" x="300" y="186" width="240" height="78" rx="10"/>' + tx(420, 218, "", "fc-b", "middle", "fx-r1") + tx(420, 246, "", "fc-p", "middle", "fx-r2"));
    commandes.innerHTML = '<div class="fc-boutons">' + Object.keys(TUBES).map(function (k) { return '<button class="bouton" type="button" data-k="' + k + '">' + TUBES[k] + "</button>"; }).join("") + "</div>" +
      '<div class="fc-reglage"><label for="fx-d">Diamètre</label><input id="fx-d" type="range" min="25" max="400" step="5" value="100"><b id="fx-dv"></b></div>';
    var type = "pvc", r = commandes.querySelector("#fx-d");
    function maj() {
      var d = +r.value, l = Math.max(10, d * 0.32), x = 160 - l / 2, res, sous, ref = CO + "CO 31", collier = false;
      commandes.querySelector("#fx-dv").textContent = d + " mm";
      cadre.querySelector("#fx-tube").innerHTML = '<rect x="' + x + '" y="20" width="' + l + '" height="250" fill="' + (type === "metal" ? "var(--encre-2)" : type === "vmc" ? "var(--s-gaine)" : "var(--carte)") + '" stroke="var(--encre)" stroke-width="2"/>';
      if (type === "vmc") { res = "clapet coupe-feu"; sous = "quelle que soit la section"; ref = CO + "CH 32, § 5"; }
      else if (type === "eau") { res = "rien d'exigé"; sous = "quel que soit le diamètre"; ref += ", § 2"; }
      else if (d <= 75) { res = "rien d'exigé"; sous = "75 mm au plus"; ref += ", § 2"; }
      else if (d > 315) { res = "gaine ou obturateur"; sous = "au-delà de 315 mm"; ref += ", § 4"; collier = true; }
      else if (type === "metal") { res = "PF 30 min acquis"; sous = "fusion au-delà de 850 °C"; ref += ", § 3"; }
      else if (type === "pvc" && d <= 125) { res = "PF 30 min acquis"; sous = "PVC NF Me, 125 mm au plus"; ref += ", § 3 et § 8"; }
      else { res = "collier ou gaine"; sous = "PF 30 min, preuve par PV"; ref += ", § 1, § 3 et § 4"; collier = true; }
      cadre.querySelector("#fx-collier").innerHTML = collier ? '<rect x="' + (x - 12) + '" y="160" width="' + (l + 24) + '" height="16" rx="4" fill="var(--b-expert)" stroke="var(--encre)" stroke-width="2"/>' : "";
      cadre.querySelector("#fx-r1").textContent = res;
      cadre.querySelector("#fx-r2").textContent = sous;
      marquer(commandes, "k", type);
      dire(type === "vmc" ? "Pour un conduit de ventilation, la règle est celle du clapet coupe-feu : voir sa fiche." : "Traversée d'un plancher d'ERP entre niveaux : " + res + ", " + sous + ".", "texte", ref);
    }
    r.addEventListener("input", maj);
    commandes.addEventListener("click", function (e) { var b = e.target.closest("button[data-k]"); if (b) { type = b.getAttribute("data-k"); maj(); } });
    maj();
  });

  /* 12. L'exemple */
  window.BIBLE_DESSINS.feu_exemple = monterCours(function (cadre) {
    function ligne(n, y, q, r) {
      return '<circle cx="34" cy="' + y + '" r="16" fill="var(--carte)" stroke="var(--encre-2)" stroke-width="2"/>' + tx(34, y + 5, n, "fc-b", "middle") +
        tx(62, y + 5, q, "fc-t") + tx(530, y + 5, r, "fc-b", "end") + (n < 5 ? '<path class="fc-rep" d="M34 ' + (y + 16) + "V" + (y + 36) + '"/>' : "");
    }
    cadre.innerHTML = dessinSvg(330, "Les cinq réponses de l'exemple",
      ligne(1, 30, "Plancher d'ERP, 3e catégorie, 12 m", "REI 60") + ligne(2, 82, "Gaine de ventilation", "clapet EI 60 S") +
      ligne(3, 134, "Chauffage en acier, 54 mm", "rien d'exigé") + ligne(4, 186, "Descente PVC NF Me, 100 mm", "PF 30 acquis") +
      ligne(5, 238, "Preuves", "DoP ou PV valide") +
      '<rect x="20" y="272" width="520" height="48" rx="8" fill="var(--carte)" stroke="var(--accent)" stroke-width="3"/>' +
      tx(280, 302, "Un degré pour la paroi, une réponse par traversée", "fc-b", "middle"));
  });
})();
