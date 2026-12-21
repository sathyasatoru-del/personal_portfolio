# Ros Monycheysattia — Personal Portfolio

A responsive single-page portfolio for Ros Monycheysattia, a third-year Computer Science student at the Royal University of Phnom Penh and Junior Full-Stack Web Developer. The site uses a light editorial visual system, with an optional dark theme.

## Technologies

- Vue 3 with Composition API and `<script setup>`
- Vite
- Custom CSS
- JavaScript
- Font Awesome
- Google Fonts: Space Grotesk and Inter

## Run locally

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Vite prints the local URL in the terminal. Create a production build with `npm run build`; use `npm run preview` to serve that build locally.

## Folder structure

```text
public/
  certificates/       Replaceable certificate image or PDF files
  images/             Profile and project screenshots
  cv.pdf              Replaceable CV download
src/
  components/         Page sections and reusable certificate modal
  composables/        Shared theme preference
  data/               Project, skill, and certificate content
  App.vue
  main.js
  style.css
```

## Replace your images and CV

- **Profile photo:** replace `public/images/profile.png` with your portrait. PNG, JPG, JPEG, and WEBP are supported by the browser; if you use a different filename or extension, update the image path in `src/components/ProfileImage.vue`. The portrait placeholder appears if the file is missing.
- **Project screenshots:** replace `public/images/phone-shop.png` and `public/images/pc-store.png` with genuine screenshots of your projects. Keep the names or change the corresponding `image` values in `src/data/projects.js`. If a screenshot is missing, the page shows a labeled placeholder instead of a broken image.
- **CV:** put `Ros MONYCHEYSATTIA .CV.pdf` inside `public/`. The hero button is set to download that exact filename. If you choose another filename, update its `href` and `download` values in `src/components/Hero.vue`.

## Certificates

There are exactly five certificate cards. Put each certificate in `public/certificates/` and use one of these names:

```text
certificate-1.png
certificate-2.png
certificate-3.png
certificate-4.png
certificate-5.png
```

PNG, JPG, JPEG, and WEBP work as image previews. PDFs can also be used: update the matching object's `image` and `file` paths in `src/data/certificates.js`, and set `type` to `pdf` to use the embedded PDF viewer. Update each object's title, institution, date, and description in that same file. Placeholder values are intentionally provided until actual certificate details are available. Do not add or remove objects if you want to keep the five-card layout.

Certificate 1 is configured to use `/image/year1.jpg`. Put that file at `public/image/year1.jpg`, or change its `image` and `file` values in `src/data/certificates.js` if you store it elsewhere.

## Update personal information

- Edit the hero introduction in `src/components/Hero.vue`.
- Edit the biography and highlights in `src/components/About.vue`.
- Edit education details in `src/components/Education.vue`.
- Edit contact placeholders and destination links in `src/components/Contact.vue` and social placeholders in `src/components/Hero.vue` / `src/components/Footer.vue`.
- Edit skill groups in `src/data/skills.js` and project content/URLs in `src/data/projects.js`.
- Change colors, spacing, responsive layouts, and typography in `src/style.css`.

The contact form validates its fields in the browser and submits messages to the configured Formspree endpoint. Set the Formspree form's target email to the contact email listed on the site. The theme choice is saved in browser local storage. The supplied PC Store Live Demo opens the configured Vercel site in a new tab. Other missing social and repository links are clearly marked as placeholders.
# personal_portfolio
