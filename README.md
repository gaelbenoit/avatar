# Caméra Avatar

Petite application web pour se filmer avec un avatar animé à la place du visage.

- Le visage est détecté en direct dans le téléphone (MediaPipe Face Landmarker) ; rien n'est envoyé sur Internet.
- Avatars : robot, chat, alien, panda, ninja, ou une image choisie dans la galerie (bouton « + »).
- L'avatar suit la tête, cligne des yeux et ouvre la bouche.
- **Sécurité** : si aucun visage n'est détecté, toute l'image est floutée (y compris dans la vidéo enregistrée).
- Jusqu'à 4 visages recouverts en même temps.
- La vidéo enregistrée ne contient que l'image avec l'avatar (+ le son du micro).

## Utilisation

La page doit être ouverte en **https** (obligatoire pour la caméra). Une fois en ligne, l'ouvrir dans Chrome sur Android,
puis menu ⋮ → « Ajouter à l'écran d'accueil » pour l'avoir comme une appli.

Fichiers : `index.html` (toute l'application), `manifest.json`, `icon.svg`.
