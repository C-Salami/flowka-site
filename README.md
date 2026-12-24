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
