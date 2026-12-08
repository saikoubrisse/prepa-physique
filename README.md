# Prépa Physique — Les Gaulois MMA

Appli web de prépa physique : séances créées par le coach, saisie des séries, timer de repos, minuteur / intervalles / chrono, progression et classement.

- `index.html` : l'appli (mettre l'URL du serveur dans `API_URL`, vide = mode démo)
- `Code.gs` : le serveur, à coller dans Google Apps Script (les données vont dans un Google Sheets)

## Mise en ligne

1. Crée un Google Sheets vide nommé « Prépa Physique — données ».
2. Extensions > Apps Script. Efface le contenu et colle `Code.gs`. Remplace `COACH_EMAIL` par ton email. Enregistre.
3. Choisis la fonction `setup` puis ▶ Exécuter. Accepte les autorisations (« Paramètres avancés » > « Accéder au projet »).
4. Déployer > Nouveau déploiement > type « Application Web » : Exécuter en tant que **Moi**, Accès **Tout le monde**. Copie l'URL.
5. Colle l'URL dans `API_URL` (haut du script de `index.html`), pousse sur GitHub : Netlify publie.
6. Dans l'appli : Gestion > Élèves, ajoute chaque élève (prénom + email). Il se connecte avec le code reçu par email.

Après une modification de `Code.gs` : Déployer > Gérer les déploiements > ✏️ > Version : Nouvelle version (l'URL reste la même).

## Sons

Les sons de cloche et de claquoir (`sons/`) proviennent du projet open source [BoxingClock](https://github.com/Antoine-lab-pixel/BoxingClock), sous licence MIT.

## Icône

Le biceps de l'icône vient de [Twemoji](https://github.com/jdecked/twemoji) (© Twitter, Inc. et contributeurs), sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recoloré en noir sur fond jaune.
