# Prépa Physique – Les Gaulois MMA

Appli web (PWA) de Saïkou, coach de MMA, pour la prépa physique de ses élèves, des combattants de haut niveau : séances créées par le coach, saisie des séries (poids, reps, durée), timer (Cycle / Circuit / Round / Roue), classement du groupe (Perfs), générateur de séances de muscu. En-tête : « Prépa physique », sous-titre « Pour les mecs solides ». Les élèves ont exactement la même appli que lui (ses noms et réglages visibles chez eux).

## Comment travailler avec Saïkou

- **Mauvaise appli, mauvaise discussion** : chaque appli a sa propre discussion. S'il demande une modif qui concerne une autre de ses applis (ex. le ding du Timer, qui est dans Prépa Physique, demandé dans la discussion Coaching), ne rien modifier : le prévenir qu'il s'est sans doute trompé de discussion, nommer l'appli concernée, et le laisser aller en parler là-bas. Vaut pour toutes ses applis.
- **Publier sans que Saïkou ait à le demander.** Il parle normalement, sans jamais parler de branches ni de GitHub. Quand une modif est terminée et testée, la mettre directement sur `main` (fusionner la branche de travail dans `main` et pousser), pour qu'elle soit en ligne tout de suite. Quand il dit « change-moi ça », on le fait et on publie, sans demander. Seule exception : un changement qui bouleverse beaucoup de choses (refonte d'un écran, suppression de données, changement de fonctionnement) : poser d'abord une question courte. Si c'est impossible depuis la session, le lui dire en une phrase simple et lui indiquer le seul bouton à cliquer.
- **Apprendre ses règles tout seul.** Quand Saïkou donne une préférence ou une règle qui vaut pour la suite (« toujours… », « jamais… », « à chaque fois… », ou une correction qu'il a déjà dû répéter), l'ajouter aussitôt dans ce CLAUDE.md, dans la bonne section, sans lui demander, et le mentionner en une ligne. Il ne doit jamais avoir à répéter une règle.
- Il s'adresse à Claude Code comme à un collègue : pas de jargon, pas de questions inutiles, on fait puis on dit ce qui a été fait et ce qui n'a pas pu être vérifié.
- Débutant en code (5/10, quasi jamais de Terminal). Toujours en français, simple, franc et direct, sans langue de bois. Ne jamais lui mentir : ne pas dire qu'une chose marche sans l'avoir testée, dire ce qui n'a pas été vérifié.
- Il préfère qu'on prenne le temps de bien faire plutôt que se presser.
- Il ne veut pas de réponses proposées : ne pas finir les messages par des questions ou des « dis-moi si… » sauf quand une décision de sa part est vraiment nécessaire. S'il n'a rien à dire, il ne répond pas.
- Il n'utilise que l'appli réelle, jamais la démo : ne pas lui parler de la démo.
- Poids toujours en kg.
- Objectif de l'appli : la performance en MMA, pas le bodybuilding ni l'entretien. Les conseils dans l'appli visent les positions du MMA.

## Règles à appliquer d'office (il ne veut pas avoir à les répéter)

**Gérer tout depuis l'appli, sans repasser par Claude.** Chaque donnée, type, étiquette, catégorie, sous-catégorie, activité doit pouvoir être ajoutée, renommée, modifiée et supprimée dans l'appli :
- appui long = vibration + menu Renommer / Modifier / Supprimer ;
- glisser vers la gauche = supprimer, partout où c'est possible.
- page Réglages : appui long puis glisser = changer l'ordre des lignes (appui long sans bouger = Renommer).

**Interface**
- Toujours clean et homogène, à chaque modif : la page Séances est le modèle. Toutes les listes utilisent la même carte compacte (54 px, écart 8 px, titre 17 px), les titres de groupe sont en petit gris (comme « Aujourd'hui »), un seul niveau de titre, pas de gros blocs ni de lignes d'info inutiles. Garder le gros bouton Retour (demandé par lui).
- Aucune faute d'orthographe nulle part dans l'appli (textes, noms d'exercices, étiquettes) : dès qu'on en voit une, la signaler à Saïkou et la corriger.
- Majuscules correctes. Pas d'emojis. Pas de texte d'explication ou d'aide dans l'appli.
- Boutons « Démarrer » toujours jaunes ; tout ce qui est sélectionné est jaune. Vert réservé à « Rejoindre la séance », « Valider » et aux états validés. Pas de bouton « Consulter mes performances » : on voit ses perfs en touchant l'exercice.
- La mise en page ne doit jamais sauter (changer d'onglet ou appuyer sur un bouton ne déplace rien).
- Sur aucune page, appuyer sur un bouton ou un onglet ne doit changer la mise en forme : un bouton sélectionné change de couleur, jamais de taille, et les autres ne bougent pas ; les listes d'onglets voisins (ex. Passées / Cette semaine / À venir) utilisent exactement les mêmes cartes. Vérifier en comparant chaque onglet avant de publier.
- Uniformité entre les pages : l'espace entre l'en-tête et la première case est le même partout (16 px) ; les barres de choix du haut (Séances, Timer…) ont la même hauteur et la même taille de texte. Vérifier en mesurant chaque page avant de publier.
- Uniformité entre exercices : même disposition sur toutes les pages d'exercice : la charge (Poids, ou Lest pour les poids du corps) toujours en haut, puis Répétitions (ou Durée), avec les mêmes tailles. Avant chaque publication, comparer la page modifiée avec ses pages sœurs (exercice avec charge, poids du corps, en durée) et corriger tout écart.
- Pas de boutons +/− : il tape les chiffres au clavier.
- Timer : s'ouvre toujours sur Round avec Travail 3:00, Repos 1:00, Rounds ∞, Préparation désactivée, Alerte 10 s activée (exception à la règle du dernier réglage). « Bip toutes les » est juste sous Travail, désactivé à chaque ouverture, et se règle sur 1:00 quand il l'active.
- Timer : une rangée de préréglages sous Round / Cycle / Circuit (Round 2:00 3:00 4:00 5:00 ; Cycle 2:30 3:00 ; Circuit 30/30 40/20 45/15) : toucher = applique (jaune si c'est le réglage en cours) ; + pour ajouter le réglage en cours ; appui long = Modifier / Supprimer (coach, partagé avec les élèves).
- Toujours pré-remplir le dernier réglage choisi.
- Matériel : à chaque fois que c'est possible, un exercice avec charge propose Barre / Haltères / Kettlebell (ou Trap bar) en haut de sa page (ex. Zercher squat au kettlebell, Power snatch aux haltères) ; le calcul en dessous suit le matériel choisi. C'est lui qui choisit les matériels de chaque exercice : ligne « Matériel » (plusieurs choix) dans la fiche de l'exercice, ouverte aussi par appui long sur un matériel dans la page de l'exercice.
- Uniformité : un même geste a le même bouton et le même nom partout (ex. « Valider », jamais « Valider le circuit »).
- Pas de titre de page qui répète le nom de l'onglet du bas, ni de gros titre sur les pages de liste (Exercices, Catégories, Séances types, Élèves, Roue…) : le bouton + est dans l'en-tête, à gauche du rond du compte. La page Séances (cartes compactes sur une ligne) est le modèle de propreté.
- Filtres : pas de bouton « Tout/Tous » ; re-toucher un bouton jaune le désélectionne, rien de sélectionné = tout. Exception : Musculation / Cardio, toujours un sélectionné.
- Les élèves peuvent lancer tous les timers d'une séance qu'ils ont rejointe (Démarrer de la séance, des circuits, des cycles d'un exercice), comme le coach.
- Page d'une séance : en bas, Démarrer puis Valider (on démarre d'abord, on valide ensuite), tous deux en gros bouton ; « Modifier » en haut à droite du titre.
- Options d'une séance : une séance peut avoir plusieurs options (ex. Triset / Superset), chacune avec ses exercices ; les exercices hors option sont communs. Chaque élève choisit son option en haut de la séance (barre de choix, dernier choix pré-sélectionné) ; Démarrer, Valider et « Faite » ne comptent que l'option choisie. Dans l'éditeur : « Ajouter une option », nom renommable par appui long. Une option seule n'existe pas : si une séance n'a qu'une option et des exercices communs, les communs deviennent l'autre option (ex. Triset 1 | Triset 2). Programmation de la semaine et muscles : l'option choisie (ou faite) seule ; tant que rien n'est choisi, moyenne des options (chaque exo d'option compte 1/nombre d'options).
- Page d'un exercice : pas de bouton Valider (on valide depuis la séance) ; en bas, un gros bouton gris « Exercice suivant » (« Retour à la séance » sur le dernier) ; « Pas fait » (blessure…) = croix ronde à droite de chaque exercice dans la séance (jaune quand cochée), et la même croix ronde, plus grande, à droite du titre sur la page de l'exercice (titre barré quand cochée) : l'exercice est barré dans la séance, ignoré par Valider et « Tes perfs du jour », et la séance compte comme faite sans lui ; une correction sur un exercice déjà validé s'enregistre toute seule.
- Perfs du jour : le nombre de répétitions est celui prévu dans la séance (déjà rempli, sauf « max ») ; le poids et la durée sont vides au départ (jamais pré-remplis avec la dernière fois ou la charge prévue) ; « Dernière fois : 92,5 kg × 6 » s'affiche au-dessus. Quand on touche Valider (séance, circuit) et qu'une perf du jour manque, une fenêtre « Tes perfs du jour » s'ouvre avec une case par exercice manquant (pas de message d'erreur) ; rien n'est validé tant que tout n'est pas rempli. Exercices lestables (tractions, dips, muscle-up… : poids du corps rangés aussi dans « Avec charges ») : le lest est demandé comme une perf, dans la case de l'exercice : un seul bouton qui passe de « Avec lest » (case kg) à « Sans lest » (pas de case kg), sans ligne en plus.
- Fiche d'un exercice Cardio : pas de type, matériel, muscles ni « Rangé dans » (seulement nom, catégorie, compté en, format, gauche et droite). Un seul format par exercice (Solo, Duo ou Relais) : pour un même exo dans deux formats, il le crée deux fois. Dans la page Exercices, les exercices Cardio sont en une seule liste alphabétique, sans groupes de muscles. La recherche et les filtres restent en haut de l'écran quand on fait défiler. Nouvel exercice : toujours pré-rempli avec les filtres sélectionnés sur la page Exercices (Musculation/Cardio, catégorie, Solo/Duo/Relais) ; ce qui est tapé est gardé si on quitte sans enregistrer.
- Une séance ou une séance type peut être enregistrée sans aucun exercice (ex. Étirements) : elle s'affiche quand même pour tout le monde. Bouton « Enregistrer » de l'éditeur : en haut à droite, même hauteur et mêmes coins que le bouton Retour, sans dépasser de l'écran (même avec un chrono en cours).
- Plusieurs séances le même jour : le jour une seule fois, les séances dessous.
- Listes à choix (ex. modes de chrono de la roue) : en ordre alphabétique.
- Roue, activité Cartes : un chrono général (20 min par défaut, 15 à 30 au choix) ; « Exo suivant » tire un exercice Solo au hasard avec un nombre de reps (10 à 50 par défaut, réglable dans l'activité) ou 40 s pour les exos en temps ; jamais le même exo deux fois d'affilée, mais il peut retomber plus tard. Chaque exo s'affiche d'abord « En place » avec un bouton Démarrer (ding) ; le chrono général est arrêté pendant l'annonce et ne tourne qu'après Démarrer ; pour un exo en temps, Démarrer lance aussi son compte à rebours de 40 s (ding à la fin). Sur la roue, après un lancer, on peut encore Choisir. Toujours un moyen de revenir à la roue : bouton Retour de l'activité, toucher l'onglet Roue (remet toujours la roue de départ, sans résultat affiché : Choisir / Lancer la roue), et retour automatique à la roue après Terminé ou Stop. À la fin de Cartes : récap par exercice (total des reps, ou du temps pour les exos en temps), en ordre alphabétique, au-dessus de « Terminé ».
- Roue : un exercice marqué « Gauche et droite » (fiche exercice) est tiré deux fois d'affilée (· gauche puis · droite), comptant pour 2 des exercices tirés. Pendant un chrono, le bouton « Exercices » affiche la liste de tous les exercices, celui en cours en jaune.

**Données et classements**
- Garder ses noms d'exercices (HSPU, Hanging, Esgrime, Touché de main, Touché de genou…) : ce sont ses termes, pas des fautes ; et ne jamais remettre un exercice qu'il a supprimé.
- Toute liste de perfs est classée du meilleur au moins bon ; ex aequo au même rang (1, 1, 3).
- L'onglet Perfs s'ouvre toujours sur « Pound for pound » (1er bouton, à gauche), puis « Général » à droite ; sur « Général » tant qu'aucun poids de corps n'est connu.
- Poids de corps : demandé à l'inscription avec le prénom et le nom (obligatoire) ; chaque élève rentre le sien, redemandé chaque mois (dès le 1er, à l'ouverture de l'appli tant qu'il ne l'a pas mis à jour) ; le coach peut le corriger quand il veut (Réglages > Élèves). Le coach aussi, exactement comme les élèves. Les fenêtres « Ton nom » et du poids ne peuvent pas être fermées sans répondre. Titre de la demande : « Quel est ton poids au 1er [mois année] ? » (ex. « Quel est ton poids au 1er janvier 2027 ? »). Perfs a un classement « Pound for pound » : charge ÷ poids de corps (lest : poids de corps + lest) ; dans chaque exercice, « 1,38 × » à côté de la charge (en-tête « 1RM estimé · × son poids »).
- Partout où un 1RM estimé est affiché, montrer aussi la série qui l'a donné (ex. « 117,5 kg × 5 », « fait avec 92,5 kg × 6 »).
- Un seul terme pour le full body : « Corps entier ».

**Son (condition absolue)**
- Le son du timer doit marcher à chaque fois, sinon l'appli est inutilisable.
- Volume des sons réglable dans le Timer et sur l'écran du chrono pendant un timer : ligne « Volume » avec cinq boutons 0 / 50 / 100 / 150 / 200 % sur une ligne (choisis par lui le 19/12/2026) (pas de curseur), gardé d'une fois sur l'autre (`vol2`). Le 100 % vaut 22,5 % de l'ancien volume (`VOLK = 0.225`, choisi par lui le 19/12/2026 : le 100 % = l'ancien 75 %). Il s'applique à tous les sons (dings, 3 dings, claquoir, bip « toutes les », bip des boutons, tic de la roue).
- Il met de la musique (iPhone, enceinte Bluetooth, écouteurs) : les sons se mélangent sans la couper. `navigator.audioSession.type = 'ambient'` ; ne jamais passer en `'playback'` (ça coupe sa musique). Son coupé en mode silencieux : accepté.
- Robustesse en place : AudioContext recréé à chaque Démarrer et après arrière-plan, verrouillage ou changement de sortie audio (`freshAudio`, `AUDSTALE`), oscillateur inaudible pendant un timer, repli sur `<audio>` (`SEL` / `playEl`).
- Bip de bouton (sinus ~4096 Hz) seulement sur les boutons pendant qu'un timer tourne, pas ailleurs. Jamais sur Démarrer : appuyer sur Démarrer ne fait entendre que le ding, sur toutes les pages.
- Au retour de l'arrière-plan, le timer rattrape son retard sans rejouer en rafale les sons des rounds passés.
- Alerte 10 dernières secondes : `sons/clapper.mp3` (claquoir en bois sombre, choisi par lui). Uniquement pendant le travail d'un Round (jamais pendant ses pauses) : jamais sur Cycle, Circuit, roue ni repos entre séries (l'interrupteur n'apparaît que dans Round).
- Tous les timers (round, cycle, circuit, roue) : un seul ding (`sons/bell.mp3`) au départ, à chaque passage en pause et à chaque reprise ; les 3 dings (`sons/end.mp3`) seulement quand un exercice est entièrement terminé (dernier round / cycle / circuit, ou fin d'un exercice dans une séance qui en enchaîne plusieurs). Le son reste actif 7 s après la fin pour que la sonnerie joue en entier.

## Technique

- `index.html` : toute l'appli en un seul fichier (JS vanilla, sans build). Routage par hash (`#/seances`, `#/timer`, `#/classement`, `#/reglages`, `#/perf/<email>/<exo>`…), `render()` qui appelle les fonctions `v*` ; actions dans l'objet `ACT`, déclenchées par `data-act` ; appui long par `data-lpe` ; balayage via `swipe()` ; formulaires via `openForm({fields…})`.
- `API_URL` en haut du script = adresse du serveur Apps Script. Vide = mode démo (données fictives en local).
- `APP_V` : à changer à chaque mise en ligne, sinon les téléphones ne se mettent pas à jour. **Ne jamais le modifier avec un `sed` à base de regex** : ça a déjà cassé la ligne de vérification `t.match(/const APP_V = '([^']+)'/)`. Faire un remplacement de texte exact.
- Les sons sont chargés avec `?v=APP_V` pour éviter l'ancien fichier en cache.
- `sw.js` : service worker réseau d'abord, ne met en cache que la page.
- `Code.gs` : le serveur (Google Apps Script lié au Google Sheets « Prépa Physique — données »). Feuilles Eleves, Seances, Resultats, Bibliotheque (clés exercices / formats / modeles / cats / ui / propositions). La roue est dans `ui.roue`.
- Vérifier la syntaxe avant chaque push : extraire le script et lancer `node --check`.

## Mise en ligne

- Dépôt `saikoubrisse/prepa-physique`, branche `main`, publié par GitHub Pages : https://saikoubrisse.github.io/prepa-physique/ . Un push sur `main` = en ligne en une minute environ.
- Après une modif de `Code.gs`, c'est Saïkou qui redéploie : lui donner tout le fichier, avec `COACH_EMAIL` rempli avec son adresse (le fichier du dépôt garde une adresse d'exemple, ne pas y mettre la vraie : dépôt public). Étapes : depuis le Google Sheets, Extensions > Apps Script ; dans Code.gs, tout remplacer, enregistrer ; Déployer > Gérer les déploiements > crayon > Version : Nouvelle version > Déployer. Jamais « Nouveau déploiement » (l'adresse changerait).
