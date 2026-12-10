# Caméra Avatar

Petite application web pour se filmer avec un avatar animé à la place du visage.

- Le visage est détecté en direct dans le téléphone (MediaPipe Face Landmarker) ; rien n'est envoyé sur Internet.
- Avatars : gamer (dessin animé : yeux qui clignent, bouche qui s'ouvre), renard, ours mécanique, robot, chat, alien, panda, ninja, ou une image choisie dans la galerie (bouton « + »).
- L'avatar suit la tête et reproduit les expressions : clignements (chaque œil séparément), regard,
  ouverture de la bouche, sourire / moue, bouche en « O », sourcils levés ou froncés.
- Le curseur « Expressions » amplifie ou atténue les mouvements du visage. Les sourcils et le regard
  se calibrent tout seuls sur le visage au repos (quelques secondes).
- **Sécurité** : si aucun visage n'est détecté, toute l'image est floutée (y compris dans la vidéo enregistrée).
- Jusqu'à 4 visages recouverts en même temps.
- La vidéo enregistrée ne contient que l'image avec l'avatar (+ le son du micro).

## Utilisation

Adresse : https://gaelbenoit.github.io/avatar/ (https obligatoire pour la caméra).

**Installer comme une appli (Android, Chrome)** : ouvrir l'adresse, puis toucher « Installer l'appli sur le téléphone »
sur l'écran d'accueil de l'appli, ou menu ⋮ → « Installer l'application ». Elle apparaît alors avec son icône,
s'ouvre en plein écran et **fonctionne sans Internet** après la première ouverture.

Fichiers : `index.html` (toute l'application), `sw.js` (fonctionnement hors connexion), `manifest.json`,
icônes `icon-*.png`, `avatars/` (avatars en image).
