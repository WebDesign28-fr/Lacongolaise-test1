# La Congolaise — Site vitrine (Blois)

Site vitrine + formulaire de réservation pour le restaurant **La Congolaise**
(2 Rue Pierre de Ronsard, 41000 Blois). Design inspiré de la structure de
newsoulfood.fr, adapté aux couleurs congolaises (bleu / jaune / rouge).

## 📁 Structure

```
test n3/
├── index.html              ← la page (tout est sur une seule page)
├── css/style.css           ← le design
├── js/script.js            ← les interactions (menu, galerie, formulaire…)
├── images/                 ← TES PHOTOS (voir _GUIDE-PHOTOS.txt)
│   ├── _GUIDE-PHOTOS.txt   ← quel fichier = quelle photo
│   └── favicon.svg
└── README.md
```

## ▶️ Voir le site

Double-clique sur **`index.html`** : il s'ouvre dans ton navigateur. C'est tout.

## 🖼️ Ajouter tes photos

✅ **Les 10 photos sont déjà installées** dans `images/` (converties en .jpg
et renommées). Pour en remplacer une plus tard, garde le même nom de fichier —
voir **`images/_GUIDE-PHOTOS.txt`** pour la liste complète.

## ✉️ Activer le formulaire de réservation (Formspree)

1. Crée un compte gratuit sur https://formspree.io
2. Crée un formulaire → tu obtiens un lien du type
   `https://formspree.io/f/abcdwxyz`
3. Dans **`index.html`**, cherche `YOUR_FORM_ID` et remplace toute l'URL
   d'action du formulaire par ton lien Formspree.

Tant que ce n'est pas fait, le formulaire affiche un message
« en cours de configuration » au lieu d'envoyer.

## 🌐 Mettre le site en ligne (gratuit)

Glisse simplement le dossier sur **Netlify Drop** (https://app.netlify.com/drop)
ou **Vercel** — le site est en ligne en quelques secondes. (Aucune installation,
c'est un site 100 % statique.)

## ✏️ Modifier les textes / prix

Tous les textes, plats et **prix (à confirmer)** sont dans `index.html`.
Les prix sont indicatifs : modifie-les directement dans le fichier.
```

🤖 Generated with [Claude Code](https://claude.com/claude-code)
