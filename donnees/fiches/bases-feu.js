/* Fiche : les bases du feu, réaction et résistance au feu.
   Chaque affirmation : { t: texte, s: type de source (voir registre.js), ref: référence }.
   "comme" et "retenir" ne portent pas de badge : "comme" est une image sans chiffre ni règle, "retenir" redit une ligne badgée de l'étape.
   Textes lus le 10 décembre 2026 (versions consolidées de Batipédia) : arrêté du 21 novembre 2002 modifié (réaction au feu, annexes 1 à 4),
   arrêté du 22 mars 2026 (résistance au feu, articles 1 à 23 et annexe 2), arrêté du 31 janvier 1986 modifié (habitation, articles 3, 5 et 6),
   règlement ERP de l'arrêté du 25 juin 1980 (CO 12, CO 13, CO 30, CO 31, CH 25, CH 27, CH 32), arrêté du 30 décembre 2011 (IGH, GH 9 et GH 37),
   code du travail, article R. 4216-24.
   NF EN 13501-1 de décembre 2018 et NF EN 13501-2 de mai 2023 lues sous la licence du bureau d'études, reformulées, jamais recopiées.
   Ne redit pas la fiche du clapet coupe-feu : elle y renvoie.
   Site public : aucun nom d'affaire, de client, d'entreprise ni de personne. */

