# Portfolio — Massinissa Brakni

Portfolio statique piloté par **XML** (HTML5 / CSS3 / JavaScript natif, sans framework).

## Lancer le site en local

Comme les données sont chargées via `fetch()` depuis les fichiers `data/*.xml`, il faut ouvrir le projet avec un **serveur local** (les navigateurs bloquent `fetch()` sur `file://`).

```bash
python -m http.server 8000
```

Puis ouvre `http://localhost:8000` dans ton navigateur (ou utilise l'extension **Live Server** de VS Code).

## Modifier mes informations personnelles

Édite [data/profil.xml](data/profil.xml) (nom, prénom, adresse, téléphone, email, liens GitHub/LinkedIn/WhatsApp, en-tête terminal).

## Ajouter un projet

1. Crée un fichier `data/projets/mon-projet.xml` en t'inspirant de `data/projets/gest-equip.xml` ou `l2-resources.xml`.
2. Ajoute une balise `<projet id="mon-projet">` dans `data/projets.xml` avec le chemin `<fichier>data/projets/mon-projet.xml</fichier>`.
3. Place tes images dans `assets/images/projets/mon-projet/` (si une image est absente ou vide, un encart de remplacement s'affiche automatiquement).
4. (Optionnel) Ajoute une page de simulation dans `demos/mon-projet/index.html` et référence-la dans `<demo>`.

## Ajouter une compétence

Édite `data/competences.xml` et ajoute une balise :

```xml
<competence nom="Docker" niveau="70" />
```

## Ajouter / réordonner une section du menu

Édite `data/sections.xml` (attributs `id`, `icone`, `position="haut|bas"`, `actif="true"`).

## Remplacer les fichiers placeholders

Pense à remplacer les fichiers vides suivants par tes vrais fichiers :
- `assets/images/profil.jpg`
- `assets/cv.pdf`
