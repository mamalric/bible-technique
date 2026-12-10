# Journal

<!-- Dernière entrée en haut. Une entrée par session de travail ou par décision. Date au format AAAA-MM-JJ. -->

## 2026-12-10 : fiche GTB, depuis quand le renouvellement compte

- À la demande de l'utilisateur, la fiche GTB précise depuis quand un renouvellement du chauffage ou de la climatisation déclenche l'obligation BACS entre 70 et 290 kW : depuis le 9 avril 2023, date d'entrée en vigueur du décret n° 2023-259 qui a créé cette règle (frise du guide d'application, page 4). La rédaction de l'article R. 175-2 en vigueur du 1er juillet 2021 au 9 avril 2023 ne visait que les bâtiments de plus de 290 kW : un renouvellement plus ancien n'avance pas l'échéance du 1er janvier 2030.
- Report de la date dans le schéma de l'étape 8 (case à cocher et verdict), la frise, le cours, l'arbre de décision, l'essentiel et les chiffres ; une affirmation et un exemple de calcul ajoutés pour le cas inverse. 122 affirmations, dont 2 à vérifier.
- Contrôlé dans le panneau navigateur : verdicts du schéma et de l'arbre, frise sans chevauchement, 375 px sans défilement horizontal, aucune erreur. `node tests/verifier_bible.js` : 0 erreur. Non publié.

## 2026-12-10 : fiches "GTB, GTC et décret BACS" et "Les bases du feu"

- À la demande de l'utilisateur, deux nouvelles fiches pour débutant, chacune dans son commit sur `dev`. La première démêle BACS, GTB et GTC (et ce qu'on appelle à tort GTB), monte les trois étages d'une installation, lit les classes A à D de la NF EN ISO 52120-1 et ce qu'impose le décret BACS (R. 175-1 à R. 175-6 du CCH) selon la puissance et les dates. La seconde sépare réaction au feu (M0 à M4, Euroclasses, correspondance) et résistance au feu (SF, PF, CF et R, E, I), puis l'applique aux planchers, aux isolants de la CVC et aux traversées ; elle renvoie à la fiche du clapet sans la redire.
- Chacune a un cours de 12 étapes illustrées, un schéma interactif dessiné pour la bible (classes D à A avec panne de pompe et arrêt de la supervision ; une Euroclasse à composer et un élément au four minute par minute), un arbre de décision, les vérifications, les pièges et un cas vu sur affaire anonymisé. GTB : 120 affirmations, dont 2 à vérifier ; feu : 125, dont 3 à vérifier.
- Textes lus pour l'occasion : articles R. 175-1 à R. 175-6 du CCH, guide d'application du décret BACS, NF EN ISO 52120-1, arrêtés du 21 novembre 2002 (réaction) et du 22 mars 2026 (résistance), NF EN 13501-1 et 13501-2, règlements habitation, ERP, IGH et code du travail. Cinq textes ajoutés à la bibliothèque privée depuis le portail CSTB, lus sous licence et reformulés.
- La tuile "Régulation et GTB" de la liste en attente reste mise de côté : la nouvelle fiche ne traite pas la boucle de régulation elle-même. La carte gagne deux tuiles dans l'étape 4.
- Contrôlé dans le panneau navigateur : console vide, schémas manipulés dans tous leurs états, chaque verdict des deux arbres atteint, thèmes clair et sombre, 375 px sans défilement horizontal (un résultat de calcul trop long de la fiche GTB raccourci pour cela). `node tests/verifier_bible.js` : 0 erreur.
- Publié le même jour sur accord de l'utilisateur, avec la fiche du module de régulation de débit du 8 décembre (`main` sur 3b86b3b), déploiement réussi du premier coup ; contrôlé en ligne : neuf fiches à l'accueil avec leur vignette, fichiers servis en `?v=b5aabbb7`, schémas des deux nouvelles fiches manipulés, tous les dessins du cours rendus, aucune erreur. Cette note part avec la prochaine publication.

## 2026-12-08 : fiche "Module de régulation de débit (MR)"

- À la demande de l'utilisateur, nouvelle fiche sur les deux types de modules autoréglables : à membrane et à clapet et ressort, avec un schéma en coupe (curseur de pression, plage de chaque type, symbole de plan), les chiffres, un arbre de choix, les vérifications, les pièges et un cas vu sur affaire anonymisé.
- Sources : deux notices de fabricants lues le jour même ; 34 affirmations, dont 10 à vérifier. Aucune norme propre à ces appareils n'a été lue.
- À confirmer par l'utilisateur : l'attribution des deux symboles de plan à chaque type.
- Contrôlé dans le panneau navigateur : les deux types, dans la plage et hors plage, 375 px sans défilement horizontal, aucune erreur ; `node tests/verifier_bible.js` : 0 erreur. Commité sur `dev`, non publié.

## 2026-11-20 : du blanc sur le vert, et de vraies jauges

