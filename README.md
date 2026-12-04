# Portfolio de Carl Trépanier

Site bilingue en React, Vite et Tailwind CSS. Le français est servi à `/` et l'anglais à `/en/`.

```sh
npm install
npm run dev      # développement
npm run build    # compilation et génération des deux pages HTML
npm run preview  # aperçu de la version compilée
npm run lint
```

## Modifier le contenu

Tous les textes sont dans `src/content`, avec une version `fr` et une version `en` :

- `site.js` : menus, titres, formulaire et référencement
- `partners.js` : agences partenaires et autres collaborations
- `services.js`, `projects.js`, `testimonials.js`, `technologies.js`, `faq.js`

Pour ajouter un projet, déposer une image WebP de 1200 x 624 px dans `src/assets/projects`, puis copier un bloc de `projects.js`.

## Référencement

Le titre et la description de chaque langue sont dans `site.js`. Le plan du site et les données structurées (`src/structured-data.js`) sont générés à partir du contenu pendant `npm run build`. Les profils publics (GitHub, LinkedIn) se déclarent dans `PROFILES`, dans `site.js`.

## Formulaire de contact

Le formulaire utilise EmailJS. Ces variables doivent être définies dans `.env` et sur Vercel :
`VITE_APP_EMAILJS_SERVICE_ID`, `VITE_APP_EMAILJS_TEMPLATE_ID`, `VITE_APP_EMAILJS_PUBLIC_KEY`, `VITE_APP_EMAILJS_TO_NAME` et `VITE_APP_EMAILJS_TO_EMAIL`.
