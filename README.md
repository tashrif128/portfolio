# Tashrif Ahmed — Portfolio

Professional portfolio for Tashrif Ahmed, focused on Financial Analytics, Data Analytics, Business Intelligence, Operations Research, and related business decision-support roles.

## Local development

```bash
npm install
npm run dev
```

Because this project is configured for the GitHub Pages repository `portfolio`, Vite may show the local site under a URL such as:

```text
http://localhost:5173/portfolio/
```

This is only the local development address on your own computer.

## Public website address

The project is preconfigured for:

```text
https://tashrif128.github.io/portfolio/
```

To make that address live, create/push the project to the GitHub repository:

```text
https://github.com/tashrif128/portfolio
```

Then enable **Settings → Pages → Source: GitHub Actions**. The included `.github/workflows/deploy.yml` workflow deploys the site automatically after a push to `main`.

## Production build

```bash
npm run build
```

## CV

The Download CV button uses:

```text
public/CV_Tashrif_Ahmed.pdf
```

## Profile photo

The portrait uses:

```text
public/images/profile.jpg
```

## Certificate PDFs

Certificate cards support click-to-view PDF files. Put certificate PDFs inside:

```text
public/certificates/
```

Then set the matching `file` field in `src/data/profile.js`, for example:

```js
{
  name: "Intermediate Python",
  issuer: "DataCamp",
  year: "",
  file: "intermediate-python.pdf",
}
```

When `file` is present, the website automatically displays a **View certificate** link.