- À la demande de l'utilisateur, tout ce qui se pose sur le vert de l'accent passe du noir au blanc, le vert restant : numéros des rubriques, étape active du cours, boutons actifs des schémas, numéros des calculs, coches des listes, pastilles numérotées des schémas de ventilation et de local technique. Une seule variable porte cette encre, `--accent-encre`, désormais blanche dans les deux thèmes.
- À sa demande aussi, les curseurs des schémas (public et personnel de l'ERP, température du clapet, ouverture de la sorbonne, débits et pressions de la ventilation) ont un nouveau dessin, commun à toute la bible dans `bible.css` : une piste arrondie remplie de vert jusqu'au curseur, un curseur rond blanc cerclé de vert qui grossit au survol et au glissé, un halo vert au clavier. Ils s'affichaient avant avec le style natif du navigateur, une barre grise et un petit carré noir chez l'utilisateur.
- La part remplie est tenue par `bible.js` (variable `--rempli`) au glissé, et après tout clic ou ajout dans la page, puisque certains boutons des schémas posent eux-mêmes une valeur (réarmement du clapet, débits types de la ventilation). Firefox la dessine seul.
- Contrôlé dans Chromium (Playwright), servi en local : jauges de l'ERP au départ, glissées et au clavier, réarmement du clapet et débit type de la ventilation suivis par la part remplie, thèmes clair et sombre, numéros en blanc, aucun débordement en 375 px, aucune erreur. `node tests/verifier_bible.js` : 0 erreur, version des fichiers mise à jour. Publié le même jour sur accord de l'utilisateur, avec la version de l'icône d'onglet (`main` sur 7942cd2), déploiement réussi du premier coup ; contrôlé en ligne : icône d'onglet blanche servie en `?v=e8ab43d4`, numéros blancs, jauge de l'ERP remplie de vert, aucune erreur. Cette note part avec la prochaine publication.

## 2026-11-20 : l'icône d'onglet porte aussi une version

- Après la publication du livre blanc, l'utilisateur voyait toujours l'icône d'onglet au livre noir : le fichier en ligne était bien blanc, mais les navigateurs gardent longtemps les icônes d'onglet, et son adresse n'avait pas changé.
- Les pages appellent désormais aussi `favicon.svg`, `apple-touch-icon.png` et l'image d'aperçu `apercu.jpg` (balise `og:image`) avec `?v=<empreinte>`. L'empreinte de `tests/verifier_bible.js` couvre ces trois fichiers, images comprises : à chaque changement d'icône ou d'image, l'adresse change et navigateurs comme messageries vont chercher la nouvelle. Après `python src/generer_apercu.py`, le vérificateur demande donc `node tests/verifier_bible.js --version`.
- Contrôlé dans Chromium (Playwright), servi en local : icône d'onglet et icône d'écran d'accueil chargées avec leur version sur l'accueil et une fiche, aucune erreur. `node tests/verifier_bible.js` : 0 erreur.

## 2026-11-20 : le livre de l'emblème passe en blanc

- À la demande de l'utilisateur, le livre ouvert de l'emblème est blanc au lieu de noir sur la plaque verte, partout où il paraît : pastille de l'en-tête (`bible.css`, dans les deux thèmes), icône d'onglet (`favicon.svg`), icône d'écran d'accueil (`apple-touch-icon.png`) et image d'aperçu des liens (`apercu.jpg`), ces deux dernières régénérées par `python src/generer_apercu.py`.
- Contrôlé dans Chromium (Playwright) : pastille blanche en clair et en sombre, icône d'onglet et images vérifiées à l'oeil, aucune erreur. `node tests/verifier_bible.js` : 0 erreur, version des fichiers mise à jour. Les messageries gardent un temps l'ancien aperçu d'un lien déjà collé. Publié le même jour sur accord de l'utilisateur (`main` sur 8a7c47c), déploiement réussi du premier coup ; contrôlé en ligne : icône d'onglet, feuille de style (`?v=92d15a85`) et image d'aperçu au livre blanc. Cette note part avec la prochaine publication.

## 2026-11-20 : un vrai bouton de thème

- À la demande de l'utilisateur, le bouton lune et soleil est refait. Il était un ovale de bouton d'onglet avec un pictogramme de 16 px perdu au milieu ; c'est maintenant un carré de 38 px aux coins doux, comme les boutons du portail b27-hub, avec un pictogramme de 18 px.
- Il montre toujours le thème où il mène (la lune en clair, le soleil en sombre) : les deux pictogrammes Lucide sont posés l'un sur l'autre, l'un sort en tournant pendant que l'autre entre. Son nom dit l'action ("Passer en thème sombre" ou "clair"), lu aussi par les lecteurs d'écran, avec un contour visible au clavier.
- Au clic, le nouveau thème s'ouvre en cercle depuis le bouton (View Transitions, Chrome et Edge) ; ailleurs, ou si le poste demande moins d'animations, il se pose d'un coup.
- Contrôlé dans Chromium (Playwright) : les deux états, le cercle à mi-course, la bascule au clavier, la bascule immédiate quand le poste demande moins d'animations, aucun défilement horizontal en 375 px, aucune erreur. `node tests/verifier_bible.js` : 0 erreur, version des fichiers mise à jour. Publié le même jour sur accord de l'utilisateur (`main` sur 7fd2ebc), déploiement réussi du premier coup ; contrôlé en ligne : bouton de 38 px, bascule aller et retour, fichiers en `?v=8f6f59a1`, aucune erreur. Cette note part avec la prochaine publication.

## 2026-11-20 : thème clair par défaut

- À la demande de l'utilisateur, la bible s'ouvre désormais en clair, comme les autres outils B27 (le portail b27-hub l'est déjà). Le sombre reste à un clic et le choix est mémorisé par le navigateur (`bible-theme`) : qui l'avait choisi le garde, qui n'avait rien choisi passe au clair.
- Le thème est posé par un court script dans l'en-tête de `index.html` et `fiche.html`, avant la feuille de style, pour éviter un éclair sombre au chargement ; `bible.js` applique le même défaut. Les couleurs ne changent pas : celles du clair existaient déjà.
- Contrôlé dans Chromium (Playwright) sur un navigateur neuf : accueil et fiche du clapet en clair dès le premier rendu, bascule en sombre mémorisée d'une page à l'autre, retour au clair, aucune erreur. `node tests/verifier_bible.js` : 0 erreur, version des fichiers mise à jour. Publié le même jour sur accord de l'utilisateur (`main` sur 7399078), déploiement réussi du premier coup ; contrôlé en ligne sur un navigateur neuf : accueil et fiche du clapet en clair, fichiers en `?v=8d99e038`, aucune erreur. Cette note part avec la prochaine publication.

- Publication des pictogrammes Lucide (entrée suivante) : faite le 20 novembre sur accord de l'utilisateur (`main` sur 9d9bc0b), déploiement réussi du premier coup, tracés Lucide servis en ligne.

## 2026-11-20 : les pictogrammes de la bible viennent de Lucide

- L'utilisateur avait demandé le 19 novembre que les SVG soient repris de Lucide (https://lucide.dev/icons/). La demande visait la bible, la session étant la sienne ; elle avait été appliquée par erreur au portail b27-hub. Rectifié ici.
- Les 16 pictogrammes de `bible.js` (tuiles des domaines, recherche, thème, colonnes de vérification, pièges, retour), dessinés à la main, sont remplacés par des tracés Lucide 1.68 copiés tels quels depuis le catalogue, le nom de l'icône Lucide en commentaire : vent wind, flamme flame, flocon snowflake, gouttes droplet, bouclier shield-check, thermometre thermometer, eclair zap, livre book-text, loupe search, soleil sun, lune moon, plan file-check (colonne Au VISA), casque hard-hat, cle key (À la réception), alerte triangle-exclamation-point, retour chevron-left. L'emblème book-open l'était déjà.
- Restent dessinés à la main, faute de décision : les 52 pictogrammes techniques des schémas (`window.BIBLE_ICONES` dans `schemas/clapet.js`, `local-technique.js`, `sorbonne.js`, `ventilation.js` : fusible, lame, joints, piquage, registre, silencieux, CTA...), les vignettes des cartes de fiche et les schémas eux-mêmes, dessins techniques que Lucide ne couvre pas. Décision de l'utilisateur le même jour : ils restent dessinés à la main, une icône générique dirait moins bien la pièce. Le portail b27-hub garde de son côté ses six icônes passées à Lucide, à sa demande.
- Contrôlé dans l'aperçu local : tuiles des domaines, colonnes de vérification et pièges de la fiche bac à graisses, console vide. Les 17 tracés comparés au catalogue Lucide : tous identiques. `node tests/verifier_bible.js` : 0 erreur, version des fichiers mise à jour.

## 2026-11-20 : les fichiers portent une version, plus de mélange avec le cache

- Juste après la publication de l'icône d'onglet, l'utilisateur voyait la nouvelle icône d'onglet mais toujours l'ancien "B" dans l'en-tête : la page était neuve, mais `bible.js` venait encore du cache de son navigateur (GitHub Pages autorise 10 minutes de cache, et il l'avait chargé juste avant la mise en ligne). Un tel mélange peut aussi casser une page, si elle attend un script plus récent que celui du cache.
- Correction : `index.html` et `fiche.html` appellent `bible.css`, `donnees/registre.js` et `bible.js` avec `?v=<empreinte>`, et `bible.js` passe la même aux fiches et aux schémas qu'il charge. L'empreinte (8 caractères) est tirée du contenu de ces fichiers par `tests/verifier_bible.js` : elle change d'elle-même à chaque modification. Le vérificateur sort en erreur si les pages portent une empreinte périmée, et `node tests/verifier_bible.js --version` l'écrit.
- Contrôlé dans Chromium (Playwright), servi en local et ouvert en fichier : accueil avec le livre, fiche du clapet et son schéma chargés avec la même version, aucune erreur. `node tests/verifier_bible.js` : 0 erreur. Publié le même jour sur accord de l'utilisateur (`main` sur f4bf821), déploiement réussi du premier coup ; contrôlé en ligne : les deux pages appellent leurs fichiers en `?v=211d2ea4`, la fiche du clapet charge sa fiche et son schéma avec la même version, console vide. Cette note part avec la prochaine publication.

## 2026-11-19 : icône d'onglet, aperçu des liens et emblème du livre ouvert

- L'utilisateur a relevé que la bible n'avait ni icône d'onglet ni aperçu quand on colle son lien dans une messagerie. Les deux pages n'avaient ni `link rel="icon"` ni balises Open Graph.
- Emblème : à sa demande, le "B" de la pastille d'en-tête devient le livre ouvert de Lucide (book-open, https://lucide.dev/icons/book-open, tracé fourni par l'utilisateur), clé `embleme` des pictogrammes de `bible.js`. Le même tracé fait l'icône d'onglet et l'image d'aperçu.
- Icône d'onglet : `favicon.svg`, le livre en encre sombre sur une plaque au vert de l'accent ; `apple-touch-icon.png` (180 x 180) pour l'écran d'accueil d'un téléphone.
- Aperçu des liens : `apercu.jpg` (1200 x 630), dans la famille de celui du portail b27-hub : fond sombre sur papier millimétré estompé, plaque verte au centre pour survivre au recadrage carré des vignettes, titre, accroche, les six badges de source à leurs couleurs et l'adresse du site. Balises `og:*` et `twitter:card` dans `index.html` (avec `og:url`) et `fiche.html` (sans `og:url`, pour que le lien d'une fiche garde son adresse ; les messageries ne lancent pas le script qui remplit la fiche, elles montrent donc l'aperçu commun).
- Les images se régénèrent avec `python src/generer_apercu.py`, depuis `src/apercu.html` et `src/icone-ios.html`, par le Chromium de Playwright (Edge sans fenêtre ne rendait aucune capture sur le poste).
- Contrôlé dans l'aperçu local : les trois fichiers servis, la pastille au livre sur l'accueil et sur une fiche, en thème sombre et clair, console vide. `node tests/verifier_bible.js` : 0 erreur. La carte ne bouge pas : aucune étape n'a changé d'état.
- Publié le 20 novembre 2026 sur accord de l'utilisateur (`main` sur c67a0d7), déploiement GitHub Pages réussi du premier coup. Contrôlé en ligne : `favicon.svg`, `apple-touch-icon.png` et `apercu.jpg` servis, balises Open Graph présentes sur les deux pages, pastille au livre dans `bible.js`. Reste à voir l'aperçu en collant le lien dans Teams ou WhatsApp (Teams garde un aperçu en cache quelque temps). Cette note part avec la prochaine publication.

## 2026-11-06 : normes CSTB lues pour les autres fiches

- L'utilisateur a accepté que l'accès CSTB du bureau d'études (Batipédia, Reef) serve aux normes restées non lues des autres fiches. Il s'est connecté lui-même. Les PDF et leur texte restent dans `prive/sources`, ignoré par git : rien n'est versé au dépôt, tout est reformulé avec le numéro de paragraphe, jamais recopié.
- Téléchargement : à sa demande, plus de boîte de dialogue par norme. Les PDF sont lus dans la page de Batipédia par script, puis regroupés en un seul ZIP : une seule confirmation pour tout le lot.
- Normes lues : NF EN 13501-3 (août 2025), NF S 61-937-1 (décembre 2003), NF S 61-937-5 (mars 2012), NF S 61-932 (décembre 2024, avec l'amendement A1 de mai 2026), NF S 61-934 (1991), NF S 61-940 (2000), NF EN 378-1+A1 et NF EN 378-3+A1 (octobre 2020), NF C 13-100 (avril 2015), DTU 65.3 (NF P 52-211-1, mai 1993), NF EN 14175-2 (octobre 2003), XP CEN/TS 14175-5 (août 2010), NF EN 1825-1 (décembre 2004) et son complément national NF P 16-500-1/CN (janvier 2007).
- Absentes de l'abonnement, donc toujours non lues : NF EN 15650, NF EN 1366-2, NF X 15-206, NF X 15-211, et les parties 1, 3, 4 et 6 de la NF EN 14175.
- Clapet coupe-feu :
  - le classement S et i↔o renvoient à la NF EN 13501-3 ;
  - la fermeture en moins de 30 secondes vient de la NF S 61-937-5 ;
  - émission et rupture s'appuient sur la NF S 61-937-1 (§ 6.2.3), et la surveillance obligatoire des lignes à émission sur la NF S 61-932 (§ 7.1) ;
  - ajouts : catégorie des câbles de télécommande, aucune ligne dans une gaine (§ 4.5), rupture réservée aux DAS dont un déclenchement intempestif est sans danger (§ 9.3.1), retour de position obligatoire pour un clapet commun à plusieurs zones (§ 9.3.2.1) ;
  - correction : la "sécurité positive" était attribuée à tort à la NF S 61-937-1, où le mot n'apparaît pas ; elle renvoie maintenant à la NF S 61-937-5 (§ 7 et § 10.3).
- Locaux techniques :
  - salle des machines frigorifique : arrêt d'urgence dehors et dedans (§ 5.6), ventilation d'urgence à deux commandes (§ 5.13.3), détecteur au point bas ou haut selon le fluide (§ 9.2), d'après la NF EN 378-3 ;
  - nouvelle ligne : les quatre classes d'emplacement de la NF EN 378-1 ;
  - le seuil ICPE de 300 kg (rubrique 1185) n'est confirmé que par des sources secondaires : il passe sur sa propre ligne et reste à vérifier ;
  - le poste de livraison renvoie à la NF C 13-100 et le sous-sol au DTU 65.3.
- Sorbonne :
  - ajouts tirés de la NF EN 14175-2 : ouverture de travail (500 mm de préférence, 600 mm au plus), vitre et butée, indicateur de débit, alimentations, marquages et manuel ;
  - ajouts tirés de la TS 14175-5 : distances d'implantation, air calme devant la façade et hauteur sous plafond, sorbonne mise à l'arrêt ;
  - correction : la norme européenne n'est pas "sans seuil", elle laisse le seuil de confinement aux normes nationales (§ 8.1).
- Bac à graisses :
  - la liste des tailles nominales vient maintenant de la NF EN 1825-1 (§ 4), et non plus de la note du GRAIE ;
  - ajouts tirés de la même norme : définition de la taille nominale, diamètres minimaux des tuyaux (tableau 1, jusqu'à DN 200), chute d'au moins 70 mm, stockage d'au moins 40 litres par unité de taille, couvercles étanches aux odeurs, plaque d'identification, notice du fabricant.
- Badges, avant puis après :
  - clapet : 99 affirmations dont 13 à vérifier, puis 103 dont 9 ;
  - locaux : 118 dont 31, puis 121 dont 29 ;
  - sorbonne : 90 dont 1, puis 97 dont 1 ;
  - bac à graisses : 149 dont 6, puis 152 dont 5.
- Vérificateur à 0 erreur. Contrôlé dans le navigateur à 375 px : console vide, pas de défilement horizontal. Les modes émission et rupture du clapet, câble coupé compris, affichent leurs nouveaux badges, ainsi que les pastilles du groupe froid.
- Carte : tuiles du clapet, des locaux, de la sorbonne et du bac à graisses mises à jour, sous-titre raccourci. La version 2 reste en brouillon.
- Publié le même jour sur accord de l'utilisateur : `main` avancé sur `dev` (48745d7) et poussé. Le déploiement de GitHub Pages a échoué deux fois côté GitHub ("Deployment failed, try again later"), et la relance d'un déploiement échoué est restée bloquée en file. Une nouvelle construction demandée par l'API `pages/builds` a réussi. Contrôlé en ligne : les quatre fiches montrent les nouvelles lignes, la console est vide.
- Normes rangées pour les fiches à venir de la liste de mots clés : 26 PDF et leur texte dans `prive/sources/pour-plus-tard` (salles propres, zones à environnement maîtrisé, ventilation et réseaux de conduits, désenfumage, chauffage, froid, GTB, réseau de chaleur), téléchargés en un seul ZIP. NF EN 14511-1 n'a pas de PDF sur Batipédia. Absentes de l'abonnement : NF EN 1822, NF EN ISO 29463, NF EN ISO 16890, NF EN 1886, NF EN 13053, NF EN 15232, NF EN ISO 14644-2, -3 et -7.
- Reste à faire : relire la rubrique 1185 dans la nomenclature des ICPE.

## 2026-11-06 : fiche bac à graisses

- Demande de l'utilisateur, transmise par la session d'une affaire en cours : une fiche sur les bacs à graisses, qu'il maîtrise mal. Les questions soulevées sur cette affaire ont fixé le plan : rang des textes, pentes, matériaux et températures, raccordements et ventilation, vidange et aspiration, taille nominale et changement de taille, coupe-feu des traversées en ERP.
- Fiche `bac-a-graisses` : un cours de 13 étapes pour débutant, en quatre parties (comprendre, le choisir, le réseau qui y mène, l'entretenir), puis la fiche complète. Schéma `graisses` : une coupe du séparateur, entre la cuisine et l'égout, avec deux cas d'eau (tiède, ou très chaude avec détergents). On fait passer le temps jusqu'à ce que les graisses partent à l'égout, puis on vidange. Dix dessins pour le cours, dont un calculateur de taille nominale et une règle des diamètres de CO 31. Vignette `graisses` dans `bible.js`. L'arbre de décision dit si une traversée doit tenir au feu en ERP.
- Sources :
  - lues sous la licence CSTB du bureau d'études et reformulées, jamais recopiées : NF EN 1825-2 de novembre 2002 (§ 1 à 8), NF DTU 60.11 P2 (§ 6.1 et 6.3), NF DTU 60.1 P1-1-2 (§ 5.4) et P1-2 (§ 4.1), NF DTU 60.33 P1-2 (§ 3.1), et l'Avis Technique d'un tube PP d'évacuation ;
  - lus sur Légifrance : CO 31 dans sa version du 8 octobre 2008 et CO 32, le code de la santé publique (L1331-7-1, L1331-10, L1331-15), l'arrêté du 21 décembre 2007 et le décret n° 2009-697, article 17 ;
  - trois règlements d'assainissement de collectivités, une note de veille du GRAIE (2006), et des fiches de fabricants.
- NF EN 1825-1 n'a pas été lue : la liste des tailles nominales vient de la note du GRAIE.
- Points tranchés par les textes :
  - la NF EN 1825-2 demande 2 % de pente en amont du séparateur (§ 7.3), quand aucune règle locale n'en dispose autrement ; les DTU donnent 1 % pour les évacuations ordinaires ;
  - le passage de la verticale à l'horizontale se fait par deux coudes à 45° séparés d'au moins 250 mm, puis une longueur droite d'au moins 10 fois le diamètre ;
  - il faut une ventilation de plus si la plus proche est à plus de 10 m en amont (§ 7.4) ;
  - la vidange se fait au moins une fois par mois, sauf autre prescription (§ 8) ;
  - l'Avis Technique du tube PP lu ne vise pas les cuisines industrielles, alors que la page de son fabricant admet les eaux grasses de restauration avec des joints NBR : l'écart est signalé dans les pièges ;
  - le PVC pression est un tube d'eau potable, que le DTU du PVC d'évacuation ne cite pas comme tube ;
  - un fourreau coupe-feu pour câbles ne vaut pas pour des tubes.
- Site public : aucun fabricant n'est nommé. Les noms de l'affaire et des fabricants cités sont ajoutés à `prive/noms-interdits.txt`, et le cas en clair va dans `prive/traces.md`.
- Badges : 149 affirmations, dont 6 à vérifier. Vérificateur à 0 erreur. Contrôlé dans le navigateur :
  - console vide ;
  - les deux modes du schéma, le temps qui passe et la vidange fonctionnent ;
  - le calculateur donne NS 4 pour 200 repas et NS 10 pour 600 repas à plus de 60 °C ;
  - les neuf verdicts de l'arbre sont atteints ;
  - pas de défilement horizontal à 375 px sur les 13 étapes ;
  - le thème clair reste lisible, et la carte et la vignette s'affichent sur l'accueil.
- Carte, version 2 toujours en brouillon :
  - la tuile d7 "Bac à graisses" est ajoutée, en cours ;
  - la zone des fiches disponibles s'agrandit d'une rangée, et les zones du bas descendent d'autant ;
  - la tuile du cours indique 6 fiches.
- La session de l'affaire a ajouté à son journal la ligne "fiche bible ajoutée", avec les points des § 7.2 et 7.3 utiles à la réception.
- Sur accord de l'utilisateur, `main` avancé sur `dev` et poussé avec le compte `mamalric` (commit d041388) ; déploiement GitHub Pages réussi, plus lent que d'habitude.
- Contrôlé sur le site en ligne, à 375 px : les 13 étapes s'ouvrent sans défilement horizontal, le schéma réagit, les 6 badges "à vérifier" s'affichent, console vide.
- Carte : la tuile d7 passe à "en ligne" ; elle reste en cours, car 6 affirmations sont à vérifier.
- Reste à faire : demander si l'accès CSTB peut servir aux normes restées non lues des autres fiches.

## 2026-11-06 : douze fiches à venir, carte version 2 en brouillon

- L'utilisateur donne une liste de mots clés à développer dans la bible : chauffage, climatisation, ventilation et traitement d'air, désenfumage, production et distribution d'énergie, régulation et GTB, installations CVC complexes selon les typologies de bâtiments, gestion de pression, filtration absolue, mesure d'empoussièrement, salles à environnement contrôlé, salles blanches, réseau de chaleur urbain ou de froid.
- Ce que les fiches en ligne couvrent déjà : la ventilation (cours de 17 étapes), le réseau de chaleur et la sous-station vus depuis le local technique, le désenfumage cité seulement par le clapet et les ERP. Rien sur les salles propres, la filtration absolue, la cascade de pression, la GTB ou l'empoussièrement.
- Découpage proposé, une fiche par notion qu'on cherche sous ce nom : réseau de chaleur et de froid, les bases du chauffage, les bases de la climatisation, production et distribution (réseau hydraulique), régulation et GTB, installations complexes (une fiche par typologie), traitement d'air (la CTA, suite des bases de la ventilation), désenfumage, salle propre (salles blanches et zones à environnement contrôlé réunies), filtration absolue, gestion de pression, mesure d'empoussièrement.
- Carte : version 2 en brouillon. Une zone "À venir" est ajoutée à droite, pour que la carte reste lisible en A3 paysage sans déplacer les tuiles existantes : douze tuiles à faire, avec des liens en pointillé de la salle propre vers la filtration, la pression et la mesure. La tuile "Fiches suivantes" devient "Autres fiches" (plomberie, thermique, électricité). Quatre questions ouvertes : l'ordre, le sens de "mesure d'empoussièrement", le découpage de "production et distribution", les typologies à traiter d'abord.
- Le même jour, après une précision de l'utilisateur : la mesure d'empoussièrement est lue comme le comptage de particules en salle propre, vu les mots qui l'entourent dans la liste. L'ordre proposé change : la salle propre et ses trois fiches liées d'abord (filtration absolue, gestion de pression, mesure d'empoussièrement), puis le traitement d'air et le désenfumage, puis la régulation, les bases du chauffage et de la climatisation, la distribution, le réseau de chaleur et les installations complexes. Les tuiles de la zone "À venir" sont rangées dans cet ordre, colonne de gauche puis de droite. Il reste trois questions ouvertes.
- Puis l'utilisateur met la liste en attente : il proposera d'autres sujets, et le développement se fera plus tard. Les douze tuiles passent à "mis de côté", la zone devient "En attente", et la version 2 reste un brouillon non validé. Aucune fiche n'a été commencée.
- Reste à faire : rien sur cette liste avant que l'utilisateur la reprenne ; à la reprise, ajouter ses nouveaux sujets à la carte, trancher les questions ouvertes, faire valider la version 2.

## 2026-11-05 : pas d'accès aux normes payantes

- L'utilisateur répond que B27 n'a pas d'accès aux normes payantes. NF EN 13501-3, NF S 61-937, NF X 15-206, NF X 15-211 et NF EN 14175 restent donc non lues, sauf achat ou document apporté par l'utilisateur. Rien n'a été acheté ; les prix relevés sont dans l'entrée du 3 novembre.
- Conséquence sur les fiches : les références qui citaient une norme sans dire qu'elle n'avait pas été lue le disent maintenant. Fiche `clapet-coupe-feu` : NF EN 15650, NF S 61-937 et les normes du SSI. Fiche `sorbonne` : NF EN 14175. Fiche `locaux-techniques` : NF EN 378, NF C 15-100, NF C 13-100, NF P 52-211.
- Fiche `clapet-coupe-feu`, ligne sur la déclaration des performances et les PV : badge "norme" remplacé par "fabricant", car c'est dans ces documents qu'elle a été lue, comme dans le cours.
- Constat : sur les 57 affirmations "à vérifier" du site, une seule cite une norme, la NF C 13-100, en simple renvoi.
- Carte : la question de l'abonnement est retirée, la zone "Questions ouvertes" indique qu'il n'y en a plus. La version validée reste la version 1, et les comptes de badges "à vérifier" ne changent pas.
- Sur accord de l'utilisateur, `main` avancé sur `dev` et poussé avec le compte `mamalric` (commit ffeeb77) ; déploiement GitHub Pages réussi.
- Contrôlé sur le site en ligne, à 375 px : les quatre mentions "non lue" et le badge Fabricant du clapet s'affichent, pas de défilement horizontal, console vide sur les fiches clapet, sorbonne et locaux techniques.

## 2026-11-05 : corrections du 3 novembre publiées

- Sur accord de l'utilisateur, `main` avancé sur `dev` et poussé avec le compte `mamalric` (commit 6713cf6) ; déploiement GitHub Pages réussi.
- Contrôlé sur le site en ligne, à 375 px : phrase d'accueil et description alignées, densités des magasins dans la fiche ERP, ligne EI 120-S dans le cours du clapet, date du 1er juin 2027 dans la fiche des locaux techniques, recherche "surface de vente", console vide, pas de défilement horizontal sur les pages vues.
- Reste à faire : savoir si B27 a un abonnement COBAZ pour lire les normes payantes.

## 2026-11-03 : article M 2, accès aux normes, textes alignés, branche archivée

- Fiche `erp` : article M 2 lu sur Légifrance, version en vigueur depuis le 1er décembre 2017 (arrêté du 15 novembre 2017). Une personne pour 3 m² de surface de vente en sous-sol, au rez-de-chaussée et au 1er étage, 6 m² au 2e étage, 15 m² au-dessus ; 9 m² en faible densité ; 5 m² de mail et 6 m² en boutique de moins de 300 m² dans un centre commercial. Le badge "à vérifier" est levé et la référence corrigée : le cours citait à tort l'arrêté du 13 juin 2017.
- Fiche `clapet-coupe-feu` : l'annexe 2 de l'arrêté du 22 mars 2026, gratuite sur Légifrance, définit E, I, ve, ho et le sens du feu, et devient la source de ces lettres à la place de NF EN 13501-3. Elle apporte deux règles ajoutées au cours : en coupe-feu, un clapet n'est admis qu'avec le classement S, et sa pression de service ne dépasse pas celle de l'essai. Le S lui-même n'y est pas défini : son sens reste lu dans des documents de fabricants.
- Fiche `clapet-coupe-feu` : MS 53, MS 59, MS 60 et MS 69 lus en version en vigueur. Ils ne définissent ni la position de sécurité, ni la sécurité positive, ni l'émission et la rupture : ces points restent sourcés par des certificats NF, des procès-verbaux de DAS et une notice de CMSI.
- Fiche `locaux-techniques` : son piège sur les anciennes versions signale que l'arrêté du 22 mars 2026 vaut pour les demandes déposées depuis le 1er octobre 2026, et que l'arrêté du 19 février 2026 modifiera CO 28 et EL 5 pour les demandes déposées à partir du 1er juin 2027.
- Normes : aucune n'a pu être lue. Aucune copie sur le OneDrive, aucun accès gratuit indiqué sur la boutique AFNOR. La gratuité légale ne vise que les normes rendues obligatoires, et NF S 61-937-5 n'est qu'une présomption de conformité dans CH 32. L'extrait gratuit de NF S 61-937-5 ne s'est pas ouvert dans le navigateur intégré. Éditions en vigueur et prix relevés le 3 novembre 2026, offre proposée par défaut (numérique, 3 utilisateurs) :
  - NF EN 13501-3, août 2025, 30 pages : 281,74 € HT ;
  - NF S 61-937-1, décembre 2003, 10 pages : 156,40 € HT ;
  - NF S 61-937-5, mars 2012, 6 pages : 84,17 € HT ;
  - NF X 15-206, août 2023, 6 pages : 84,17 € HT ;
  - NF X 15-211, mai 2009, 13 pages : 196,99 € HT ;
  - NF EN 14175-3, mai 2019, 30 pages : 281,74 € HT, une partie sur six.
- Pistes d'accès, restées à confirmer : un abonnement COBAZ chez B27, ou une consultation sur rendez-vous dans une délégation AFNOR, vue seulement dans des programmes de 2017 à 2019. Rien n'a été acheté.
- Textes alignés sur la description du portail : phrase d'accueil dans `bible.js`, description dans `index.html`, `pitch`, `tags` et objectif dans `FICHE.md`, description du dépôt GitHub, déjà changée en ligne. Les tuiles de domaine de l'accueil gardent Plomberie et Thermique : ce sont des rubriques de classement, pas la description du site. La description de la skill garde aussi ces mots, qui servent à la déclencher.
- Branche `backup/avant-anonymisation` : 7 commits du 27 octobre 2026, jamais poussés, sans ancêtre commun avec `dev`. Elle est archivée dans `prive/backup-avant-anonymisation.bundle` (ignoré par git), restauration essayée (même commit, mêmes fichiers), puis supprimée : plus de risque de la pousser par erreur, et rien de perdu. La commande de relecture est dans `prive/traces.md`.
- Carte : deux questions ouvertes retirées, la troisième devient celle de l'abonnement COBAZ. Tuiles d1 et d2 mises à jour.
- Badges : 99 affirmations dont 13 à vérifier pour le clapet, 89 dont 4 pour les ERP, 118 dont 31 pour les locaux techniques.
- Reste à faire : publier sur accord de l'utilisateur ; savoir si B27 a un abonnement COBAZ.

## 2026-11-03 : cours clapet, ERP et locaux techniques publiés

- Sur accord de l'utilisateur, `main` avancé sur `dev` et poussé avec le compte `mamalric` (commit 7b68f6a) ; déploiement GitHub Pages réussi.
- Contrôlé sur le site en ligne, à 375 px : les 10, 9 et 11 étapes s'ouvrent sans défilement horizontal, le fusible et les seuils par type réagissent, console vide.
- Carte : les tuiles d1, d2 et d3 passent à "en ligne". Elles restent en cours, car des affirmations sont encore à vérifier.
- Reste à faire : lire M 2 en vigueur, NF EN 13501-3 et NF S 61-937 ; trancher les trois questions ouvertes de la carte.

## 2026-11-03 : cours pour débutant dans les fiches clapet, ERP et locaux techniques

- À la demande de l'utilisateur, les trois fiches qui n'en avaient pas reçoivent la rubrique `cours`, au même format que les bases et la sorbonne : une étape par écran, un dessin, des phrases courtes, chaque mot défini à son arrivée, une image de la vie courante, une phrase à retenir, un exemple chiffré à la fin. Le moule ne change pas.
- Fiche `clapet-coupe-feu` : cours de 10 étapes en trois parties (le problème, lire et choisir, sur le chantier). Dessins à manipuler : la gaine avec et sans clapet, le fusible au curseur, l'émission et la rupture avec le câble à couper.
- Fiche `erp` : cours de 9 étapes en deux parties (comprendre, compter et classer). Dessins à manipuler : les quatorze lettres, les seuils de la 5e catégorie par type. Exemple complet d'un restaurant, N 4 ou N 5 selon la surface.
- Fiche `locaux-techniques` : cours de 11 étapes en deux parties (les locaux, les règles). Dessins à manipuler : l'air et l'eau selon le local, l'accès au sous-sol selon la température du primaire. Exemple complet d'une sous-station de 400 kW.
- Textes lus sur Légifrance dans leur version en vigueur :
  - règlement ERP, arrêté du 25 juin 1980 : CH 32 et CH 33 (version du 1er août 2025), GN 1, GN 2, PE 1 à PE 4 (PE 2 en version du 1er janvier 2026), N 2 (version de février 2022), W 2, GE 4 ;
  - code de la construction et de l'habitation : R143-19, R143-34 à R143-44 ;
  - MS 53, CO 24 et CO 25 sont cités d'après des extraits de Légifrance, dans des versions dont la date n'a pas été confirmée.
- Autres sources ajoutées : deux supports de formation de la DREAL Normandie (classement et contrôle des ERP), un document de la préfecture de la Vienne, un guide de la préfecture de l'Aude (2016), une fiche de la préfecture de Tarn-et-Garonne, deux guides du Cerema sur les réseaux de chaleur (2014 et 2019), une fiche technique de fabricant de clapets.
- Ce que ces textes ont corrigé dans les fiches existantes :
  - clapet : quand les dispositions du type exigent un SSI de catégorie A ou B, seuls les télécommandés sont admis au droit des parois de compartimentage (CH 32 § 6). La fiche disait seulement que le coordinateur SSI choisit. Son avis d'octobre 2026 reste cité, pour les autres cas ;
  - clapet : le type H de l'arbre de décision n'existe pas dans GN 1, il est retiré ;
  - clapet : une fiche de fabricant lue annonce un fusible de 72 °C alors que CH 32 dit 70 °C. La fiche le signale, à regarder au VISA ;
  - ERP : seul s'ajoute au public le personnel qui n'a pas de dégagements indépendants (GN 1), et non tout le personnel. La fiche, son arbre et le schéma de tête sont corrigés ;
  - ERP : pour un restaurant assis, le principe est la déclaration contrôlée des places, limitée à une personne pour 2 m² ; une personne par m² ne vaut qu'à défaut (N 2) ;
  - ERP : la densité des magasins lue dans un document de préfecture est ancienne. M 2 a été réécrit en 2017 : le repère cité reste à vérifier, faute d'avoir lu l'article en vigueur.
- Badges, cours compris : 97 affirmations dont 13 à vérifier pour le clapet (14 sur 37 avant), 89 dont 5 pour les ERP (19 sur 35 avant), 118 dont 31 pour les locaux techniques (22 sur 52 avant).
  - Clapet : 5 anciens "à vérifier" levés. NF EN 13501-3 et NF S 61-937 ne sont pas lues directement : ce qui en est dit vient de documents de fabricants.
  - ERP : 15 anciens "à vérifier" levés.
  - Locaux techniques : 1 ancien "à vérifier" levé, 10 ajoutés par le cours. Ce sont surtout des explications générales et des prescriptions de réseaux. Aucun texte lu ne définit le local technique en général ni le degré coupe-feu d'une sous-station.
- Contrôles :
  - `node tests/verifier_bible.js` : 5 fiches, 0 erreur, 0 alerte ;
  - dans le navigateur : toutes les étapes des trois cours, leurs dessins et commandes, thèmes clair et sombre, 375 px sans défilement horizontal sur chaque étape, recherche à l'accueil ("calfeutrement", "dégagement", "échangeur", "sous-station", "clapet"), console vide.
- Carte : tuiles d1, d2 et d3 mises à jour, tuile c2 "dans les 5 fiches", question sur les cours retirée et questions renumérotées. La version validée reste la version 1.
- Reste à faire : publier sur accord de l'utilisateur ; lire M 2 en vigueur, NF EN 13501-3 et NF S 61-937 ; trancher les trois questions ouvertes de la carte.

## 2026-11-03 : carte du parcours

- Demande de l'utilisateur : remplir la carte, restée au modèle vierge depuis la création du projet. `CARTE.json` passe en version 1. `CARTE.pdf`, `CARTE.dxf` et `CARTE.png` sont générés : "CONTRÔLES : aucune alerte", rendu regardé.
- Quatre étapes : une notion entre dans la bible ; le lecteur arrive ; lire une fiche ; les fiches disponibles. Plus les zones "mis de côté" et "questions ouvertes".
- États :
  - en vert, ce qui a été vu dans le site qui tourne, y compris les cases à cocher, la bascule de thème et la rubrique "vu sur les affaires", revues sur le site public avant de les marquer ;
  - en ocre, les cinq fiches en ligne : chacune garde des affirmations "à vérifier", dont le nombre est sur sa tuile ;
  - en blanc pointillé, ce qui est hors du site : sources, Claude Code, `prive/`, publication, GitHub Pages, portail b27-hub ;
  - en bordeaux, les fiches à venir ;
  - en gris, la carte du hub à passer de bêta à en ligne, et les retouches de forme annoncées à la création.
- Questions ouvertes portées sur la carte : un cours pour les trois autres fiches ; l'alignement du texte qui cite encore les métiers ; la suppression de `backup/avant-anonymisation` ; l'accès aux normes non lues.
- Validée par l'utilisateur le 2026-11-03 : la carte fait foi désormais, et ses questions ouvertes restent à trancher.
- Commité sur `dev` seulement, pas poussé : le site en ligne ne change pas.

## 2026-11-03 : cours pour débutant dans les fiches bases de la ventilation et sorbonne

- Retour de l'utilisateur sur les deux fiches du jour : trop légères, il faut le considérer comme débutant et tout réexpliquer. La fiche des bases devient un vrai cours, et la fiche sorbonne reçoit le sien.
- Moule : nouvelle rubrique facultative `cours` dans `bible.js`, `bible.css` et `tests/verifier_bible.js`.
  - Une étape à la fois, avec des numéros cliquables, un sommaire, un bouton vers l'étape suivante. Le lien `fiche.html?f=<fiche>#<étape>` ouvre une étape précise, et le navigateur retient la dernière étape vue.
  - Une étape peut avoir une introduction, un dessin (`BIBLE_DESSINS`, dans le fichier du schéma), des lignes, des tuiles avec icône (`BIBLE_ICONES`), un calcul pas à pas, une image pour se représenter la notion, et une phrase à retenir.
  - Le vérificateur contrôle chaque étape et compte ses affirmations. "comme" et "retenir" ne portent pas de badge : le premier est une image sans chiffre ni règle, le second redit une ligne badgée de l'étape.
  - Les fiches clapet, ERP et locaux techniques n'ont pas de cours et ne changent pas : contrôlé dans le navigateur.
- Fiche `bases-ventilation` : cours de 17 étapes en quatre parties (pourquoi ventiler, comment ça marche, dimensionner, en pratique), et un exemple complet sur une salle de réunion de 12 personnes.
  - `schemas/ventilation.js` est réécrit. Le schéma de tête suit l'air de dehors à dehors, pièce par pièce, en 11 pastilles. Les quatre anciennes leçons deviennent des dessins d'étape, redessinés pour rester lisibles sur téléphone, avec dix autres dessins et un dictionnaire de pièces en icônes.
  - La jauge de CO2 utilise maintenant les chiffres de l'INRS (20,2 l/h, 400 ppm dehors), au lieu de l'hypothèse de 16 l/h du premier jet : le minimum légal de 25 m³/h y donne environ 1 200 ppm.
- Sources ajoutées pour ce cours :
  - INRS, note NT 92 (Hygiène et sécurité du travail n° 264, septembre 2021) : l'origine du 25 m³/h (circulaire de 1985 : 16,2 l/h, 300 ppm dehors, soit 23 m³/h) et son actualisation à 34 m³/h ;
  - INRS, page Qualité de l'air intérieur (mars 2024) : l'origine des polluants, le conseil d'au moins 50 m³/h par occupant dans le tertiaire ;
  - INRS, page Ventilation et sobriété énergétique (avril 2023) ; INRS, guides ED 657 (2022) et ED 6008 ; aide-mémoire juridique TJ 5 ;
  - Cerema Occitanie, présentation sur les systèmes de ventilation (juin 2026) ;
  - le lexique et les tableaux de l'ED 695 (édition de 2015, toujours à relire dans l'édition de 2022), dont son annexe qui compare deux réseaux.
- Fiche `sorbonne` : cours de 8 étapes (ce que c'est, ses pièces, l'air qui protège, la guillotine, ce qui casse le confinement, l'air du labo, les types, les contrôles), avec des liens vers les étapes du cours sur les bases.
- Badges : 150 affirmations dont 8 à vérifier pour les bases, 90 dont 1 pour la sorbonne.
  - Bases, restent à vérifier : ventiler ne chauffe pas ; le sens de l'air selon la pression ; le détalonnage ; la notation des gaines sur un plan ; le coefficient de 0,34 Wh/m³.K, vu dans une source pédagogique non relue ; le cumul de plusieurs textes ; deux lignes de l'exemple qui reposent sur des valeurs d'illustration.
  - Trois anciens "à vérifier" des bases sont levés par l'ED 695 : accès aux filtres et trappes, valeurs de référence, encrassement du filtre.
  - Sorbonne : seul le calcul de 9,5 kW reste à vérifier. Les normes NF X 15-206, NF X 15-211 et NF EN 14175 ne sont toujours pas lues : ce que la fiche en dit vient de l'INRS.
- Contrôles :
  - `node tests/verifier_bible.js` : 5 fiches, 0 erreur, 0 alerte ;
  - dans le navigateur : toutes les étapes des deux cours, leurs dessins et commandes, les boutons précédent et suivant, le sommaire, un lien direct vers une étape, l'arbre, la recherche à l'accueil ("échangeur", "hélicoïde", "CTA", "guillotine"), les thèmes clair et sombre, 375 px sans défilement horizontal sur chaque étape, console vide.
- Publication : les deux fiches et leurs cours sont mis en ligne le 2026-11-03, sur accord de l'utilisateur : `main` avancé sur `dev`, poussé avec le compte `mamalric`.
- Reste à faire : remplir `CARTE.json`, restée au modèle vierge ; relire l'ED 695 dans son édition de 2022.

## 2026-11-03 : fiches sorbonne et bases de la ventilation

- Demande de l'utilisateur : une fiche sur le fonctionnement des sorbonnes, puis une fiche sur les bases de la ventilation, parce qu'il lui manque des bases pour comprendre. La fiche des bases part donc de zéro et la fiche sorbonne y renvoie. Elles ne viennent pas d'une affaire : pas de rubrique "vu sur les affaires".
- Sources lues :
  - code du travail, articles R4222-1 à R4222-21 (Légifrance) ;
  - règlement sanitaire départemental, article 64, lu dans le document d'un département : chaque département a le sien, et le tableau est en l/s ;
  - arrêté du 24 mars 1982 (Légifrance) ;
  - INRS, guide ED 795 sur les sorbonnes (mars 2009) ;
  - INRS, note sur le passage de personnes devant une sorbonne (Hygiène et sécurité du travail n° 284, septembre 2026) : elle a apporté les chiffres sur la distance de passage et sur les sorbonnes basse vitesse ;
  - INRS, guide ED 695, lu dans l'édition de 2015 alors qu'une édition de septembre 2022 existe : à relire ;
  - INRS, focus juridique de juillet 2025, pour le contrôle annuel.
- Normes non lues : NF X 15-206 (version d'août 2023 en vigueur, celle de décembre 2022 annulée), NF X 15-211 et NF EN 14175. Ce que les fiches en disent vient de l'INRS, et la fiche sorbonne le signale.
- Fiche `bases-ventilation` (domaines ventilation et méthode) :
  - schéma `schemas/ventilation.js` à quatre leçons : pourquoi ventiler (CO2 selon le débit par personne), les quatre systèmes (signe de pression et sens de l'air sous la porte), débit et vitesse (V = Q/S, repère du tableau de l'ED 695), perte de charge (coudes, encrassement, point de fonctionnement, valeurs d'illustration) ;
  - arbre "Quel débit d'air neuf ?" à sept verdicts ;
  - vignette `ventilation` dans `bible.js`.
- Fiche `sorbonne` (domaines ventilation et sécurité incendie) :
  - schéma `schemas/sorbonne.js` : coupe de profil, débit constant, débit variable ou recirculation, curseur d'ouverture de la guillotine, essais de passage à 0,4 m et à 1 m, panne d'extraction ;
  - arbre "Sorbonne, ou autre chose ?" à neuf verdicts ;
  - vignette `sorbonne` dans `bible.js`.
- Changement commun : l'aide du badge "Expert" dans `donnees/registre.js` couvre aussi les guides d'un organisme de référence comme l'INRS, puisque ces deux fiches s'appuient sur eux. Les fiches existantes n'en sont pas changées.
- Badges : 44 affirmations dont 3 à vérifier pour les bases, 50 dont 0 à vérifier pour la sorbonne. Ce zéro ne veut pas dire que les normes ont été lues : leurs valeurs portent le badge "Expert" parce qu'elles viennent de l'INRS.
- Contrôles :
  - `node tests/verifier_bible.js` : 5 fiches, 0 erreur, 0 alerte ;
  - dans le navigateur : les quatre leçons, les modes et essais de la sorbonne, tous les verdicts des deux arbres, la recherche à l'accueil ("sorbonne", "débit", "perte de charge", "R4222-6", "hotte"), les vignettes, le thème clair et 375 px sans défilement horizontal, console vide.
- Reste à faire : publier les deux fiches sur accord de l'utilisateur ; remplir `CARTE.json`, restée au modèle vierge ; relire l'ED 695 dans son édition de 2022.

## 2026-10-29 : fiche locaux techniques et sous-station

- Demande de l'utilisateur : une fiche très complète sur les locaux techniques et la sous-station, en sous-sol notamment, avec les définitions, les obligations et la sécurité incendie. Elle ne vient pas d'une affaire : pas de rubrique "vu sur les affaires".
- Vérification documentaire faite par un agent, surtout sur Légifrance, puis CH 5 et CH 11 relus directement. Ce qu'elle a changé dans la fiche :
  - l'arrêté du 23 juin 1978 couvre les chaufferies (titre I) et aussi les sous-stations (titre II), au-delà de 70 kW ;
  - en ERP, une chaufferie de plus de 70 kW est un local à risques importants (CH 5 §1, version du 1er janvier 2026, renvoi à CO 28 §1) ;
  - aucun texte ne fixe de degré coupe-feu à une sous-station ; au-delà de 110 °C, il faut un accès direct par l'extérieur, des coupures depuis l'extérieur et un sas ventilé vers le public (art. 22 et 29 de 1978, CH 11) ;
  - la salle des machines frigorifiques et le local de CTA sont des locaux à risques courants (CH 35, CH 36) ;
  - le local électrique suit les trois cas a, b et c de EL 5 ; les postes HT et les groupes électrogènes relèvent du cas a) (EL 6, EL 7) ;
  - le seuil ICPE 2910-A est de 1 MW (déclaration avec contrôle) ;
  - en habitation, les emplacements de production d'énergie au gaz sont interdits en sous-sol (arrêté du 23 février 2018) ;
  - l'interdiction du GPL en sous-sol en ERP n'a pas été retrouvée dans la version actuelle de GZ : elle n'est pas dans la fiche.
- Textes récents à garder en tête :
  - chapitres CH et GZ réécrits au 1er janvier 2026 ;
  - arrêté du 22 mars 2026 sur la résistance au feu, qui remplace celui de 2004 ;
  - rubrique 2910 remaniée en juin 2026.
- Deux cahiers de prescriptions de réseaux de chaleur publiés ont servi pour les points récurrents d'une sous-station (accès de l'exploitant, limite de prestation, ventilation, puisard). Ils restent anonymes dans le site ; leurs liens sont dans `prive/traces.md`.
- Fiche `locaux-techniques` (domaines chauffage et sécurité incendie) :
  - schéma `schemas/local-technique.js` : coupe d'un local en sous-sol, quatre cas, dix pastilles par cas qui disent chacune une obligation avec son badge, essais "feu dans le local" et "fuite" (eau, ou fluide pour le froid) ;
  - pastilles agrandies sous 600 px de large pour le doigt ;
  - arbre "Quel local, quelles règles ?" à treize verdicts, de la petite chaudière au poste HT ;
  - vignette `local` dans `bible.js`.
- Badges : 52 affirmations dans la fiche, dont 22 à vérifier ; le schéma porte ses propres badges, la plupart sur un texte. Restent à vérifier notamment les exigences de la NF EN 378, lue seulement par des sources secondaires, et les pratiques de chantier (puisard, trémie, stockage).
- Contrôles :
  - `node tests/verifier_bible.js` : 3 fiches, 0 erreur ;
  - dans le navigateur : les quatre cas et leurs pastilles, les essais feu et fuite, l'arbre, la recherche "sous-station" à l'accueil, le thème clair et 375 px sans défilement horizontal, console vide.
- Commité sur `dev`, puis publié le jour même avec l'accord de l'utilisateur (`main` avancé sur `dev`, les deux branches poussées). Vérifié en ligne : la fiche charge, les quatre cas et leurs pastilles répondent, console vide.
- Reste à faire : `CARTE.json` est toujours au modèle vierge.

## 2026-10-27 (fiche ERP) : type et catégorie

- Demande de l'utilisateur : une fiche sur les ERP, en priorité. Elle ne vient pas d'une affaire : pas de rubrique "vu sur les affaires", rien à ajouter dans `prive/`.
- Fiche `erp` (domaines sécurité incendie et missions et méthode) :
  - définition, type et catégorie ;
  - seuils de 300, 700 et 1 500 personnes, et seuil de 5e catégorie propre à chaque type ;
  - 1er et 2e groupes ;
  - arbre de décision qui mène à la catégorie ;
  - vérifications en conception, sur le chantier et à l'ouverture ;
  - pièges et notions à ne pas confondre (IGH, famille d'habitation, lieu de travail).
- Schéma `schemas/erp.js` :
  - six types au choix (W, M, N, R, O, U) et deux curseurs, public et personnel ;
  - le bâtiment se remplit (1 point pour 25 personnes) et un curseur se place sur l'échelle des cinq catégories ;
  - la règle appliquée : le public seul sous le seuil du type donne la 5e, sinon public et personnel s'additionnent.
- Vignette `erp` ajoutée dans `bible.js`.
- Badges : 35 affirmations, dont 19 à vérifier. Restent notamment à vérifier :
  - les seuils de 5e catégorie de chaque type et leurs seuils par niveau ;
  - la règle de comptage du personnel ;
  - les conditions de la visite de la commission de sécurité.

  Les articles du CCH sont cités par leur plage (R143-1 et suivants, ex-R123) plutôt que par un numéro dont on n'est pas sûr.
- Contrôles :
  - `node tests/verifier_bible.js` : 2 fiches, 0 erreur ;
  - dans le navigateur : le schéma sur huit cas (5e à 1re, seuils à 100 et 200), les trois branches de l'arbre, le thème clair, 375 px sans défilement horizontal, console vide.
- Commité sur `dev`, puis publié le jour même avec l'accord de l'utilisateur (`main` avancé sur `dev`, les deux branches poussées). Vérifié en ligne : la fiche charge, le schéma répond, la console est vide.

## 2026-10-27 (mise en ligne) : dépôt public, GitHub Pages et carte du hub

- Constat en début de session : le site n'était pas en ligne (404), aucun dépôt distant n'existait et le catalogue du hub n'avait pas de carte Bible. La mise en ligne attendait l'accord de l'utilisateur, qui l'a donné : la direction est d'accord.
- Avant de pousser, l'historique local a été nettoyé, car il n'avait jamais été publié :
  - `JOURNAL.md` citait en clair le nom de l'affaire d'origine et celui du directeur, dans tous les commits depuis la création ; ces mentions sont anonymisées dans tout l'historique (`git filter-branch`) ;
  - l'adresse des commits devient l'adresse noreply de GitHub, comme pour le hub ;
  - l'ancien historique reste sur la branche locale `backup/avant-anonymisation`, qui ne doit jamais être poussée ; elle peut être supprimée une fois la publication jugée satisfaisante ;
  - un scan de `main` et `dev` avec la liste `prive/noms-interdits.txt` ne relève plus que le prénom de l'utilisateur, dans les chemins de `CLAUDE.md`, que publient aussi les autres dépôts.
- Dépôt public `mamalric/bible-technique` créé, `main` avancé sur `dev`, les deux branches poussées. GitHub Pages activé depuis `main` (racine).
- Le compte GitHub actif de la machine n'a pas le droit d'écrire dans les dépôts `mamalric` : les envois passent par le jeton du compte `mamalric`, connu de `gh`, sans changer le compte actif.
- Vérifié en ligne : accueil et fiche clapet (schéma, arbre de décision), aucune erreur en console.
- Hub : carte `bible-technique` ajoutée à `catalogue.js` (type outil, catégorie ressources, statut bêta, icône livre), contrôlée par `tests/verifier_catalogue.py`, vue en local, puis publiée sur `dev` et `main` du hub. Vérifiée en ligne sur https://mamalric.github.io/b27-hub/.
- Reste à faire :
  - remplir `CARTE.json`, toujours au modèle vierge, et la faire valider ;
  - lever les 14 badges "à vérifier" de la fiche clapet ;
  - passer la carte du hub de bêta à en ligne quand le contenu sera jugé mûr ;
  - supprimer `backup/avant-anonymisation` avec l'accord de l'utilisateur.

## 2026-10-27 (suite) : id, skill et vérificateur

- `id` validé par l'utilisateur : `2026-10-27-bible-technique`.
- Skill `bible-technique` créée dans `C:\Users\mamalric\.claude\skills\bible-technique\SKILL.md`. Elle couvre :
  - quand l'utiliser ou la proposer ;
  - le moule de fiche (`clapet-coupe-feu.js`) ;
  - les badges de source ;
  - le schéma interactif ;
  - l'anonymisation ;
  - le contrôle ;
  - les commits sur `dev`, sans mise en ligne sans accord.
- `tests/verifier_bible.js` (node) vérifie :
  - le registre et les fichiers de fiche ;
  - les rubriques obligatoires ;
  - les sources de chaque affirmation et l'arbre de décision ;
  - les caractères bannis ;
  - les noms interdits listés dans `prive/noms-interdits.txt`.

  Essayé sur un fichier piégé, il a relevé le tiret cadratin, le tilde et le nom d'affaire, sans faux positif sur "accès". La fiche clapet passe : 37 affirmations, dont 14 à vérifier.
- `prive/` amorcé, non suivi par git : la liste des noms de l'affaire d'origine, et `traces.md` avec le cas des clapets en clair.

## 2026-10-27 : création et prototype

- Idée née sur une affaire (clapets coupe-feu passés à fusible sur avis du coordinateur SSI) : garder une trace visuelle et réutilisable de chaque notion technique tranchée sur une affaire.
- Décisions avec l'utilisateur :
  - le format est un site HTML très visuel plutôt que des fiches Markdown ;
  - la bible est publique, dans son propre dépôt GitHub Pages, et le portail b27-hub y pointe par une carte, puisqu'il n'héberge rien ;
  - les ajouts sont commités sur `dev` ; la fusion dans `main`, donc la mise en ligne, se fait seulement sur l'accord de l'utilisateur.
- Règles de publication :
  - aucun nom d'affaire, de client, d'entreprise ou de collègue dans le site public, dont les cas sont anonymisés ; la trace détaillée ira dans `prive/` (ignoré par git) ;
  - chaque affirmation porte un badge de source ;
  - les normes NF et DTU sont citées par leur numéro, jamais recopiées ;
  - les schémas sont dessinés par nous.
- Prototype : accueil et fiche "Clapet coupe-feu" (schéma animé autocommandé, émission, rupture ; arbre de décision ; listes à cocher ; pièges ; cas anonymisé).
- Vérifié dans le navigateur, servi en local par `python -m http.server` (configuration "bible-technique" ajoutée au `.claude/launch.json` du dossier de l'affaire, d'où la session a été lancée) :
  - accueil et fiche ;
  - schéma dans les trois modes (incendie, coupure de câble en rupture) ;
  - arbre de décision ;
  - thème clair et largeur mobile, sans défilement horizontal ;
  - aucune erreur en console.
- Git : `main` contient le squelette du projet ; `dev` contient en plus le prototype. Rien n'est poussé, aucun dépôt distant.
- Format validé par l'utilisateur le 27/10 : "c'est exactement ça que je veux". Des retouches de forme de détail viendront plus tard. Le moule de la fiche fait donc référence pour les suivantes : schéma interactif, en 30 secondes, chiffres, arbre de décision, vérifications, pièges, à ne pas confondre, vu sur les affaires, pour aller plus loin.
- À faire :
  - remplir `CARTE.json`, resté au modèle vierge ;
  - recueillir les retouches de forme ;
  - valider l'`id` ;
  - créer la skill d'enrichissement ;
  - créer le dépôt distant (sur accord) ;
  - ajouter la carte dans le catalogue du hub ;
  - avant de rendre le site visible depuis le hub, en parler à la direction.
