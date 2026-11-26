# Mes Fidélités

Application web installable pour retrouver les photos de ses cartes de fidélité en caisse. Sur Android, ouvre la page dans Chrome, puis utilise « Installer l’application » si le bouton apparaît ou le menu de Chrome pour l’ajouter à l’écran d’accueil.

## Utilisation

- Ajoute une carte, saisis le nom de l’enseigne et choisis une photo dans la galerie ou prends-la avec l’appareil photo.
- Touche la carte pour afficher sa photo en grand. Tu peux ensuite modifier son nom, remplacer sa photo ou la supprimer.
- Dans « Sauvegarde », exporte un fichier JSON contenant tes cartes et tes photos. Garde-le sur un support de ton choix si tu changes de téléphone ou effaces les données du navigateur. Une restauration ajoute les cartes absentes et conserve celles déjà présentes.
- Ouvre l’application une première fois avec une connexion pour préparer le mode hors ligne. Les cartes et les photos sont stockées dans IndexedDB sur l’appareil. L’application conserve les photos à leur résolution d’origine et accepte les fichiers JPG, PNG, WebP, GIF et AVIF de 20 Mo maximum.

## Lancer sur le PC

Ouvre un terminal dans le dossier du projet et lance un serveur HTTP local avec Python.

```powershell
py -m http.server 8000
```

Ouvre <http://localhost:8000/> dans Chrome. Le serveur local permet au navigateur de charger les modules JavaScript et d’activer le service worker.

## Publier avec GitHub Pages

Dans **Settings → Pages**, choisis **Deploy from a branch**, la branche **main** et le dossier **/(root)**. Les liens relatifs permettent à l’application de fonctionner dans le sous-dossier du dépôt. À chaque modification des fichiers de l’application, incrémente la version du cache dans `sw.js` pour que le navigateur installe les nouveaux fichiers.
