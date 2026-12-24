# Déploiement de flowka.dev

Statut : **rien n'est mis en ligne sans l'accord de Hamza.** Ce document décrit la marche à suivre le jour où il valide.

## Situation actuelle

- Le site actuel (portfolio) est servi par **GitHub Pages** depuis la branche `main`, avec le domaine `flowka.dev` (fichier `CNAME`).
- Conséquence : **fusionner une PR dans `main` met immédiatement le nouveau site en ligne** sur flowka.dev, tant que GitHub Pages est actif.
- GitHub Pages n'est gratuit que pour un repo **public**. Pour rendre le repo privé sans payer, il faut passer sur Cloudflare Pages.

## Cible : Cloudflare Pages (gratuit, repo privé accepté)

Offre gratuite (vérifiée le 16/12/2026 sur developers.cloudflare.com/pages/platform/limits) : 500 déploiements par mois, 20 000 fichiers par site, 25 Mo par fichier, 100 domaines personnalisés par projet. Le site fait moins de 5 Mo et n'a pas d'étape de compilation.

### Étapes (environ 20 minutes, à faire par Hamza)

1. Créer un compte gratuit sur dash.cloudflare.com.
2. **Workers & Pages** > **Create** > **Pages** > **Connect to Git**. Autoriser l'application Cloudflare sur GitHub, uniquement pour le repo `C-Salami/flowka-site`.
3. Réglages du projet :
   - Nom du projet : `flowka` (adresse de test : `flowka.pages.dev`)
   - Branche de production : `main`
   - Framework preset : **None**
   - Build command : *(laisser vide)*
   - Build output directory : `/`
4. **Save and Deploy**. Chaque PR ou branche obtient aussi une adresse d'aperçu du type `<branche>.flowka.pages.dev`, pratique pour relire avant de fusionner.
5. Tester sur `flowka.pages.dev` (voir « Comment tester » dans le README).
6. Domaine : **Custom domains** > ajouter `flowka.dev` et `www.flowka.dev`. Cloudflare indique les enregistrements DNS à créer chez le registraire (Namecheap) ; le plus simple est de transférer la gestion DNS de flowka.dev vers Cloudflare (gratuit) en changeant les serveurs de noms chez Namecheap.
7. Une fois flowka.dev servi par Cloudflare : désactiver GitHub Pages (Settings > Pages > Source : None) et supprimer le fichier `CNAME`.
8. Le repo peut alors passer en **privé** (Settings > General > Danger Zone > Change visibility). Cloudflare continue de déployer.

### Fichiers propres à Cloudflare

- `_headers` : en-têtes de sécurité et de cache (ignoré par GitHub Pages).
- `404.html` : page d'erreur, reprise automatiquement par Cloudflare Pages.

## Changer le lien de prise de rendez-vous

Le lien Calendly n'existe qu'à un seul endroit : `assets/config.js`, ligne `rdv:`. Tous les boutons du site le reprennent.
