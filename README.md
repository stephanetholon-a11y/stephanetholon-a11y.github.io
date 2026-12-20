# Site de Stéphane Tholon

Ouvrir `index.html` dans un navigateur pour consulter le site. Les pages, les styles, la figure et le parcours fonctionnent localement, sans installation ni service externe. Le lien GitHub et l’envoi de courriels utilisent les applications du visiteur.

## Mettre à jour le site

Les données sont regroupées dans `assets/scripts/content.js`.

- `profile` contient le nom, l’adresse électronique, le profil GitHub et le chemin du CV.
- `navigation` définit les liens du menu.
- `pages` contient les titres, les introductions et les descriptions des pages.
- `cvEntries` décrit le parcours, dans l’ordre d’affichage.
- `documents` regroupe les rapports et les documents d’enseignement.

Les pages HTML contiennent également un résumé et des liens de secours pour les navigateurs sans JavaScript. Après un changement d’identité, de coordonnées, de titre ou d’introduction, vérifier ces textes et les métadonnées dans les fichiers HTML concernés.

## Mettre un PDF en ligne

1. Déposer le PDF dans `assets/documents/` avec un nom simple, par exemple `rapport-controle.pdf`.
2. Dans `documents`, chercher le bloc correspondant et remplacer `file: null` par `file: "assets/documents/rapport-controle.pdf"`.
3. Recharger la page et tester les boutons « Ouvrir le PDF » et « Télécharger ».

Tant que `file` vaut `null`, les deux boutons restent visibles et grisés. Une fois le chemin renseigné, le premier ouvre le PDF dans un nouvel onglet et le second le télécharge, comme sur la page du CV. Pour conserver les liens déjà diffusés, ne pas changer les identifiants des documents existants.

### Ajouter un rapport

Insérer un objet dans la liste `documents` en séparant les objets par une virgule. Utiliser un identifiant unique composé de lettres minuscules, de chiffres et de tirets.

```js
{
  id: "mon-rapport",
  section: "research",
  year: "2026",
  kind: "Rapport de stage",
  shortTitle: "Titre court pour l’accueil",
  title: "Titre complet du rapport",
  summary: "Résumé du travail.",
  file: "assets/documents/mon-rapport.pdf"
}
```

Le résumé et le titre court sont facultatifs. Les deux rapports les plus récents s’affichent sur l’accueil. À année égale, l’ordre de la liste est conservé.

### Ajouter un cours ou des exercices

```js
{
  id: "mon-cours",
  section: "teaching",
  group: "prebac",
  year: "2026",
  kind: "Notes de cours",
  title: "Titre du cours",
  file: null
}
```

Choisir `prebac` pour le secondaire ou `postbac` pour le supérieur. Le nombre de documents indiqué sur l’accueil s’ajuste automatiquement.

### Page CV

Le parcours est public. Avec `profile.cvFile` à `null`, le CV en PDF reste hors ligne. Pour en diffuser une version, préparer un fichier distinct, par exemple `assets/documents/cv-public.pdf`, vérifier les coordonnées qu’il contient et renseigner ce chemin dans `profile.cvFile`.

## Fonctionnement

- `assets/scripts/app.js` génère les pages à partir des données.
- `assets/scripts/theme.js` applique le thème du système ou le dernier choix du visiteur si le stockage local est disponible.
- `assets/scripts/controls.js` gère le menu et prépare le courriel avec un lien `mailto:`. Le formulaire ne stocke aucune saisie. Seul le visiteur valide l’envoi dans sa messagerie.
- `assets/scripts/heat.js` calcule le graphe d’une solution de l’équation de la chaleur dans le plan. La surface est affichée sur un carré de côté 4. Chaque gaussienne initiale de hauteur h et de paramètre a devient h a / (a + 4t) × exp(−r² / (a + 4t)), où r désigne la distance au centre. La coupe rouge garde la même ordonnée pendant la diffusion.
- `assets/styles/main.css` contient les couleurs, la mise en page, les règles pour écrans étroits et l’impression.

## Publication sur GitHub Pages

Adresse du site : [stephanetholon-a11y.github.io](https://stephanetholon-a11y.github.io/).

Le dépôt est public. Tous les fichiers envoyés sur GitHub sont donc consultables, y compris ceux qui ne sont pas repris sur le site. Garder les documents privés hors du dépôt. Le fichier personnel `assets/documents/cv-stephane-tholon.pdf` est exclu par `.gitignore`.

Dans **Settings → Pages → Build and deployment**, choisir **GitHub Actions** comme source. Le workflow [Site académique](https://github.com/stephanetholon-a11y/stephanetholon-a11y.github.io/actions/workflows/pages.yml) prépare le site avec `node build.mjs` (Node.js 20 ou supérieur, sans dépendances) et publie le contenu de `dist` à la racine du domaine.

Pour mettre à jour le site, récupérer les dernières modifications dans GitHub Desktop, vérifier les fichiers modifiés, faire un commit sur `main` puis choisir **Push origin**. Chaque envoi sur `main` déclenche une publication. Pour republier la même version, utiliser **Actions → Site académique → Run workflow** sur `main`.

Seuls les PDF référencés dans `content.js` sont copiés dans `dist`. Utiliser des noms sans espaces ni accents, avec des lettres, chiffres, tirets ou traits de soulignement. Un fichier manquant bloque la publication.

GitHub Pages ne lit pas les règles `_headers` et `_redirects`. La redirection de l’ancien parcours est assurée par `parcours.html`.
