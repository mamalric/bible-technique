/* Schéma interactif : module de régulation de débit, en coupe dans un conduit rond.
   Deux types : à membrane, à clapet et ressort. Un curseur règle la pression, le débit reste constant dans la plage.
   Dessiné pour la bible d'après le principe (aucun dessin de fabricant repris). */

(function () {
  "use strict";
  window.BIBLE_SCHEMAS = window.BIBLE_SCHEMAS || {};

  var TYPES = {
    membrane: { mini: 50, maxi: 200, nom: "membrane", ref: "documentation d'un fabricant de modules à membrane, p. 4 et p. 5" },
    clapet: { mini: 30, maxi: 300, nom: "clapet", ref: "documentation d'un fabricant de modules à clapet, p. 3" }
  };
  var CONSIGNE = 60, PMAX = 350;

  var STYLE =
    ".mr-t{fill:var(--encre-2);font-size:15px;font-family:inherit}" +
    ".mr-tt{fill:var(--discret);font-size:13px;font-weight:700;letter-spacing:1.5px;font-family:inherit}" +
    ".mr-g{fill:var(--encre);font-size:34px;font-weight:800;font-family:inherit}" +
    ".mr-air{fill:none;stroke:var(--s-air);stroke-width:3.5;stroke-linecap:round;stroke-dasharray:14 18;animation:mr-flux 1s linear infinite}" +
    "@keyframes mr-flux{to{stroke-dashoffset:-32}}" +
    ".mr-gaine{fill:var(--s-gaine);stroke:var(--s-gaine-bord);stroke-width:2}" +
    ".mr-corps{fill:none;stroke:var(--encre);stroke-width:4}" +
    ".mr-plein{fill:var(--encre-2)}" +
    ".mr-membrane{fill:var(--carte);stroke:var(--encre);stroke-width:2.5}" +
    ".mr-lame{stroke:var(--encre);stroke-width:6;stroke-linecap:round}" +
    ".mr-ressort{fill:none;stroke:var(--accent);stroke-width:2.5;stroke-linejoin:round}" +
    ".mr-rep{stroke:var(--discret);stroke-width:1.3}" +
    ".mr-sym{fill:none;stroke:var(--encre);stroke-width:2}" +
    ".mr-carte{fill:var(--carte);stroke:var(--s-gaine-bord);stroke-width:1.5}";

  var SVG =
    '<svg viewBox="0 0 900 400" role="img" aria-label="Coupe d\'un conduit rond avec un module de régulation de débit">' +
    "<style>" + STYLE + "</style>" +
    '<text class="mr-tt" x="330" y="40" text-anchor="middle">COUPE DU CONDUIT</text>' +
    '<rect class="mr-gaine" x="30" y="80" width="600" height="150"/>' +
    '<path class="mr-air" d="M44 108H616"/><path class="mr-air" d="M44 202H250"/><path class="mr-air" id="mr-aval" d="M420 155H616"/>' +
    '<path class="mr-air" d="M44 155H250"/>' +
    '<path d="M606 143l14 12-14 12" fill="none" stroke="var(--s-air)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<rect class="mr-corps" x="260" y="82" width="150" height="146" rx="5"/>' +

    /* à membrane */
    '<g id="mr-m">' +
    '<path class="mr-membrane" id="mr-mb" d=""/>' +
    '<circle cx="272" cy="155" r="5" class="mr-plein"/><path d="M272 155H398" stroke="var(--encre-2)" stroke-width="2"/>' +
    '<path class="mr-rep" d="M370 140L452 58"/><text class="mr-t" x="458" y="60">membrane en silicone</text>' +
    "</g>" +

    /* à clapet et ressort */
    '<g id="mr-c">' +
    '<rect class="mr-plein" x="262" y="188" width="146" height="38" rx="3"/>' +
    '<polyline class="mr-ressort" id="mr-rs" points=""/>' +
    '<line class="mr-lame" id="mr-lm" x1="272" y1="184" x2="398" y2="180"/>' +
    '<circle cx="272" cy="184" r="6" fill="var(--carte)" stroke="var(--encre)" stroke-width="2.5"/>' +
    '<path class="mr-rep" d="M360 150L452 58"/><text class="mr-t" x="458" y="60">clapet</text>' +
    '<path class="mr-rep" d="M345 190L452 252"/><text class="mr-t" x="458" y="257">ressort</text>' +
    "</g>" +

    /* débit */
    '<rect class="mr-carte" x="660" y="40" width="210" height="110" rx="12"/>' +
    '<text class="mr-tt" x="765" y="66" text-anchor="middle">DÉBIT QUI PASSE</text>' +
    '<text class="mr-g" id="mr-q" x="765" y="112" text-anchor="middle"></text>' +
    '<text class="mr-t" id="mr-qt" x="765" y="136" text-anchor="middle"></text>' +

    /* symbole de plan */
    '<rect class="mr-carte" x="660" y="170" width="210" height="110" rx="12"/>' +
    '<text class="mr-tt" x="765" y="196" text-anchor="middle">SUR LE PLAN</text>' +
    '<path class="mr-sym" d="M684 215H846M684 261H846"/>' +
    '<g id="mr-sm"><path class="mr-sym" d="M737 215V261M793 215V261M737 215Q783 238 737 261M793 215Q747 238 793 261"/></g>' +
    '<g id="mr-sc"><path class="mr-sym" d="M737 215V261M793 215V261M744 255L786 221"/><circle cx="765" cy="238" r="5" fill="var(--encre)"/></g>' +

    /* échelle de pression */
    '<text class="mr-tt" x="30" y="312">PRESSION AU DROIT DU MODULE</text>' +
    '<rect x="30" y="330" width="840" height="14" rx="7" fill="var(--s-gaine)" stroke="var(--s-gaine-bord)"/>' +
    '<rect id="mr-plage" y="330" height="14" rx="7" fill="var(--ok)"/>' +
    '<circle id="mr-rond" cy="337" r="11" fill="var(--carte)" stroke="var(--encre)" stroke-width="3"/>' +
    '<text class="mr-t" id="mr-mini" y="368" text-anchor="middle"></text>' +
    '<text class="mr-t" id="mr-maxi" y="368" text-anchor="middle"></text>' +
    '<text class="mr-t" x="30" y="392">0 Pa</text><text class="mr-t" x="870" y="392" text-anchor="end">' + PMAX + " Pa</text>" +
    "</svg>";

  window.BIBLE_SCHEMAS["module-regulation"] = function (cadre, ctx) {
    cadre.innerHTML =
      '<div class="schema-onglets">' +
      '<button class="bouton actif" type="button" data-type="membrane">À membrane</button>' +
      '<button class="bouton" type="button" data-type="clapet">À clapet et ressort</button></div>' +
      '<div class="schema-cadre">' + SVG + "</div>" +
      '<div class="schema-commandes"><label for="mr-p" style="font-weight:600">Pression</label>' +
      '<input id="mr-p" type="range" min="10" max="' + PMAX + '" step="5" value="100" style="flex:1;min-width:180px">' +
      '<output id="mr-p-v" style="font-weight:700;min-width:66px"></output><span class="schema-etat"></span></div>' +
      '<p class="schema-note"></p>';

    var svg = cadre.querySelector("svg"), curseur = cadre.querySelector("#mr-p");
    var note = cadre.querySelector(".schema-note"), etat = cadre.querySelector(".schema-etat");
    var type = "membrane";
    function el(id) { return svg.querySelector("#" + id); }
    function x(p) { return 30 + 840 * p / PMAX; }

    function maj() {
      var t = TYPES[type], p = +curseur.value;
      /* ouverture de l'organe : grand ouvert sous la plage, de plus en plus fermé ensuite */
      var k = Math.max(0, Math.min(1, (p - t.mini) / (PMAX - t.mini)));
      var h = 14 + 52 * k;
      el("mr-mb").setAttribute("d", "M272 155C300 " + (155 - h * 1.3) + " 370 " + (155 - h * 1.3) + " 398 155C370 " +
        (155 + h * 1.3) + " 300 " + (155 + h * 1.3) + " 272 155Z");
      var a = (2 + 36 * k) * Math.PI / 180;
      var bx = 272 + 128 * Math.cos(a), by = 184 - 128 * Math.sin(a);
      el("mr-lm").setAttribute("x2", bx); el("mr-lm").setAttribute("y2", by);
      var mx = 345, my = 184 - 73 * Math.tan(a), pts = [];
      for (var i = 0; i <= 8; i++) pts.push((mx + (i === 0 || i === 8 ? 0 : (i % 2 ? -8 : 8))) + "," + (188 - (188 - my) * i / 8));
      el("mr-rs").setAttribute("points", pts.join(" "));

      var q, qt, classe, texte, source = "fabricant", ref = t.ref;
      if (p < t.mini) {
        q = Math.round(CONSIGNE * Math.sqrt(p / t.mini)) + " m³/h"; qt = "il en manque"; classe = "ferme";
        texte = "Sous " + t.mini + " Pa, le module est grand ouvert et ne peut rien faire de plus : le débit manque.";
        source = "verifier"; ref = "";
      } else if (p <= t.maxi) {
        q = CONSIGNE + " m³/h"; qt = "le débit réglé"; classe = "ouvert";
        texte = type === "membrane"
          ? "Quand la pression monte, la membrane gonfle et rétrécit le passage : le débit ne bouge pas."
          : "Quand la pression monte, le clapet se relève contre son ressort et rétrécit le passage : le débit ne bouge pas.";
      } else {
        q = "?"; qt = "non garanti"; classe = "ferme";
        texte = "Au-delà de " + t.maxi + " Pa, le fabricant ne garantit plus le débit, et le bruit monte.";
        source = "verifier"; ref = "";
      }
      el("mr-q").textContent = q; el("mr-qt").textContent = qt;
      el("mr-aval").style.opacity = p < t.mini ? .5 : 1;
      el("mr-plage").setAttribute("x", x(t.mini)); el("mr-plage").setAttribute("width", x(t.maxi) - x(t.mini));
      el("mr-rond").setAttribute("cx", x(p));
      el("mr-mini").setAttribute("x", x(t.mini)); el("mr-mini").textContent = t.mini + " Pa";
      el("mr-maxi").setAttribute("x", x(t.maxi)); el("mr-maxi").textContent = t.maxi + " Pa";
      cadre.querySelector("#mr-p-v").textContent = p + " Pa";
      etat.className = "schema-etat " + classe;
      etat.textContent = classe === "ouvert" ? "Dans la plage : il régule" : "Hors plage";
      note.innerHTML = texte + " " + ctx.badge(source, ref);
    }

    function choisir() {
      el("mr-m").style.display = el("mr-sm").style.display = type === "membrane" ? "" : "none";
      el("mr-c").style.display = el("mr-sc").style.display = type === "clapet" ? "" : "none";
      maj();
    }

    curseur.addEventListener("input", maj);
    cadre.querySelector(".schema-onglets").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      type = b.getAttribute("data-type");
      Array.prototype.forEach.call(cadre.querySelectorAll(".schema-onglets .bouton"), function (y) { y.classList.toggle("actif", y === b); });
      choisir();
    });
    choisir();
  };
})();
