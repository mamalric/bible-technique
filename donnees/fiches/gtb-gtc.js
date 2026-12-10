/* Fiche : GTB, GTC et décret BACS.
   Chaque affirmation : { t: texte, s: type de source (voir registre.js), ref: référence }.
   "comme" et "retenir" ne portent pas de badge : "comme" est une image sans chiffre ni règle, "retenir" redit une ligne badgée de l'étape.
   Textes lus en décembre 2026 : code de la construction et de l'habitation, articles R. 175-1 à R. 175-6 (version en vigueur au 2 décembre 2026,
   R. 175-2 modifié par le décret n° 2025-1343 du 26 décembre 2025, et sa rédaction du 1er juillet 2021 au 9 avril 2023) et L. 175-2 ; guide d'application du décret BACS, version 2, janvier 2026 ;
   arrêté du 25 juin 1980, article CH 34.
   NF EN ISO 52120-1 de mars 2022 (tableaux 5, 6 et A.5), NF S 61-932 de décembre 2024 et NF EN ISO 14644-4 de 2023 lues sous la licence
   du bureau d'études, reformulées, jamais recopiées. L'arrêté du 7 avril 2023 n'a pas été lu directement : il est connu par le guide.
   Site public : aucun nom d'affaire, de client, d'entreprise ni de personne. */

