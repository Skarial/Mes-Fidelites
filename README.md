# Mes Fid�lit�s

Application web installable pour retrouver les photos de ses cartes de fid�lit� en caisse. Sur Android, ouvre la page dans Chrome, puis utilise � Installer l'application � si le bouton appara�t ou le menu de Chrome pour l'ajouter � l'�cran d'accueil.

## Utilisation

- Ajoute une carte, saisis le nom de l'enseigne et choisis une photo dans la galerie ou prends-la avec l'appareil photo.
- Touche la carte pour afficher sa photo en grand. Tu peux ensuite modifier son nom, remplacer sa photo ou la supprimer.
- Dans � Sauvegarde �, exporte un fichier JSON contenant tes cartes et tes photos. Garde-le sur un support de ton choix si tu changes de t�l�phone ou effaces les donn�es du navigateur. Une restauration ajoute les cartes absentes et conserve celles d�j� pr�sentes.
- Ouvre l'application une premi�re fois avec une connexion pour pr�parer le mode hors ligne. Les cartes et les photos sont stock�es dans IndexedDB sur l'appareil. L'application conserve les photos � leur r�solution d'origine et accepte les fichiers JPG, PNG, WebP, GIF et AVIF de 20 Mo maximum.

## Lancer sur le PC

Ouvre un terminal dans le dossier du projet et lance un serveur HTTP local avec Python.

```powershell
py -m http.server 8000
```

Ouvre <http://localhost:8000/> dans Chrome. Le serveur local permet au navigateur de charger les modules JavaScript et d'activer le service worker.

## Publier avec GitHub Pages

Dans **Settings  Pages**, choisis **Deploy from a branch**, la branche **main** et le dossier **/(root)**. Les liens relatifs permettent � l'application de fonctionner dans le sous-dossier du d�p�t. � chaque modification des fichiers de l'application, incr�mente la version du cache dans `sw.js` pour que le navigateur installe les nouveaux fichiers.
