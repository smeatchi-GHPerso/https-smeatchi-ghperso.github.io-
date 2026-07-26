# Site académique personnel — mode d'emploi

Site statique bilingue (français / anglais), sans base de données ni serveur applicatif.
Tout le contenu tient dans **un seul fichier à modifier** : `data/contenu.js`.

---

## 1. Publier le site sur GitHub Pages

Vous n'avez besoin d'aucune ligne de commande : tout se fait depuis le navigateur.

### Étape 1 — créer le dépôt

1. Créez un compte sur **github.com** si vous n'en avez pas.
2. Cliquez sur **New repository**.
3. Nommez le dépôt exactement `votre-identifiant.github.io`
   (par exemple `sourou-meatchi.github.io`). C'est ce nom qui donnera l'adresse du site.
4. Cochez **Public**, puis **Create repository**.

### Étape 2 — déposer les fichiers

1. Sur la page du dépôt, cliquez sur **uploading an existing file**.
2. Glissez-déposez **le contenu du dossier `site/`** — c'est-à-dire `index.html`,
   les dossiers `assets/`, `data/`, `fichiers/` et le fichier `.nojekyll`.
   Ne déposez pas le dossier `site` lui-même, mais ce qu'il contient.
3. En bas de la page, cliquez sur **Commit changes**.

### Étape 3 — activer la publication

1. Onglet **Settings** du dépôt, puis **Pages** dans le menu de gauche.
2. Sous *Build and deployment* → *Source*, choisissez **Deploy from a branch**.
3. Branche : `main`, dossier : `/ (root)`. Cliquez sur **Save**.
4. Patientez une à deux minutes. Le site est en ligne à l'adresse
   `https://votre-identifiant.github.io`.

> Un nom de domaine personnel (par exemple `sourou-meatchi.fr`) peut être
> ajouté ensuite depuis **Settings → Pages → Custom domain**.

---

## 2. Ajouter un document

C'est l'opération la plus fréquente. Elle prend deux minutes.

1. **Déposez le fichier** dans le dossier `fichiers/` du dépôt
   (bouton *Add file → Upload files* sur GitHub).
2. **Ouvrez `data/contenu.js`** sur GitHub et cliquez sur l'icône crayon.
3. Dans la liste `ressources`, copiez un bloc existant et adaptez-le :

```js
  {
    id: "cours-econumerique-seance1",
    titre: { fr: "Séance 1 — Les effets de réseau",
             en: "Session 1 — Network Effects" },
    type: "pdf",
    fichier: "fichiers/econumerique-seance1.pdf",
    taille: "1,2 Mo",
    date: "2026-09",
    ouvrir: true,
    mis_en_avant: false,
    cours: { fr: "Économie du numérique", en: "Digital Economics" },
    description: {
      fr: "Support de la première séance : externalités de réseau, effets croisés, verrouillage.",
      en: "First session slides: network externalities, cross-side effects, lock-in."
    },
    mots: ["plateformes", "effets de réseau"]
  },
```

4. Cliquez sur **Commit changes**. Le site se met à jour en une minute environ.

### Les champs, un par un

| Champ | Rôle |
|---|---|
| `id` | Identifiant unique, sans espace ni accent. Permet de relier la ressource à un cours. |
| `titre` | Le nom affiché, en français et en anglais. |
| `type` | `pdf`, `docx`, `xlsx`, `pptx`, `html`, `zip` ou `lien`. Détermine la couleur de la vignette. |
| `fichier` | Chemin depuis la racine du site : `fichiers/mon-document.pdf`. Pour `type: "lien"`, mettez l'URL complète. |
| `taille` | Purement informatif, écrit à la main. |
| `date` | Format libre, par exemple `2026-09`. |
| `ouvrir` | `true` si le fichier s'ouvre dans le navigateur (PDF, HTML) : un bouton « Ouvrir » s'ajoute. |
| `mis_en_avant` | `true` pour placer la ressource en tête de liste avec un liseré doré. |
| `acces` | `"prive"` pour afficher « Sur demande » au lieu du lien de téléchargement (corrigés, sujets d'examen). |
| `cours` | Sert aussi de filtre dans la barre au-dessus de la liste. |
| `mots` | Mots-clés affichés et pris en compte par la recherche. |

---

## 3. Modifier les autres contenus

Tout se passe dans `data/contenu.js`, dans l'ordre du fichier :

1. **`profil`** — nom, titre, accroche, biographie, liens (courriel, ORCID, LinkedIn…).
   Un lien laissé vide (`""`) n'apparaît pas sur le site : inutile de supprimer la ligne.
2. **`axes`** — les cartes de la section Recherche.
3. **`enseignements`** — vos cours. Le tableau `ressources: ["id1", "id2"]` crée
   automatiquement des boutons vers les supports correspondants.
4. **`publications`** — les trois entrées fournies sont des gabarits **à remplacer par
   vos références réelles**. Le champ `doi` suffit : le lien vers doi.org est construit tout seul.
5. **`pied`** — mentions et licence affichées en bas de page.

### Ajouter votre photo

Déposez une image carrée (600 × 600 pixels suffisent) dans `assets/img/`,
puis renseignez le champ `photo` du profil :

```js
  photo: "assets/img/portrait.jpg",
```

Tant que ce champ reste vide, le site affiche votre monogramme.

---

## 4. Vérifier avant de publier

Ouvrez `index.html` par un double-clic : le site fonctionne aussi en local,
sans serveur. C'est le meilleur moyen de contrôler une modification avant de l'envoyer.

**Si la page reste blanche ou affiche un message d'erreur**, c'est presque toujours
une faute de syntaxe dans `data/contenu.js` : une virgule manquante entre deux blocs,
un guillemet non fermé, une accolade oubliée. Appuyez sur **F12** puis ouvrez l'onglet
*Console* : le navigateur indique la ligne fautive.

Trois règles suffisent à éviter 95 % des erreurs :

- une virgule entre deux blocs `{ … }`, jamais après le dernier ;
- des guillemets droits `"` et non typographiques `“ ”` ;
- chaque `{` fermée par une `}`.

---

## 5. Arborescence

```
index.html              page unique du site
.nojekyll               indispensable : évite que GitHub ignore certains fichiers
data/
  contenu.js            ← le seul fichier à modifier au quotidien
assets/
  css/style.css         mise en forme
  js/app.js             moteur d'affichage (ne pas modifier)
  img/                  photo de profil, illustrations
fichiers/               ← déposez ici vos PDF, DOCX, XLSX, PPTX…
  Simulateur_RMS_Angers.html
  Simulateur_RM_Hotel_Angers.xlsx
  Guide_Etudiant_Revenue_Management.docx
  Fiche_Enseignant_Revenue_Management.docx
```

---

## 6. Notes techniques

- Aucune dépendance externe : ni bibliothèque, ni police distante, ni service tiers.
  Le site fonctionne hors connexion et ne dépose aucun cookie de suivi.
- Le seul stockage local est la langue choisie par le visiteur.
- Le simulateur de revenue management est un fichier HTML autonome : il s'ouvre
  directement dans un nouvel onglet depuis la fiche ressource, ou se télécharge
  pour un usage hors ligne en salle de cours.
- La fiche enseignant est marquée `acces: "prive"` : elle apparaît dans la liste
  mais renvoie vers votre contact au lieu d'être téléchargeable. Retirez cette ligne
  si vous souhaitez la diffuser librement.
- Le site est responsive, imprimable et accessible au clavier.