window.BIBLE_FICHE = {
  id: "bases-feu",
  titre: "Les bases du feu : réaction et résistance",
  soustitre: "Deux questions à ne pas mélanger : un matériau nourrit-il le feu, et combien de temps une paroi le retient-elle ? M0 et Euroclasses, coupe-feu et REI, planchers, isolants de la CVC et traversées.",
  schema: "feu",

  cours: {
    intro: "Aucun prérequis. On sépare d'abord les deux questions, puis on apprend à lire un classement de réaction (M0, A2-s1,d0) et un classement de résistance (CF 1 h, REI 60), avant de les appliquer aux planchers, aux isolants de la CVC et aux traversées, en douze étapes. Le cas particulier de la gaine de ventilation qui traverse une paroi a sa propre fiche : <a href=\"fiche.html?f=clapet-coupe-feu\">le clapet coupe-feu</a>.",
    parties: [
      { titre: "Deux questions", chapitres: [
        { id: "deux", titre: "Réaction ou résistance ?", dessin: "feu_deux",
          intro: "Basculer entre les deux questions.",
          lignes: [
            { t: "La <b>réaction au feu</b> dit comment un produit participe au départ et à la propagation du feu et des fumées dans le local où il se trouve.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 1" },
            { t: "La <b>résistance au feu</b> dit combien de temps un élément garde sa fonction pendant le feu : porter, empêcher les flammes de passer, isoler de la chaleur. Elle s'exprime en durée.", s: "texte", ref: "arrêté du 22 mars 2026, article 4 et annexe 2" },
            { t: "La réaction se classe pour un produit ou un matériau : un isolant, un revêtement, un conduit. La résistance se classe pour un élément ou un ouvrage : un mur, un plancher, une porte, un clapet, une gaine.", s: "texte", ref: "arrêté du 21 novembre 2002, article 1er ; arrêté du 22 mars 2026, article 1er" },
            { t: "Un même réseau peut cumuler les deux : en ERP, les conduits de ventilation sont M0 ou A2-s1,d0, et un clapet du degré de la paroi la protège quand le conduit la traverse.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1 et § 5" }
          ],
          comme: "Une porte en bois : est-ce que son bois s'enflamme vite (réaction) ? Combien de minutes retient-elle le feu fermée (résistance) ?",
          retenir: "Réaction : le matériau nourrit-il le feu ? Résistance : combien de temps l'ouvrage le retient-il ?" }
      ] },

      { titre: "La réaction au feu", chapitres: [
        { id: "m", titre: "L'ancien classement M0 à M4", dessin: "feu_m",
          lignes: [
            { t: "Le classement français range les matériaux d'aménagement en M1, M2, M3, M4, et le cas échéant M0. Plus le chiffre est petit, mieux le matériau se comporte.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 2" },
            { t: "Il repose sur des essais français, regroupés par la norme NF P 92-507.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 2, § 1 à § 4" },
            { t: "Un procès-verbal de classement M est valable cinq ans.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, article 7" },
            { t: "Les règlements de sécurité ont longtemps écrit leurs exigences en M. Un tableau de l'arrêté donne les Euroclasses qui y répondent, en attendant que chaque règlement soit réécrit en Euroclasses.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, article 2 et annexe 4" }
          ],
          comme: "Une échelle de notes à l'envers : M0 est le premier de la classe, M4 le dernier.",
          retenir: "M0 à M4, du meilleur au moins bon : un classement français qu'on lit aujourd'hui à travers les Euroclasses." },

        { id: "euroclasses", titre: "Les Euroclasses A1 à F, avec s et d", dessin: "feu_euro",
          intro: "Composer un classement : une lettre, puis la fumée s et les gouttes d. Le schéma dit ce que chaque morceau veut dire, et à quel M il correspond.",
          lignes: [
            { t: "Sept classes, de la meilleure à la moins bonne : A1, A2, B, C, D, E, F.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, § 2 ; NF EN 13501-1, décembre 2018, § 11" },
            { t: "<b>A1</b> et <b>A2</b> : presque rien à brûler. Le pouvoir calorifique est limité à 2 MJ par kilo pour A1 et à 3 MJ par kilo pour A2.", s: "norme", ref: "NF EN 13501-1, décembre 2018, § 11.7 et § 11.8" },
            { t: "<b>B</b> à <b>E</b> : produits combustibles, classés par des essais de propagation de flamme et de chaleur dégagée, de plus en plus permissifs. <b>F</b> : ne répond pas à la classe E.", s: "norme", ref: "NF EN 13501-1, décembre 2018, § 11.2 à § 11.6" },
            { t: "<b>s</b> pour la fumée : s1 très peu, s2 limitée, s3 non déclarée ou au-delà. Elle ne s'attribue qu'aux classes A2 à D.", s: "norme", ref: "NF EN 13501-1, décembre 2018, § 11.9" },
            { t: "<b>d</b> pour les gouttes ou débris enflammés : d0 aucun pendant les dix minutes de l'essai, d1 aucun qui brûle plus de 10 secondes, d2 sinon.", s: "norme", ref: "NF EN 13501-1, décembre 2018, § 11.10" },
            { t: "Un indice précise l'usage : <b>fl</b> pour les sols (A2fl), <b>L</b> pour les isolants de tuyauterie (CL-s3,d0).", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, § 2" }
          ],
          comme: "Une plaque d'immatriculation : la lettre dit la famille, s et d ajoutent deux détails qui comptent.",
          retenir: "Lettre de A1 à F pour le feu, s1 à s3 pour la fumée, d0 à d2 pour les gouttes." },

        { id: "correspondance", titre: "Passer de M à l'Euroclasse", dessin: "feu_table",
          lignes: [
            { t: "Incombustible : A1.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
            { t: "M0 : A2-s1,d0.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
            { t: "M1 : A2 ou B, avec s1, s2 ou s3, et d0 ou d1. Le d1 n'est admis que pour un produit qui ne fond pas dans l'essai.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1, note 1" },
            { t: "M2 : C, d0 ou d1. M3 : D, d0 ou d1. M4 : toutes les classes sauf E-d2 et F.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
            { t: "Une classe meilleure que celle demandée convient toujours : toute combinaison d'une ligne supérieure est admise.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, § 2" },
            { t: "Les articles récents écrivent les deux côte à côte : \"M1 ou B-s3,d0\", \"M1 ou CL-s3,d0\".", s: "texte", ref: "arrêté du 25 juin 1980, articles CH 25, § 3, et CH 32, § 1" }
          ],
          calcul: [
            { q: "Un panneau isolant classé B-s2,d0 : quel M ?", op: "ligne B, s2, d0 :", res: "M1", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
            { q: "Un panneau classé D-s2,d0 ?", op: "ligne D :", res: "M3", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
            { q: "Un produit classé E-d2 ?", op: "exclu de toutes les lignes :", res: "aucun M", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" }
          ],
          comme: "Une table de conversion de pointures : on lit sa taille européenne dans la colonne d'en face.",
          retenir: "A1 incombustible, A2-s1,d0 = M0, A2 ou B = M1, C = M2, D = M3, presque tout = M4." },

        { id: "m0", titre: "Ce que veut dire M0", dessin: "feu_m0",
          lignes: [
            { t: "M0 ne veut pas dire incombustible : le tableau place l'incombustible, A1, une ligne au-dessus de M0, qui est A2-s1,d0.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
            { t: "A2 admet un peu de matière qui brûle : jusqu'à 3 MJ par kilo, contre 2 MJ pour A1.", s: "norme", ref: "NF EN 13501-1, décembre 2018, § 11.7 et § 11.8" },
            { t: "M0, c'est donc : presque rien à brûler, très peu de fumée (s1) et aucune goutte enflammée (d0).", s: "norme", ref: "NF EN 13501-1, décembre 2018, § 11.7, § 11.9 et § 11.10" },
            { t: "Un produit fait seulement de matériaux minéraux de la liste de l'arrêté, avec au plus 1 % de matière organique, est classé A1 sans essai.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 3, I" },
            { t: "En ERP, tous les conduits de ventilation sont M0 ou A2-s1,d0, sauf les joints.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1" }
          ],
          comme: "Une boisson sans alcool peut en contenir un peu ; incombustible, c'est zéro.",
          retenir: "M0 = A2-s1,d0 : presque rien à brûler, très peu de fumée, aucune goutte. Incombustible, c'est A1." }
      ] },

      { titre: "La résistance au feu", chapitres: [
        { id: "sf-pf-cf", titre: "SF, PF, CF : les trois anciens degrés", dessin: "feu_trois",
          intro: "Choisir un degré et regarder ce que la paroi doit tenir.",
          lignes: [
            { t: "<b>SF</b>, stable au feu : l'élément continue de porter.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, préambule" },
            { t: "<b>PF</b>, pare-flammes : il empêche aussi les flammes et les gaz chauds de passer.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, préambule" },
            { t: "<b>CF</b>, coupe-feu : il empêche aussi la chaleur de passer, pour ne pas enflammer ce qui est de l'autre côté.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, préambule" },
            { t: "Ces trois mots restent dans beaucoup d'articles des règlements : on les lit encore tous les jours.", s: "texte", ref: "arrêté du 22 mars 2026, article 9 et annexe 2" }
          ],
          comme: "Trois niveaux de garde du corps : rester debout, faire barrage, et en plus ne pas laisser passer la chaleur.",
          retenir: "SF porte, PF arrête les flammes, CF arrête aussi la chaleur." },

        { id: "rei", titre: "R, E, I : les lettres d'aujourd'hui", dessin: "feu_lettres",
          lignes: [
            { t: "<b>R</b>, capacité portante : supporter sa charge pendant le feu sans s'effondrer.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 5.2.1" },
            { t: "<b>E</b>, étanchéité au feu : ne pas laisser passer de flammes ni de gaz chauds en quantité du côté protégé.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 5.2.2" },
            { t: "<b>I</b>, isolation thermique : côté protégé, la surface ne chauffe pas de plus de 140 °C en moyenne ni de plus de 180 °C en un point.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 5.2.3.2" },
            { t: "I ne se donne jamais seul : toujours avec E, donc EI.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 5.2.3.1" },
            { t: "La traduction : SF devient R, PF devient E (RE si l'élément porte), CF devient EI (REI si l'élément porte). Le chiffre est en minutes, au moins égal au degré demandé.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, § 1.1, § 2.1 et § 3.1" }
          ],
          calcul: [
            { q: "Mur porteur coupe-feu 1 h 30 ?", op: "CF + porteur, 90 min :", res: "REI 90", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, § 3.1" },
            { q: "Porte pare-flammes une demi-heure ?", op: "PF, 30 min :", res: "E 30", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, § 2.1" },
            { q: "Poteau stable au feu 1 h ?", op: "SF, 60 min :", res: "R 60", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, § 1.1" }
          ],
          comme: "R comme Résiste au poids, E comme Étanche aux flammes, I comme Isole de la chaleur.",
          retenir: "SF = R, PF = E, CF = EI ; on ajoute R devant si l'élément porte." },

        { id: "durees", titre: "Les durées", dessin: "feu_durees",
          lignes: [
            { t: "Un classement se donne en minutes, pris dans une liste : 10, 15, 20, 30, 45, 60, 90, 120, 180, 240 ou 360.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 6.1" },
            { t: "Le temps tenu à l'essai est arrondi à la valeur inférieure de cette liste : 58 minutes tenues donnent 45.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 7.1.1" },
            { t: "Les règlements parlent en quarts d'heure et en heures : un quart d'heure (15), une demi-heure (30), 1 h (60), 1 h 30 (90), 2 h (120).", s: "texte", ref: "arrêté du 31 janvier 1986, articles 5 et 6 ; arrêté du 30 décembre 2011, article GH 9" },
            { t: "Ces durées viennent d'un feu conventionnel, reproduit dans un four suivant une courbe température-temps : ce n'est pas la durée d'un vrai incendie.", s: "texte", ref: "arrêté du 22 mars 2026, articles 3 et 5" },
            { t: "Le classement est prouvé par la déclaration des performances, un procès-verbal de laboratoire agréé valable cinq ans, une appréciation de laboratoire ou un avis de chantier.", s: "texte", ref: "arrêté du 22 mars 2026, articles 11, 14 et 17" }
          ],
          comme: "Une note d'examen arrondie au point inférieur : 14,8 sur 20 s'écrit 14.",
          retenir: "15, 30, 60, 90, 120 minutes : un quart d'heure, une demi-heure, 1 h, 1 h 30, 2 h." }
      ] },

      { titre: "Les planchers", chapitres: [
        { id: "planchers", titre: "Un plancher : une demi-heure ou une heure et demie ?", dessin: "feu_planchers",
          intro: "Choisir un bâtiment : le schéma donne le degré coupe-feu de ses planchers.",
          lignes: [
            { t: "<b>Habitation</b> : un quart d'heure en 1re famille (seulement le plancher haut du sous-sol), une demi-heure en 2e, 1 h en 3e, 1 h 30 en 4e. Les planchers à l'intérieur d'un même logement ne sont pas visés.", s: "texte", ref: "arrêté du 31 janvier 1986 modifié, article 6" },
            { t: "Les familles : 1re, maisons individuelles d'un étage au plus ; 2e, maisons plus hautes et collectifs de trois étages au plus ; 3e, logement le plus haut à 28 m au plus ; 4e, jusqu'à 50 m.", s: "texte", ref: "arrêté du 31 janvier 1986 modifié, article 3" },
            { t: "<b>ERP</b> : une demi-heure en simple rez-de-chaussée et jusqu'à 8 m (1 h en 1re catégorie) ; 1 h de 8 à 28 m (1 h 30 en 1re catégorie). La hauteur est celle du plancher bas du niveau le plus haut.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12, § 1, tableau" },
            { t: "<b>Code du travail</b> : quand le plancher bas du dernier niveau est à plus de 8 m, structure stable au feu 1 h et planchers coupe-feu 1 h.", s: "texte", ref: "code du travail, article R. 4216-24" },
            { t: "<b>IGH</b> : structure stable au feu 2 h, planchers compris (R 120).", s: "texte", ref: "arrêté du 30 décembre 2011, article GH 9" },
            { t: "Dans le tableau de l'ERP, la structure a le même degré que les planchers : stable au feu 1 h avec des planchers coupe-feu 1 h, par exemple. Un plancher sur vide sanitaire est coupe-feu une demi-heure, sauf exceptions.", s: "texte", ref: "arrêté du 25 juin 1980, articles CO 12 et CO 13, § 2" },
            { t: "À partir du 1er juin 2027, le tableau de l'ERP écrira les deux langues : CF 1 h ou REI 60, SF 1 h ou R 60.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12, tableau modifié par l'arrêté du 19 février 2026" }
          ],
          calcul: [
            { q: "Collège de 3e catégorie, plancher bas du dernier niveau à 12 m ?", op: "ERP, 8 m < 12 m ≤ 28 m, 2e à 4e catégorie :", res: "CF 1 h, REI 60", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12" },
            { q: "Logements collectifs, plancher bas du logement le plus haut à 15 m, plus de trois étages ?", op: "3e famille :", res: "CF 1 h", s: "texte", ref: "arrêté du 31 janvier 1986 modifié, articles 3 et 6" }
          ],
          comme: "Plus l'immeuble est haut et peuplé, plus les secours mettent de temps à tout vider : les planchers doivent tenir d'autant plus longtemps.",
          retenir: "Petit bâtiment : une demi-heure. Moyen : 1 h. Grand ERP de 1re catégorie ou habitation de 4e famille : 1 h 30. IGH : 2 h." }
      ] },

      { titre: "Les isolants de la CVC", chapitres: [
        { id: "isolants", titre: "Calorifuges et isolants de gaines", dessin: "feu_isolants",
          intro: "Choisir un réseau et l'endroit où il passe, dans un ERP.",
          lignes: [
            { t: "Conduits de ventilation : M0 ou A2-s1,d0, sauf les joints. Aucune matière combustible à l'intérieur : un isolant intérieur doit être M0 ou A2-s1,d0.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1" },
            { t: "Isolant posé sur place autour d'un conduit : M0 ou A2-s1,d0, ou bien M1 ou B-s3,d0, et dans ce cas toujours à l'extérieur du conduit. Seuls les conduits rigides ou semi-rigides en acier peuvent être isolés sur place.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1" },
            { t: "Conduit souple M1 ou B-s3,d0 admis pour raccorder une bouche dans un même local : 3 m au plus à partir de 315 mm de diamètre, 6 m au plus en dessous.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1" },
            { t: "Calorifuge des tuyaux de chauffage et d'eau chaude : M1 ou CL-s3,d0 dans les locaux et dégagements ouverts au public, M3 ou DL-s3,d0 ailleurs.", s: "texte", ref: "arrêté du 25 juin 1980, articles CH 25, § 3, et CH 27" },
            { t: "Un revêtement posé sur place sur le calorifuge ne doit pas dégrader sa classe.", s: "texte", ref: "arrêté du 25 juin 1980, articles CH 25, § 3, et CH 27" },
            { t: "En IGH, calorifuges des fluides caloporteurs M1 ou CL-s3,d0, et tuyaux métalliques.", s: "texte", ref: "arrêté du 30 décembre 2011, article GH 37, § 5" },
            { t: "Chez un fabricant de laine de roche : matelas à lamelles A1, coquilles de tuyauterie A2L-s1,d0, mais le même matelas en version autocollante B-s1,d0. La colle et le revêtement comptent.", s: "fabricant", ref: "liste de prix et fiches techniques d'un fabricant de laine de roche, 2026" },
            { t: "Les mousses de synthèse (élastomère, polyéthylène, polyuréthane) sont combustibles : leur classe se lit sur leur déclaration des performances, jamais par habitude.", s: "verifier" }
          ],
          comme: "Une couverture autour d'un tuyau : en laine de roche elle ne brûle pas, en mousse elle peut devenir une mèche le long du réseau.",
          retenir: "Conduit de ventilation M0, calorifuge de tuyau M1 en zone publique, isolant combustible toujours à l'extérieur du conduit." }
      ] },

      { titre: "Les traversées", chapitres: [
        { id: "traversees", titre: "Traverser une paroi sans la trouer au feu", dessin: "feu_traversee",
          intro: "Choisir un conduit et son diamètre : le schéma dit ce que demande sa traversée de plancher dans un ERP.",
          lignes: [
            { t: "Tout trou fait pour passer un conduit de ventilation dans un plancher ou une paroi se rebouche avec un matériau qui rend sa résistance au feu à l'élément traversé : c'est le calfeutrement.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 7" },
            { t: "Pour les autres conduits en ERP : rien n'est exigé pour l'eau sous pression, quel que soit le diamètre, ni pour un conduit de 75 mm au plus.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 31, § 2" },
            { t: "De 75 à 315 mm : pare-flammes de traversée 30 minutes, ou coupe-feu de traversée 15 minutes pour un conduit horizontal. C'est acquis pour un métal qui fond au-delà de 850 °C, et pour un PVC classé B-s3,d0 marqué NF Me de 125 mm au plus, renforcé.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 31, § 3 et § 8" },
            { t: "Au-delà, ou hors de ces cas : une gaine coupe-feu (degré de la paroi, 60 minutes au plus), ou un dispositif qui obture tout seul la traversée.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 31, § 4" },
            { t: "Ces règles valent entre niveaux, et sur un même niveau seulement aux parois de secteur, de compartiment, des locaux à sommeil et de recoupement des circulations.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 31, § 5" },
            { t: "Colliers et manchons intumescents, qui gonflent à la chaleur pour refermer le passage d'un tube en plastique : leur évaluation doit couvrir le matériau, le diamètre et l'épaisseur du tube posé.", s: "fabricant", ref: "déclarations des performances de colliers coupe-feu, lues pour la fiche du bac à graisses" },
            { t: "Un calfeutrement de trémie est essayé selon la NF EN 1366-3 et classé E ou EI avec une durée.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 7.5.7" },
            { t: "La preuve : déclaration des performances avec les conditions de pose, procès-verbal valable cinq ans, appréciation de laboratoire ou avis de chantier, qui ne vaut que pour cet ouvrage.", s: "texte", ref: "arrêté du 22 mars 2026, articles 11, 14 et 17" }
          ],
          comme: "Une coque de bateau percée pour un câble : le presse-étoupe autour compte autant que la coque.",
          retenir: "Eau sous pression ou 75 mm au plus : rien. Au-delà, pare-flammes 30 minutes, gaine ou obturateur, et un calfeutrement sous PV." },

        { id: "exemple", titre: "Un exemple de A à Z", dessin: "feu_exemple",
          intro: "Un ERP de 3e catégorie, plancher bas du dernier niveau à 12 m. Un plancher en béton est traversé par une gaine de ventilation, un tuyau de chauffage en acier de 54 mm et une descente d'eaux usées en PVC de 100 mm. Cas inventé pour l'exemple.",
          calcul: [
            { q: "Quel degré pour le plancher ?", op: "ERP, 8 à 28 m, 3e catégorie :", res: "CF 1 h, REI 60", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12" },
            { q: "La gaine de ventilation ?", op: "conduit M0, clapet au droit du plancher :", res: "EI 60 S", t: "Le détail est dans la fiche du clapet coupe-feu.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1 et § 5 ; arrêté du 22 mars 2026, annexe 2, § 3.2" },
            { q: "Le tuyau de chauffage ?", op: "eau sous pression :", res: "rien d'exigé", t: "Son calorifuge, lui, est M1 ou CL-s3,d0 en zone publique.", s: "texte", ref: "arrêté du 25 juin 1980, articles CO 31, § 2, et CH 25, § 3" },
            { q: "La descente en PVC de 100 mm ?", op: "75 < 100 ≤ 125 mm, PVC B-s3,d0 NF Me, renforcé :", res: "PF 30 min acquis", t: "Sinon, collier intumescent sous PV pour ce tube.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 31, § 3 et § 8" },
            { q: "Les preuves au dossier ?", op: "par produit :", res: "DoP ou PV valide", s: "texte", ref: "arrêté du 22 mars 2026, articles 11 et 17" }
          ],
          retenir: "Le degré de la paroi, puis une réponse par traversée, et une preuve par produit." }
      ] }
    ]
  },

  essentiel: [
    { t: "<b>Réaction au feu</b> : un matériau nourrit-il le feu et la fumée ? On la lit en M (M0 à M4) ou en Euroclasses (A1 à F, avec s pour la fumée et d pour les gouttes).", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexes 1, 2 et 4" },
    { t: "<b>M0 = A2-s1,d0</b> : presque rien à brûler, très peu de fumée, aucune goutte. Ce n'est pas incombustible, qui est A1.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
    { t: "<b>Résistance au feu</b> : combien de temps un ouvrage tient. SF devient R, PF devient E, CF devient EI, avec R devant si l'élément porte, et une durée en minutes.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2" },
    { t: "Planchers : une demi-heure pour les petits bâtiments, 1 h pour les moyens, 1 h 30 pour les plus grands ERP et la 4e famille d'habitation, 2 h en IGH.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12 ; arrêté du 31 janvier 1986, article 6 ; arrêté du 30 décembre 2011, article GH 9" }
  ],

  chiffres: [
    { valeur: "A2-s1,d0", libelle: "L'Euroclasse qui vaut M0. L'incombustible, c'est A1.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
    { valeur: "REI 60", libelle: "Coupe-feu 1 h pour un élément porteur : R porte, E arrête les flammes, I arrête la chaleur.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, § 3.1" },
    { valeur: "140 °C", libelle: "Échauffement moyen maximal de la face protégée pour le critère I ; 180 °C en un point.", s: "norme", ref: "NF EN 13501-2, mai 2023, § 5.2.3.2" },
    { valeur: "75 mm", libelle: "En ERP, un tuyau de 75 mm au plus qui traverse un plancher n'a pas d'exigence de résistance au feu ; l'eau sous pression non plus. Les conduits de ventilation, eux, ont un clapet quelle que soit leur section.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 31, § 2" }
  ],

  decision: {
    titre: "Quel degré pour un plancher ?",
    depart: "q1",
    noeuds: {
      q1: { q: "Quel est le bâtiment ?", choix: [{ r: "Habitation", vers: "qh" }, { r: "ERP", vers: "qe" }, { r: "Lieu de travail (code du travail)", vers: "qt" }, { r: "Immeuble de grande hauteur", vers: "v_igh" }] },
      qh: { q: "Quelle famille d'habitation ?", choix: [{ r: "1re : maison d'un étage au plus", vers: "v_h1" }, { r: "2e : maison plus haute, collectif de 3 étages au plus", vers: "v_h2" }, { r: "3e : logement le plus haut à 28 m au plus", vers: "v_h3" }, { r: "4e : jusqu'à 50 m", vers: "v_h4" }] },
      v_h1: { verdict: "Un quart d'heure, plancher haut du sous-sol seulement", texte: "Les autres planchers n'ont pas d'exigence en 1re famille. Ceux d'un même logement ne sont jamais visés.", s: "texte", ref: "arrêté du 31 janvier 1986 modifié, article 6" },
      v_h2: { verdict: "Coupe-feu une demi-heure (REI 30)", texte: "Hors planchers à l'intérieur d'un même logement et planchers sur vide sanitaire non accessible.", s: "texte", ref: "arrêté du 31 janvier 1986 modifié, article 6 ; arrêté du 22 mars 2026, annexe 2" },
      v_h3: { verdict: "Coupe-feu 1 h (REI 60)", texte: "Hors planchers à l'intérieur d'un même logement et planchers sur vide sanitaire non accessible.", s: "texte", ref: "arrêté du 31 janvier 1986 modifié, article 6 ; arrêté du 22 mars 2026, annexe 2" },
      v_h4: { verdict: "Coupe-feu 1 h 30 (REI 90)", texte: "Au-delà de 50 m, on change de règlement.", s: "texte", ref: "arrêté du 31 janvier 1986 modifié, articles 3 et 6" },
      qe: { q: "Hauteur du plancher bas du niveau le plus haut ?", choix: [{ r: "Simple rez-de-chaussée", vers: "v_e0" }, { r: "8 m au plus", vers: "qe8" }, { r: "Plus de 8 m, jusqu'à 28 m", vers: "qe28" }] },
      v_e0: { verdict: "Coupe-feu une demi-heure (REI 30)", texte: "Toutes catégories, structure stable au feu une demi-heure.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12" },
      qe8: { q: "Catégorie de l'ERP ?", choix: [{ r: "1re catégorie", vers: "v_e8_1" }, { r: "2e à 4e catégorie", vers: "v_e8" }] },
      v_e8_1: { verdict: "Coupe-feu 1 h (REI 60)", texte: "Structure stable au feu 1 h.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12" },
      v_e8: { verdict: "Coupe-feu une demi-heure (REI 30)", texte: "Structure stable au feu une demi-heure.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12" },
      qe28: { q: "Catégorie de l'ERP ?", choix: [{ r: "1re catégorie", vers: "v_e28_1" }, { r: "2e à 4e catégorie", vers: "v_e28" }] },
      v_e28_1: { verdict: "Coupe-feu 1 h 30 (REI 90)", texte: "Structure stable au feu 1 h 30.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12" },
      v_e28: { verdict: "Coupe-feu 1 h (REI 60)", texte: "Structure stable au feu 1 h.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 12" },
      qt: { q: "Le plancher bas du dernier niveau est-il à plus de 8 m du sol extérieur ?", choix: [{ r: "Oui", vers: "v_t8" }, { r: "Non", vers: "v_t0" }] },
      v_t8: { verdict: "Coupe-feu 1 h (REI 60)", texte: "Avec une structure stable au feu 1 h.", s: "texte", ref: "code du travail, article R. 4216-24" },
      v_t0: { verdict: "Pas d'exigence de degré par cet article", texte: "L'article ne fixe un degré qu'au-delà de 8 m. Les autres règles du code du travail (dégagements, désenfumage) restent à vérifier.", s: "verifier" },
      v_igh: { verdict: "Stable au feu 2 h (R 120)", texte: "Pour tous les éléments de structure, planchers compris.", s: "texte", ref: "arrêté du 30 décembre 2011, article GH 9" }
    }
  },

  verifications: [
    { titre: "Au VISA", icone: "plan", points: [
      { t: "Chaque matériau a sa classe de réaction lue sur sa déclaration des performances ou son PV, et comparée à l'exigence de l'article qui le vise.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, articles 5 et 7 ; arrêté du 22 mars 2026, article 11" },
      { t: "Conduits de ventilation M0 ou A2-s1,d0 ; isolant M1 ou B-s3,d0 seulement à l'extérieur des conduits en acier.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1" },
      { t: "Calorifuges de chauffage et d'eau chaude M1 ou CL-s3,d0 dans les zones ouvertes au public.", s: "texte", ref: "arrêté du 25 juin 1980, articles CH 25, § 3, et CH 27" },
      { t: "Degré des planchers et des parois relevé sur les plans de l'architecte et la notice de sécurité, puis traduit en R, E, EI.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2" },
      { t: "Pour chaque traversée : le produit de calfeutrement, de collier ou de manchon, et le PV ou la déclaration qui couvre ce support, ce conduit et ce diamètre.", s: "texte", ref: "arrêté du 22 mars 2026, articles 8 et 11 ; arrêté du 25 juin 1980, article CO 31" }
    ] },
    { titre: "Sur le chantier", icone: "casque", points: [
      { t: "Chaque trémie rebouchée avec le produit et l'épaisseur du PV, conduits posés et calfeutrés.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 7 ; arrêté du 22 mars 2026, article 8" },
      { t: "Colliers posés sur le bon tube, du bon diamètre, du côté prévu par le PV.", s: "fabricant", ref: "déclarations des performances de colliers coupe-feu" },
      { t: "Aucun isolant combustible à l'intérieur d'un conduit de ventilation.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1" },
      { t: "Revêtement posé sur un calorifuge compatible avec sa classe.", s: "texte", ref: "arrêté du 25 juin 1980, articles CH 25, § 3, et CH 27" }
    ] },
    { titre: "À la réception", icone: "cle", points: [
      { t: "PV et déclarations des performances au dossier des ouvrages exécutés, en cours de validité à la date de mise en œuvre.", s: "texte", ref: "arrêté du 22 mars 2026, articles 11 et 17" },
      { t: "Repérage des traversées calfeutrées, avec le produit utilisé.", s: "verifier" },
      { t: "Pour un ouvrage hors des PV, l'avis de chantier du laboratoire agréé, propre à ce bâtiment.", s: "texte", ref: "arrêté du 22 mars 2026, article 14" }
    ] }
  ],

  pieges: [
    { t: "Croire que M0 veut dire incombustible : M0 est A2-s1,d0, l'incombustible est A1.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
    { t: "Confondre réaction et résistance : un isolant A1 ne fait pas une paroi coupe-feu, et un mur REI 120 peut être revêtu d'un matériau qui brûle.", s: "texte", ref: "arrêté du 21 novembre 2002, annexe 1 ; arrêté du 22 mars 2026, article 4" },
    { t: "Lire \"CF 1 h\" comme \"R 60\" : coupe-feu, c'est EI (REI si l'élément porte), pas seulement R.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, § 1.1 et § 3.1" },
    { t: "Poser un isolant M1 à l'intérieur d'un conduit de ventilation en ERP : seul un isolant M0 ou A2-s1,d0 y est admis.", s: "texte", ref: "arrêté du 25 juin 1980, article CH 32, § 1" },
    { t: "Le manchon coupe-feu prévu au marché visait un tube en PVC, alors que le tube posé était en polypropylène : le PV ne couvrait pas ce qui était posé.", s: "cas" },
    { t: "Un plafond coupe-feu qui protège une charpente était décrit sans aucune traversée, alors que des gaines devaient le traverser.", s: "cas" },
    { t: "Prendre un PV périmé : un procès-verbal de résistance au feu vaut cinq ans, et doit être valide à la date de mise en œuvre.", s: "texte", ref: "arrêté du 22 mars 2026, articles 11 et 17" },
    { t: "Citer l'arrêté de 2004 sur la résistance au feu : il est abrogé, remplacé par celui du 22 mars 2026 pour les demandes déposées depuis le 1er octobre 2026.", s: "texte", ref: "arrêté du 22 mars 2026, articles 22 et 23" }
  ],

  confondre: [
    { titre: "Incombustible et M0", t: "Incombustible correspond à A1 ; M0 à A2-s1,d0, qui admet un peu de matière combustible.", s: "texte", ref: "arrêté du 21 novembre 2002 modifié, annexe 4, tableau IV-1" },
    { titre: "Pare-flammes et coupe-feu", t: "Le pare-flammes (E) arrête les flammes ; le coupe-feu (EI) arrête aussi la chaleur.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2" },
    { titre: "Stabilité et coupe-feu", t: "SF (R) ne vise que la tenue mécanique : un poteau stable au feu ne sépare rien.", s: "texte", ref: "arrêté du 22 mars 2026, annexe 2, préambule" },
    { titre: "Coupe-feu de traversée", t: "Le temps pendant lequel une gaine ou un conduit qui traverse une paroi satisfait au critère coupe-feu jusqu'à la paroi suivante ; le pare-flammes de traversée ignore la température côté non sinistré.", s: "texte", ref: "arrêté du 25 juin 1980, article CO 30, § 2" }
  ],

  vu_sur: [
    { date: "Novembre 2026", contexte: "Restaurant en ERP dans un centre commercial", fait: "Les manchons coupe-feu du marché étaient prévus pour des tubes en PVC ; la descente posée était en polypropylène. Un PV ne vaut que pour le matériau, le diamètre et l'épaisseur essayés : le point a été relevé avant la réception." }
  ],

  references: [
    { s: "texte", t: "Arrêté du 21 novembre 2002 modifié relatif à la réaction au feu des produits de construction et d'aménagement : classement M (annexe 2), Euroclasses (annexe 1), classements sans essai (annexe 3), correspondance M et Euroclasses (annexe 4, tableaux IV-1 à IV-3)." },
    { s: "texte", t: "Arrêté du 22 mars 2026 relatif aux performances de résistance au feu des produits, éléments de construction et d'ouvrages, qui abroge celui du 22 mars 2004 pour les demandes déposées depuis le 1er octobre 2026 : preuves et validité (articles 11 à 17), passage de SF, PF, CF à R, E, I (annexe 2)." },
    { s: "norme", t: "NF EN 13501-1, décembre 2018 (classes de réaction, s et d) et NF EN 13501-2, mai 2023 (R, E, I, durées, calfeutrements de trémie). Lues sous licence, reformulées." },
    { s: "texte", t: "Planchers : arrêté du 31 janvier 1986 modifié (habitation, articles 3 et 6) ; règlement ERP, article CO 12 ; code du travail, article R. 4216-24 ; arrêté du 30 décembre 2011 (IGH), article GH 9." },
    { s: "texte", t: "Isolants et traversées en ERP : arrêté du 25 juin 1980, articles CH 25, CH 27, CH 32 (conduits, calorifuges, rebouchage des trémies), CO 30 et CO 31 (conduits traversant les parois). Voir aussi les fiches du clapet coupe-feu et du bac à graisses." },
    { s: "fabricant", t: "Déclarations des performances des produits retenus (isolants, colliers, manchons, mastics) : ce sont elles qui fixent la classe réelle et les conditions de pose." }
  ]
};
