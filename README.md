# flowka.dev - site de Flowka Marseille

Site vitrine de Flowka (Salami Consulting) : outils simples pour les TPE de Marseille et des Bouches-du-Rhône. HTML et CSS statiques, sans compilation ni dépendance.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil |
| `cas/devis.html` | Cas 1 : devis en 2 minutes |
| `cas/factures-relances.html` | Cas 2 : factures et relances |
| `cas/saisie-comptable.html` | Cas 3 : saisie comptable |
| `cas/planning-rendez-vous.html` | Cas 4 : planning et rendez-vous |
| `cas/tableau-de-bord.html` | Cas 5 : tableau de bord du lundi |
| `cas/bons-de-livraison.html` | Cas 6 : lecture des bons de livraison |
| `tarifs.html` | Diagnostic, Pack Essentiel, Pack Pilotage |
| `faq.html` | Questions fréquentes |
| `a-propos.html` | Bio de Hamza |
| `contact.html` | Calendly, téléphone, WhatsApp |
| `mentions-legales.html` | Mentions légales (adresse à compléter) |
| `portfolio.html` | Ancien portfolio en anglais (ex-`index.html`), avec `blog.html`, `card.html`, `projects/`, `blog/` |
| `charte.html` | Aperçu de la charte graphique (non référencé) |

## Modifier le site

- **Textes** : directement dans les fichiers `.html`. L'en-tête et le pied de page sont répétés dans chaque page.
- **Lien Calendly, numéro WhatsApp** : uniquement dans `assets/config.js`.
- **Couleurs et polices** : `assets/charte.css` (voir `CHARTE.md`). Le reste du style est dans `assets/site.css`.

## Comment tester

En local, depuis le dossier du repo :

```bash
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000. Double-cliquer sur `index.html` fonctionne aussi.

Points à vérifier : navigation entre les pages, menu sur téléphone (fenêtre étroite), boutons « Diagnostic offert » qui ouvrent Calendly, bouton WhatsApp, lien téléphone, page 404 (http://localhost:8000/nexiste-pas avec Cloudflare).

## Déploiement

Voir [DEPLOIEMENT.md](DEPLOIEMENT.md). Attention : tant que GitHub Pages est actif, toute fusion dans `main` publie le site sur flowka.dev.