window.BIBLE_FICHE = {
  id: "gtb-gtc",
  titre: "GTB, GTC et décret BACS",
  soustitre: "Le système qui mesure, commande et surveille le chauffage, la ventilation et le reste du bâtiment : les mots justes, les trois étages d'une installation, les classes A à D et ce qu'impose le décret BACS.",
  schema: "gtb",

  cours: {
    intro: "Aucun prérequis. On part d'un chauffage qui tourne pour rien, on démêle les sigles, on monte les trois étages d'une installation, puis on lit les classes A à D et le décret BACS, en douze étapes. Si les mots régulation ou débit restent flous, voir d'abord <a href=\"fiche.html?f=bases-ventilation\">les bases de la ventilation</a>.",
    parties: [
      { titre: "Les mots", chapitres: [
        { id: "piloter", titre: "Pourquoi piloter un bâtiment", dessin: "gtb_semaine",
          intro: "Un immeuble de bureaux est vide la nuit et le week-end. Basculer entre les deux semaines, et regarder ce que fait le chauffage.",
          lignes: [
            { t: "Le texte parle de <b>système d'automatisation et de contrôle</b> du bâtiment : des produits, des logiciels et de l'ingénierie qui font marcher les installations de façon efficace et sûre, par des commandes automatiques, tout en facilitant leur conduite à la main.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-1, 5°" },
            { t: "Le but : baisser les consommations d'énergie en gardant le confort et la santé des occupants.", s: "expert", ref: "guide d'application du décret BACS, version 2, janvier 2026, préface, p. 3" },
            { t: "Exemple de réglage : 19 °C au plus en chauffage quand les bureaux sont occupés, une température plus basse quand ils sont vides, moins de ventilation sans personne, l'éclairage qui s'éteint seul.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 5.2, p. 22" },
            { t: "Le réglage décide de tout : un système mal paramétré ne fait presque pas d'économies.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 5.2, p. 22" }
          ],
          comme: "Un thermostat programmable de maison, à l'échelle d'un immeuble entier, avec un tableau de bord pour celui qui l'exploite.",
          retenir: "Piloter, c'est chauffer, ventiler et éclairer seulement quand il le faut, et le prouver par la mesure." },

        { id: "mots", titre: "BACS, GTB, GTC : trois sigles", dessin: "gtb_mots",
          intro: "Trois sigles circulent sur les chantiers. Voici ce que disent les textes, et ce qu'ils ne disent pas.",
          tuiles: [
            { ico: "gtb_bacs", titre: "BACS", t: "Le mot du décret et de la norme : système d'automatisation et de contrôle (ou de régulation) du bâtiment, en anglais building automation and control system.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-1, 5° ; NF EN ISO 52120-1, mars 2022, § 3.3" },
            { ico: "gtb_gtb", titre: "GTB", t: "Gestion technique du bâtiment. Pour la norme, c'est l'exploitation et la gestion du bâtiment par des liens entre les différents lots : chauffage, ventilation, éclairage, stores, comptage.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 3.13" },
            { ico: "gtb_egal", titre: "BACS = GTB", t: "Le guide du ministère dit qu'un BACS correspond à un système de gestion technique du bâtiment.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1, p. 5" },
            { ico: "gtb_gtc", titre: "GTC", t: "Gestion technique centralisée. Aucun des textes lus ne la définit. Une norme de 2023 écrit d'ailleurs \"GTB ou GTC\" pour désigner la même chose.", s: "norme", ref: "NF EN ISO 14644-4, 2023, § 6.1 et § 7.3 ; NF S 61-932, décembre 2024, § 4.2, qui cite les deux sigles" }
          ],
          lignes: [
            { t: "Dans l'usage, on entend souvent GTC pour la supervision d'un seul lot, le chauffage ou la ventilation, et GTB pour la supervision de tout le bâtiment, tous lots réunis. C'est un usage de chantier : aucun texte lu ne le fixe.", s: "verifier" },
            { t: "La norme permet de décrire ce qu'on veut sans dépendre du mot : soit une classe, A, B, C ou D, soit la liste des fonctions cochées dans son tableau 6.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6 a)" }
          ],
          comme: "Voiture, automobile, véhicule : trois mots pour la même chose. Pour l'acheter, on regarde la fiche technique, pas le mot.",
          retenir: "BACS est le mot des textes, GTB et GTC ceux du chantier. Ce qui compte : la classe visée et la liste des fonctions." },

        { id: "abus", titre: "Ce qu'on appelle à tort GTB", dessin: "gtb_tri",
          intro: "Six choses qu'on présente parfois comme une GTB. Cliquer sur chacune pour voir ce qu'elle est vraiment.",
          lignes: [
            { t: "Un régulateur de chaufferie seul n'enregistre rien par zone ni par heure : il ne remplit pas les fonctions qu'exige le décret.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 1°" },
            { t: "Des compteurs seuls mesurent sans agir : le système exigé doit aussi ajuster les installations.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 1°" },
            { t: "Un logiciel de fabricant qui ne parle qu'à ses propres machines n'est pas interopérable, comme l'exige le décret.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 3°" },
            { t: "Le système de sécurité incendie (SSI) n'en fait jamais partie : il est indépendant de la GTB et de la GTC. Il peut seulement leur envoyer ses états.", s: "norme", ref: "NF S 61-932, décembre 2024, § 4.2" }
          ],
          comme: "Un compteur de vitesse n'est pas un régulateur de vitesse, et un régulateur de vitesse n'est pas un pilote automatique.",
          retenir: "Régulateur, compteurs, logiciel fermé, alarme par SMS : ce sont des morceaux. La GTB les relie et garde les données." }
      ] },

      { titre: "Comment c'est fait", chapitres: [
        { id: "niveaux", titre: "Trois étages : terrain, automates, supervision", dessin: "gtb_niveaux",
          intro: "Cliquer sur un étage pour voir ce qu'il contient.",
          lignes: [
            { t: "<b>Le terrain</b> : les capteurs, détecteurs et compteurs qui mesurent (température, présence, CO2), et les actionneurs qui agissent (moteurs de vannes, de registres, de stores, relais).", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.1, p. 6" },
            { t: "<b>Les automates</b> : régulateurs, automates et unités locales qui lisent les mesures et commandent les équipements tout seuls, sans personne.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.1, p. 6 et 7" },
            { t: "<b>La supervision</b>, ou gestion technique : elle transmet, traite et présente les données à ceux qui exploitent le bâtiment, et programme les scénarios.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.1, p. 7" },
            { t: "Les étages se parlent par un réseau numérique, qu'on appelle le bus.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.1, p. 7" },
            { t: "La qualité des mesures fait la qualité de la régulation, et le choix des vannes et registres aussi.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.1, p. 6" },
            { t: "Si la supervision s'arrête, les installations doivent continuer à marcher seules, et on doit pouvoir les arrêter à la main.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 4° ; guide d'application, p. 10" }
          ],
          comme: "Un corps humain : les capteurs sont les sens, les automates les réflexes, la supervision le cerveau qui fixe les règles. Endormi, le cerveau n'empêche pas de respirer.",
          retenir: "Terrain pour mesurer et agir, automates pour réguler, supervision pour voir et régler. Sans supervision, tout continue." },

        { id: "bus", titre: "Se parler : bus, protocoles, passerelles",
          intro: "Un capteur d'une marque, un automate d'une autre, un logiciel d'une troisième : il faut une langue commune.",
          tuiles: [
            { ico: "gtb_bus", titre: "Protocole normalisé", t: "Une langue publique et normalisée : BACnet, LonWorks, KNX sont cités par le guide.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.2 D, p. 9" },
            { ico: "gtb_api", titre: "API et passerelles", t: "Une interface de programmation propre à un produit, ou une passerelle qui traduit d'un protocole à l'autre.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.2 D, p. 9" },
            { ico: "gtb_prise", titre: "Ouvert pour plus tard", t: "Le système doit être configuré pour qu'on puisse y brancher plus tard n'importe quel équipement ou capteur, sans restriction d'accès.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.2 D, p. 9" }
          ],
          lignes: [
            { t: "Le décret exige que le système soit interopérable avec les installations du bâtiment.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 3°" },
            { t: "Interopérable veut dire capable de communiquer et d'agir avec d'autres produits ou systèmes, dans le respect de la sécurité. Le guide précise qu'on exige le minimum : pouvoir communiquer.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-1, 7° ; guide d'application, p. 9 et 10" }
          ],
          comme: "Des prises électriques au même standard : on branche n'importe quel appareil sans changer l'installation.",
          retenir: "Un protocole ouvert ou une interface documentée, pour pouvoir raccorder demain ce qu'on n'a pas prévu aujourd'hui." }
      ] },

      { titre: "Les classes A à D", chapitres: [
        { id: "classes", titre: "Quatre classes, de D à A", dessin: "gtb_classes",
          intro: "La norme NF EN ISO 52120-1 range un système selon ses fonctions. Cliquer sur une classe.",
          lignes: [
            { t: "<b>D</b> : fonctions inefficaces. Un bâtiment qui en est équipé doit être remis à niveau, un bâtiment neuf ne doit pas être construit ainsi.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.5" },
            { t: "<b>C</b> : fonctions standards, la classe de référence. C'est la classe minimale quand rien d'autre n'est demandé.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.5 et § 5.6 b)" },
            { t: "<b>B</b> : fonctions avancées. En plus de la classe C, l'automatisation du bâtiment, et des régulateurs de pièce qui communiquent avec elle.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.5" },
            { t: "<b>A</b> : haute performance. En plus de la classe B, la gestion technique du bâtiment, et des régulateurs de pièce qui commandent selon les besoins : occupation, qualité de l'air.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.5" },
            { t: "Pour le guide du ministère, un système de classe C est réputé répondre à toutes les exigences du décret.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 1.3, p. 10" },
            { t: "Cette norme de mars 2022 remplace la NF EN 15232-1 d'août 2017.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, statut" }
          ],
          calcul: [
            { q: "Bureaux, chauffage : 100 MWh par an en classe C. Combien en classe B ?", op: "100 × 0,79 =", res: "79 MWh", t: "0,79 est le facteur de la classe B pour le chauffage des bureaux, la classe C valant 1.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau A.5" },
            { q: "Et en classe D ?", op: "100 × 1,44 =", res: "144 MWh", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau A.5" }
          ],
          comme: "L'étiquette énergie d'un appareil ménager, mais pour l'intelligence du pilotage plutôt que pour l'appareil.",
          retenir: "D à remettre à niveau, C la référence, B communicante, A pilotée selon les besoins. En bureaux, B chauffe environ un cinquième de moins que C." },

        { id: "fonctions", titre: "Une classe, c'est une liste de fonctions", dessin: "gtb_radiateur",
          intro: "La classe ne se décrète pas : elle se lit fonction par fonction. Choisir une classe et regarder le radiateur.",
          lignes: [
            { t: "Le tableau 6 de la norme liste les fonctions (régulation de l'émission, de l'eau, des pompes, de la ventilation, détection des défauts, comptes rendus...). Chacune a plusieurs niveaux, et chaque classe exige un niveau minimal.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6 et tableau 6" },
            { t: "Régulation de l'émission de chaleur, en non résidentiel : classe C, régulation par pièce ; classe B, régulation modulante par pièce qui communique ; classe A, la même avec détection de présence.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau 6, fonction 1.1" },
            { t: "Équilibrage du réseau de chauffage, en non résidentiel : classe C, réglage fixe de chaque émetteur et réglage automatique par groupe ; classes B et A, réglage automatique de chaque émetteur.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau 6, fonction 1.4.a" },
            { t: "Défauts : classe C, les alarmes remontent à un endroit central ; classes B et A, avec en plus une aide au diagnostic.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau 6, fonction 7.3" },
            { t: "Consommations : classe C, on affiche les valeurs mesurées ; classe B, on suit leurs tendances ; classe A, on évalue la performance.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau 6, fonction 7.4" },
            { t: "Une fonction sans objet ne compte pas : pas de climatisation, pas de régulation de climatisation à fournir. De même pour un usage qui pèse moins de 5 % environ de la consommation du bâtiment.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6" }
          ],
          comme: "Un permis de conduire par catégories : avoir le B ne dit rien de la moto. Ici, chaque fonction a sa catégorie.",
          retenir: "Viser une classe, c'est viser un niveau pour chaque fonction. En B, chaque radiateur communique." }
      ] },

      { titre: "Le décret BACS", chapitres: [
        { id: "qui", titre: "Qui est concerné ?", dessin: "gtb_decret",
          intro: "Régler la puissance et la situation du bâtiment : le schéma dit si un système est exigé, et pour quand.",
          lignes: [
            { t: "Sont visés les bâtiments tertiaires, marchands ou non, dont le système de chauffage ou de climatisation, avec ou sans ventilation, dépasse <b>70 kW</b> de puissance nominale utile.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I" },
            { t: "L'obligation pèse sur le ou les propriétaires des systèmes de chauffage ou de climatisation.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I" },
            { t: "Bâtiment raccordé à un réseau de chaleur ou de froid : on prend la puissance de la station d'échange, la sous-station.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I" },
            { t: "Si la sous-station appartient au gestionnaire du réseau, c'est le propriétaire de l'installation intérieure qui porte l'obligation.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 2.1 A, p. 13" },
            { t: "Puissance nominale utile : la puissance garantie par le constructeur. Plusieurs chaudières dans un même local s'additionnent, plusieurs machines thermodynamiques aussi.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 2.1 A, p. 13, d'après le code de l'environnement, articles R. 224-20 et R. 224-42" }
          ],
          comme: "Un péage qui ne s'applique qu'au-delà d'un certain gabarit : sous 70 kW, on passe sans payer.",
          retenir: "Tertiaire, chauffage ou climatisation de plus de 70 kW : un BACS est dû. Sur un réseau de chaleur, on lit la sous-station." },

        { id: "quand", titre: "Les dates", dessin: "gtb_frise",
          lignes: [
            { t: "Bâtiment existant de plus de 290 kW : au plus tard le <b>1er janvier 2025</b>.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 2°" },
            { t: "Bâtiment existant de plus de 70 kW : dès que le système de chauffage ou de climatisation est renouvelé, pour un renouvellement fait <b>depuis le 9 avril 2023</b>, et au plus tard le <b>1er janvier 2030</b>.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 4°, dans sa rédaction issue du décret n° 2023-259 du 7 avril 2023, en vigueur depuis le 9 avril 2023, puis modifiée par le décret n° 2025-1343 du 26 décembre 2025" },
            { t: "Un renouvellement fait avant le 9 avril 2023 ne déclenche rien entre 70 et 290 kW : la rédaction alors en vigueur ne visait que les bâtiments de plus de 290 kW. L'échéance reste le 1er janvier 2030.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 2°, dans sa rédaction en vigueur du 1er juillet 2021 au 9 avril 2023 (seuil de 290 kW) ; date d'entrée en vigueur du décret n° 2023-259 : guide d'application du décret BACS, janvier 2026, p. 3 et 4" },
            { t: "Bâtiment neuf : au-delà de 290 kW si le permis a été déposé à partir du 22 juillet 2021, au-delà de 70 kW s'il a été déposé à partir du 9 avril 2024. Tous les systèmes techniques y sont alors reliés.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 1° et 3° ; dates données par le guide d'application, p. 4" },
            { t: "Dans l'existant, on relie les systèmes de chauffage ou de climatisation au-delà du seuil, plus les autres systèmes techniques (ventilation, eau chaude, éclairage, production d'électricité) dont le raccordement se rembourse en moins de dix ans, aides déduites.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 2° et 4°, et R. 175-1, 4°" },
            { t: "Seule échappatoire : une étude du propriétaire montrant que le système ne se rembourse pas en dix ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II" },
            { t: "Cette étude suit une méthode fixée par arrêté : deux devis au moins, le moins cher retenu, et un gain pris à 15 % des consommations ou tiré d'un audit.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 2.1 B, p. 14 et 15, d'après l'arrêté du 7 avril 2023" }
          ],
          calcul: [
            { q: "Bureaux raccordés à un réseau de chaleur, sous-station de 230 kW, rien de renouvelé : quelle échéance ?", op: "70 kW < 230 kW ≤ 290 kW, existant, pas de renouvellement :", res: "1er janvier 2030", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I et II, 4°" },
            { q: "Et si le système de chauffage est renouvelé en 2027 ?", op: "renouvelé après le 9 avril 2023, avant 2030 :", res: "dès le renouvellement", t: "Le renouvellement déclenche l'obligation avant l'échéance de 2030.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 4°, en vigueur depuis le 9 avril 2023" },
            { q: "Et s'il a été renouvelé en 2022 ?", op: "avant le 9 avril 2023, la règle ne visait que plus de 290 kW :", res: "1er janvier 2030", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 2°, dans sa rédaction en vigueur du 1er juillet 2021 au 9 avril 2023 (seuil de 290 kW) ; date d'entrée en vigueur du décret n° 2023-259 : guide d'application du décret BACS, janvier 2026, p. 3 et 4" }
          ],
          comme: "Un contrôle technique de voiture : une date limite pour tous, avancée si l'on change le moteur.",
          retenir: "Plus de 290 kW : c'était le 1er janvier 2025. Plus de 70 kW : au renouvellement s'il a lieu depuis le 9 avril 2023, et au plus tard le 1er janvier 2030." },

        { id: "quoi", titre: "Ce que doit faire le système",
          intro: "Le décret ne demande pas une classe : il demande quatre fonctions, puis un entretien et une inspection.",
          tuiles: [
            { ico: "gtb_suivi", titre: "Suivre", t: "Suivre, enregistrer et analyser en continu, par zone d'usage homogène et à l'heure, la production et la consommation d'énergie, et ajuster les installations. Données gardées au mois pendant cinq ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 1°, et R. 175-1, 6°" },
            { ico: "gtb_ref", titre: "Comparer", t: "Situer l'efficacité du bâtiment par rapport à des valeurs de référence, détecter les dérives et prévenir l'exploitant.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 2°" },
            { ico: "gtb_bus", titre: "Communiquer", t: "Être interopérable avec les différentes installations du bâtiment.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 3°" },
            { ico: "gtb_arret", titre: "S'effacer", t: "Permettre un arrêt manuel, et laisser les installations marcher seules.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 4°" },
            { ico: "gtb_cle", titre: "Entretenir", t: "Vérifications périodiques encadrées par des consignes écrites, et un exploitant formé au paramétrage.", s: "texte", ref: "code de la construction et de l'habitation, articles R. 175-4 et R. 175-5" },
            { ico: "gtb_inspect", titre: "Inspecter", t: "Inspection périodique : la première examine l'analyse fonctionnelle ; rapport remis sous un mois et gardé dix ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-5-1" }
          ],
          lignes: [
            { t: "Fréquence de l'inspection : cinq ans au plus, et deux ans au plus après l'installation ou le remplacement du système ou d'une installation reliée.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 4.2 B, p. 19, d'après l'arrêté du 7 avril 2023" },
            { t: "Obligation voisine, à ne pas confondre : quand on installe ou remplace le générateur de chaleur d'un bâtiment existant, il faut une régulation automatique de la température par pièce ou par zone, sauf si elle ne se rembourse pas en six ans.", s: "texte", ref: "code de la construction et de l'habitation, articles L. 175-2 et R. 175-6" }
          ],
          comme: "Un carnet d'entretien : on note, on compare, on signale les dérives, et un contrôleur passe de temps en temps.",
          retenir: "Mesurer par zone et par heure, comparer, communiquer, pouvoir s'arrêter ; puis entretenir et faire inspecter." }
      ] },

      { titre: "Au VISA et sur le chantier", chapitres: [
        { id: "visa", titre: "Ce qu'on regarde au VISA", dessin: "gtb_visa",
          lignes: [
            { t: "Le CCTP donne la classe visée et la liste des fonctions avec leur niveau, tirée du tableau 6 de la norme. Un simple \"GTB\" ne suffit pas.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6 a)" },
            { t: "Les fonctions écartées le sont par écrit, avec leur motif : installation absente, ou usage sans poids dans la consommation.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6" },
            { t: "Les comptages permettent un suivi par zone fonctionnelle, à l'heure.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 1°" },
            { t: "Le protocole est ouvert ou l'interface documentée.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 3° ; guide d'application, p. 9" },
            { t: "Une analyse fonctionnelle est prévue au marché : la première inspection l'examinera.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-5-1, 1°" },
            { t: "Le SSI reste à part. En ERP, l'arrêt d'urgence des ventilateurs est indépendant de la gestion technique centralisée.", s: "norme", ref: "NF S 61-932, décembre 2024, § 4.2 ; arrêté du 25 juin 1980, article CH 34, § 2" }
          ],
          comme: "Une commande de restaurant : \"un plat\" ne suffit pas, on dit lequel et comment.",
          retenir: "Au VISA : classe, liste des fonctions, comptage par zone, protocole ouvert, analyse fonctionnelle, SSI à part." },

        { id: "exemple", titre: "Un exemple de A à Z", dessin: "gtb_exemple",
          intro: "Des bureaux de 1970, chauffés par une sous-station de réseau de chaleur de 230 kW, ventilation double flux ajoutée. Le maître d'ouvrage demande une GTC en classe B. Cas inventé pour l'exemple.",
          calcul: [
            { q: "Le décret s'applique-t-il ?", op: "tertiaire, 230 kW > 70 kW :", res: "oui", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I" },
            { q: "Pour quand ?", op: "existant, 70 à 290 kW, pas de renouvellement :", res: "1er janvier 2030", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 4°" },
            { q: "La classe B est-elle obligatoire ?", op: "classe C réputée conforme :", res: "non, c'est un choix", t: "La classe B va au-delà du minimum : le maître d'ouvrage doit le savoir et le valider.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, p. 10" },
            { q: "Que coûte la classe B sur les radiateurs ?", op: "fonctions 1.1 et 1.4.a, non résidentiel :", res: "tête communicante", t: "Sur chaque radiateur, avec un équilibrage automatique.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau 6" },
            { q: "Et la climatisation, absente ?", op: "fonction sans objet :", res: "écartée par écrit", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6" },
            { q: "Que met-on au CCTP ?", op: "classe, fonctions, comptage, protocole, analyse fonctionnelle :", res: "une liste, pas un mot", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6 a) ; code de la construction et de l'habitation, article R. 175-3" }
          ],
          retenir: "Seuil, date, classe choisie et ce qu'elle coûte, fonctions écrites une par une." }
      ] }
    ]
  },

  essentiel: [
    { t: "Le décret et la norme parlent de <b>BACS</b>, système d'automatisation et de contrôle du bâtiment ; le guide du ministère l'assimile à une <b>GTB</b>. La <b>GTC</b> n'est définie par aucun texte lu et s'emploie souvent pour la même chose.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-1, 5° ; guide d'application, p. 5 ; NF EN ISO 14644-4, 2023" },
    { t: "Trois étages : le <b>terrain</b> (capteurs, compteurs, actionneurs), les <b>automates</b> qui régulent seuls, la <b>supervision</b> qui montre et programme. Si elle s'arrête, tout continue.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, p. 6 et 7 ; code de la construction et de l'habitation, article R. 175-3, 4°" },
    { t: "La NF EN ISO 52120-1 range un système en classes <b>D, C, B, A</b>, fonction par fonction. La classe C est la référence, et le guide la tient pour conforme au décret.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.5 et tableau 6 ; guide d'application, p. 10" },
    { t: "Décret BACS : bâtiments tertiaires dont le chauffage ou la climatisation dépasse 70 kW. Au-delà de 290 kW, depuis le 1er janvier 2025 ; au-delà de 70 kW, au renouvellement s'il a lieu depuis le 9 avril 2023, et au plus tard le 1er janvier 2030.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2" }
  ],

  chiffres: [
    { valeur: "70 kW", libelle: "Seuil du décret BACS : puissance nominale utile du chauffage ou de la climatisation d'un bâtiment tertiaire. Sur un réseau de chaleur, celle de la sous-station.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I" },
    { valeur: "2030", libelle: "1er janvier 2030 : date limite pour l'existant de 70 à 290 kW, plus tôt si le chauffage ou la climatisation est renouvelé depuis le 9 avril 2023.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 4°" },
    { valeur: "5 ans", libelle: "Durée de conservation des données de consommation, au pas mensuel.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 1°" },
    { valeur: "0,79", libelle: "Facteur de la classe B pour le chauffage des bureaux, la classe C valant 1 ; 1,44 en classe D, 0,70 en classe A.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau A.5" }
  ],

  decision: {
    titre: "Faut-il un BACS, et pour quand ?",
    depart: "q1",
    noeuds: {
      q1: { q: "Le bâtiment abrite-t-il une activité tertiaire, marchande ou non ?", choix: [{ r: "Oui", vers: "q2" }, { r: "Non", vers: "v_hors" }] },
      v_hors: { verdict: "Le décret BACS ne s'applique pas", texte: "Il ne vise que le tertiaire. Reste l'obligation de régulation par pièce quand on remplace le générateur de chaleur.", s: "texte", ref: "code de la construction et de l'habitation, articles R. 175-2, I, L. 175-2 et R. 175-6" },
      q2: { q: "Puissance nominale utile du chauffage ou de la climatisation, avec ou sans ventilation ? Sur un réseau de chaleur, celle de la sous-station.", choix: [{ r: "70 kW ou moins", vers: "v_sous" }, { r: "Plus de 70 kW, jusqu'à 290 kW", vers: "q3" }, { r: "Plus de 290 kW", vers: "q5" }] },
      v_sous: { verdict: "Pas d'obligation BACS", texte: "Sous le seuil, rien n'est imposé. Si l'on en pose un, la NF EN ISO 52120-1 sert à fixer la classe et les fonctions.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I" },
      q3: { q: "Bâtiment neuf dont le permis a été déposé à partir du 9 avril 2024 ?", choix: [{ r: "Oui", vers: "v_neuf70" }, { r: "Non", vers: "q4" }] },
      v_neuf70: { verdict: "BACS à la livraison, tous systèmes reliés", texte: "Chauffage, climatisation, ventilation, eau chaude, éclairage, production d'électricité, sauf étude montrant un retour sur investissement de plus de dix ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 3° ; date du guide d'application, p. 4" },
      q4: { q: "Le chauffage ou la climatisation a-t-il été renouvelé depuis le 9 avril 2023, ou le sera-t-il avant 2030 ?", choix: [{ r: "Oui", vers: "v_renouv" }, { r: "Non", vers: "v_2030" }] },
      v_renouv: { verdict: "BACS au renouvellement", texte: "Un renouvellement fait depuis le 9 avril 2023 déclenche l'obligation sans attendre 2030. On relie le chauffage ou la climatisation de plus de 70 kW, et les autres systèmes qui se remboursent en moins de dix ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 4°" },
      v_2030: { verdict: "BACS au plus tard le 1er janvier 2030", texte: "Sauf étude montrant qu'il ne se rembourse pas en dix ans. Un renouvellement fait avant le 9 avril 2023 n'avance pas cette date. Rien n'interdit de le poser plus tôt, en choisissant une architecture qui pourra s'étendre.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 4°" },
      q5: { q: "Bâtiment neuf dont le permis a été déposé à partir du 22 juillet 2021 ?", choix: [{ r: "Oui", vers: "v_neuf290" }, { r: "Non", vers: "v_2025" }] },
      v_neuf290: { verdict: "BACS à la livraison, tous systèmes reliés", texte: "Sauf étude montrant un retour sur investissement de plus de dix ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 1° ; date du guide d'application, p. 4" },
      v_2025: { verdict: "Échéance passée : 1er janvier 2025", texte: "Le bâtiment devait être équipé à cette date, sauf étude montrant un retour sur investissement de plus de dix ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 2°" }
    }
  },

  verifications: [
    { titre: "Au VISA", icone: "plan", points: [
      { t: "Classe visée écrite au CCTP, avec la liste des fonctions et le niveau de chacune, d'après le tableau 6 de la norme.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6 a) et tableau 6" },
      { t: "Fonctions écartées nommées, avec leur motif : installation absente, ou usage de moins de 5 % environ de la consommation.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6" },
      { t: "Comptage par zone fonctionnelle au pas horaire, données gardées au mois pendant cinq ans.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 1°" },
      { t: "Protocole ouvert (BACnet, LonWorks, KNX) ou interface documentée.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 3° ; guide d'application, p. 9" },
      { t: "Arrêt manuel possible, et marche autonome des installations si la supervision tombe.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 4°" },
      { t: "Analyse fonctionnelle prévue au marché.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-5-1, 1°" },
      { t: "SSI indépendant : la GTB peut lire ses états, jamais le commander. En ERP, arrêt d'urgence des ventilateurs indépendant de la GTC.", s: "norme", ref: "NF S 61-932, décembre 2024, § 4.2 et § 4.3 ; arrêté du 25 juin 1980, article CH 34, § 2" }
    ] },
    { titre: "Sur le chantier", icone: "casque", points: [
      { t: "Sondes, détecteurs et compteurs posés là où la mesure veut dire quelque chose : la qualité des mesures fait celle de la régulation.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, p. 6" },
      { t: "Vannes et registres motorisés choisis et dimensionnés pour bien réguler.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, p. 6" },
      { t: "Postes de GTB ou de GTC séparés du matériel du SSI quand ils partagent le même local.", s: "norme", ref: "NF S 61-932, décembre 2024, § 12.1.2" },
      { t: "Essais point par point : chaque mesure remonte la bonne valeur, chaque commande agit sur le bon organe.", s: "verifier" }
    ] },
    { titre: "À la réception", icone: "cle", points: [
      { t: "Classe vérifiée en cochant, fonction par fonction, ce qui est réellement en place dans le tableau 6.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, § 5.6 c)" },
      { t: "Consignes et scénarios réglés sur l'usage réel du bâtiment, pas sur les valeurs d'usine.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 4.2 et § 5.2, p. 18 et 22" },
      { t: "Exploitant formé au fonctionnement et au paramétrage.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-5" },
      { t: "Consignes écrites de vérification périodique remises au gestionnaire.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-4" },
      { t: "Première inspection dans les deux ans qui suivent l'installation.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 4.2 B, p. 19" }
    ] }
  ],

  pieges: [
    { t: "Sur une même opération, l'ordre de service parlait de GTC et le CCTP de GTB, pour la même chose. Sans classe ni liste de fonctions, chacun y met ce qu'il veut.", s: "cas" },
    { t: "Viser la classe B sans voir ce qu'elle emporte : en non résidentiel, une régulation qui communique et un équilibrage automatique sur chaque émetteur.", s: "norme", ref: "NF EN ISO 52120-1, mars 2022, tableau 6, fonctions 1.1 et 1.4.a" },
    { t: "Prendre la puissance des anciennes chaudières, ou une puissance calculée, pour un bâtiment raccordé à un réseau de chaleur : c'est celle de la sous-station qui compte.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, I" },
    { t: "Un rapport plaçait un bâtiment au-delà de 290 kW, avec une échéance déjà passée. La police d'abonnement du réseau de chaleur donnait 230 kW à la sous-station : échéance 2030.", s: "cas" },
    { t: "Reprendre une date d'une note ancienne : depuis le décret du 26 décembre 2025, l'échéance de l'existant de 70 à 290 kW est le 1er janvier 2030.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-2, II, 4°, modifié par le décret n° 2025-1343" },
    { t: "Raccorder le SSI à la GTB pour le commander : il doit rester indépendant de tout autre système.", s: "norme", ref: "NF S 61-932, décembre 2024, § 4.2 et § 4.3" },
    { t: "Livrer un système réglé avec les valeurs d'usine : sans paramétrage selon l'usage, il ne fait presque pas d'économies.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 5.2, p. 22" },
    { t: "Croire que le BACS dispense de tout : il exempte certaines inspections, mais l'entretien annuel des chaudières de 4 à 400 kW reste dû.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-4 ; guide d'application, § 4.3, p. 20" }
  ],

  confondre: [
    { titre: "SSI", t: "Le système de sécurité incendie met le bâtiment en sécurité en cas de feu. Il reste indépendant de la GTB et de la GTC, qui peuvent seulement lire ses états.", s: "norme", ref: "NF S 61-932, décembre 2024, § 4.2" },
    { titre: "Décret tertiaire", t: "Le dispositif Éco Énergie Tertiaire fixe des baisses de consommation selon la surface ; le décret BACS impose un système selon la puissance installée. Le second aide à tenir le premier.", s: "expert", ref: "guide d'application du décret BACS, janvier 2026, § 2, p. 12" },
    { titre: "Régulation par pièce", t: "Obligation distincte : elle naît du remplacement du générateur de chaleur dans l'existant, même sans BACS, sauf retour sur investissement de plus de six ans.", s: "texte", ref: "code de la construction et de l'habitation, articles L. 175-2 et R. 175-6" },
    { titre: "Comptage", t: "Compter n'est pas piloter : le système exigé doit aussi ajuster les installations.", s: "texte", ref: "code de la construction et de l'habitation, article R. 175-3, 1°" }
  ],

  vu_sur: [
    { date: "Décembre 2026", contexte: "Rénovation énergétique d'un immeuble de bureaux raccordé à un réseau de chaleur", fait: "Le maître d'ouvrage demandait une GTC simplifiée en classe B, sur le chauffage et la ventilation double flux, quand le CCTP parlait de GTB. Un premier rapport plaçait le bâtiment au-delà de 290 kW ; la police d'abonnement donnait 230 kW à la sous-station, d'où une échéance au 1er janvier 2030. La liste des fonctions, confrontée au tableau 6 de la norme, a montré ce que la classe B emporte sur chaque radiateur." }
  ],

  references: [
    { s: "texte", t: "Code de la construction et de l'habitation, articles R. 175-1 à R. 175-6 (pilotage des systèmes techniques des bâtiments), version en vigueur au 2 décembre 2026 : R. 175-2 modifié par le décret n° 2025-1343 du 26 décembre 2025, et sa rédaction en vigueur du 1er juillet 2021 au 9 avril 2023 ; article L. 175-2 pour la régulation par pièce. Lus sur Légifrance." },
    { s: "expert", t: "Guide d'application du décret BACS, ministère chargé de la construction, version 2, janvier 2026 : niveaux d'une installation, interopérabilité, puissance à prendre en compte, calcul du temps de retour, inspection. Il s'appuie sur l'arrêté du 7 avril 2023, non lu directement." },
    { s: "norme", t: "NF EN ISO 52120-1, mars 2022 : définitions (§ 3), classes A à D (§ 5.5), fonctions et niveaux (tableaux 5 et 6), facteurs d'efficacité (tableau A.5). Elle remplace la NF EN 15232-1 d'août 2017. Lue sous licence, reformulée." },
    { s: "norme", t: "NF S 61-932, décembre 2024 : indépendance du SSI vis-à-vis de la GTB et de la GTC (§ 4.2 et § 4.3), local commun (§ 12.1.2). NF EN ISO 14644-4, 2023, qui écrit GTB ou GTC pour la même chose." },
    { s: "texte", t: "Règlement de sécurité ERP, arrêté du 25 juin 1980, article CH 34, § 2 : arrêt d'urgence des ventilateurs indépendant de la gestion technique centralisée." }
  ]
};
