# flowka.dev - site de Flowka

Site vitrine de Flowka (Salami Consulting) : automatisation des tâches administratives des petites entreprises. HTML, CSS et JavaScript statiques, sans compilation ni dépendance.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Page d'accueil : histoire animée au défilement (18 h, le problème, la solution, 3 scènes produit, le résultat), démo vidéo, ce qu'on automatise, preuves, approche, tarifs, fondateur, questions, contact |
| `mentions-legales.html` | Mentions légales (adresse et hébergeur à compléter) |
| `portfolio.html` | Parcours de Hamza (ancien site, en anglais), avec `blog.html`, `card.html`, `projects/`, `blog/` |
| `404.html` | Page introuvable |

Fichiers techniques : `assets/flowka.css` (styles et couleurs), `assets/story.js` (animation au défilement), `assets/i18n.js` (textes anglais et bouton FR / EN), `assets/config.js` (Calendly, WhatsApp, vidéo), `assets/fonts/` (Inter auto-hébergée), `assets/og.png` (aperçu des liens partagés).

## Modifier le site

- **Textes français** : directement dans `index.html`. **Textes anglais** : dans `assets/i18n.js`, même clé que l'attribut `data-i18n` du français.
- **Lien Calendly, numéro WhatsApp, vidéo YouTube** : uniquement dans `assets/config.js`. Pour afficher la vidéo, mettre son identifiant YouTube dans `youtube: ""`.
- **Couleurs** : bloc `:root` de `assets/flowka.css` (voir `CHARTE.md`).

## Comment tester

En local, depuis le dossier du repo :

```bash
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000. Double-cliquer sur `index.html` fonctionne aussi.

Points à vérifier : l'histoire qui s'anime en faisant défiler (ordinateur et téléphone), le bouton FR (EN), les boutons « Réserver » qui ouvrent Calendly, WhatsApp, le lien téléphone. Version anglaise directe : http://localhost:8000/?lang=en

## Déploiement

Voir [DEPLOIEMENT.md](DEPLOIEMENT.md). Attention : tant que GitHub Pages est actif, toute fusion dans `main` publie le site sur flowka.dev.

## Vidéo de démo

- Fichier servi par le site : `assets/video/flowka-demo.mp4` (720p, environ 8 Mo, chargé seulement au clic).
- Image d'aperçu : `assets/video/poster.jpg`.
- Pour la remplacer : compresser la nouvelle version avec
  `ffmpeg -i source.mp4 -vf "scale=1280:-2,fps=30" -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart assets/video/flowka-demo.mp4`,
  puis, si le nom change, mettre à jour `video` dans `assets/config.js`.

## Décor 3D de l'histoire

- Source : `src/scene3d.js` (Three.js 0.188, même décor que la vidéo de démo).
- Fichier servi : `assets/scene3d.js`, compilé et minifié (environ 160 Ko compressé). Il se charge après la page ; en attendant, ou sans WebGL, l'image `assets/video/scene-poster.jpg` s'affiche.
- Recompiler après une modification :
  `npm i three@0.188.0 esbuild` dans un dossier de travail, puis
  `NODE_PATH=<dossier>/node_modules npx esbuild src/scene3d.js --bundle --minify --format=esm --target=es2020 --outfile=assets/scene3d.js`

## Décors des sections

Après l'histoire, le même bureau 3D reste en fond et la caméra s'y déplace selon la section (attribut `data-fond` : pay, play, calm, faq, visio). Tout est dans `src/scene3d.js` (tableau `SHOT`, fonction `drawSection`). Sur téléphone et tablette, le décor occupe tout l'écran, le texte de l'histoire est dans une carte en bas et les panneaux en haut.
