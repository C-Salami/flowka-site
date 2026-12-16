# Charte graphique Flowka Marseille

Version 1, décembre 2026. Référence unique pour le site, les démos (repo Flowka-Demo), les vidéos, les visuels réseaux sociaux et les documents clients.

- Jetons à copier tels quels : [`assets/charte.css`](assets/charte.css)
- Aperçu visuel : [`charte.html`](charte.html) (page non référencée)

## L'idée

Marseille en trois couleurs : la mer (bleu Méditerranée), la pierre des calanques (gris calcaire) et le soleil (jaune). L'ensemble reste sobre et professionnel : beaucoup de fond clair, du bleu pour la structure, le jaune en touche, jamais en aplat.

Ton : un voisin compétent qui rend service. Phrases courtes, mots du terrain, pas de jargon (pas de « workflow », « IA générative », « solution digitale »). Pas d'emojis.

## Couleurs

| Rôle | Nom | Variable | Hex |
|---|---|---|---|
| Principale : titres, liens, structure | Bleu Méditerranée | `--bleu` | `#0E5A8A` |
| Fonds forts, pied de page, texte des boutons jaunes | Bleu nuit | `--bleu-nuit` | `#0B2E4A` |
| Encadrés, fonds d'information | Bleu clair | `--bleu-clair` | `#E3EEF6` |
| Fond de page | Calcaire clair | `--calcaire-clair` | `#F7F5F1` |
| Fond de section alternée | Calcaire | `--calcaire` | `#EEEBE5` |
| Bordures, séparateurs | Trait calcaire | `--calcaire-trait` | `#DDD8CF` |
| Texte courant | Gris texte | `--gris-texte` | `#2F3740` |
| Texte secondaire, notes | Gris doux | `--gris-doux` | `#5F6873` |
| Accent : boutons d'action, chiffres clés, soulignés | Jaune soleil | `--soleil` | `#F5B700` |
| Petit texte jaune sur fond clair (surtitres) | Soleil foncé | `--soleil-fonce` | `#B88400` |
| Étiquettes, encadré d'offre | Soleil clair | `--soleil-clair` | `#FFF4CC` |

Règles :
- Le jaune soleil ne sert jamais de couleur de texte sur fond clair (contraste insuffisant). Un bouton jaune a toujours un texte bleu nuit.
- Un seul bouton jaune par écran ou par bloc : c'est l'action principale (« Réserver mon diagnostic offert »).
- Sur fond bleu nuit, le texte est blanc ou `#DCE7F0`, les liens en jaune soleil.
- Proportions indicatives : 70 % fonds clairs (calcaire, blanc), 25 % bleus, 5 % jaune.

## Typographie

Aucune police téléchargée : le site reste rapide et n'envoie aucune donnée à un service de polices (RGPD).

- Titres : `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`, gras. Une touche classique, rassurante.
- Texte et interfaces (démos) : `"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`.
- Vidéos et visuels : Inter (gratuite) pour tout le texte à l'écran ; titres en gras, bleu nuit sur fond clair ou blanc sur bleu nuit.

## Logo

Logo texte, sans fichier image à maintenir :
- le mot **flowka** en minuscules, Inter (ou police système) extra-gras, bleu nuit ;
- suivi d'un **point jaune soleil** ;
- en dessous, **MARSEILLE** en petites capitales espacées, gris doux.

Sur fond bleu nuit : « flowka » en blanc, point jaune, « MARSEILLE » en `#AFC3D3`.
Icône (favicon, avatar réseaux) : carré arrondi bleu nuit, « f » blanc, point jaune : [`assets/favicon.svg`](assets/favicon.svg).

## Formes et composants

- Coins arrondis : 10 px pour les cartes et encadrés, boutons en pilule.
- Ombres très légères, bordure calcaire de 1 px.
- Étapes numérotées dans des pastilles jaunes, citations avec un filet jaune à gauche.
- Illustration : soleil, mer et calanque en aplats simples (voir l'accueil). Pas de photos de banque d'images ; de vraies photos de Hamza et de lieux du 13 quand elles seront disponibles.

## Vidéos (Reels et YouTube)

- Carte de fin : fond bleu nuit, logo blanc avec point jaune, texte « Diagnostic offert - flowka.dev » en blanc, bouton ou soulignement jaune.
- Sous-titres incrustés : blanc, contour ou bandeau bleu nuit à 80 %, mot clé surligné en jaune soleil.
- Captures des démos : utiliser les maquettes du repo Flowka-Demo, qui reprennent ces mêmes jetons.
- Mention « Scène reconstituée » en gris doux, petite taille, quand des proches jouent un rôle.

## Mise à jour

Toute modification de couleur ou de police se fait d'abord dans `assets/charte.css` et dans ce fichier, puis est reportée dans Flowka-Demo.
