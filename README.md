# AI-Powered Job & Resume Matching Platform

A browser-based resume-to-job matching demo. Paste resume text or upload a text-based PDF/TXT file to see sample job postings ranked by skill overlap and text similarity.

## Features

- Extracts skills from resume text using an editable skill dictionary.
- Compares resume and job descriptions with TF-IDF and cosine similarity.
- Calculates a heuristic match score: 65% weighted skill fit and 35% text similarity.
- Shows matched skills, missing required skills, and missing preferred skills.
- Sorts results by match score or job title.
- Supports pasted text, TXT uploads, and text-based PDF uploads using PDF.js.
- Includes a sample resume and responsive browser interface.

## Project structure

All project files are in the repository root:

```text
.
├── index.html
├── style.css
├── app.js
├── matcher.js
├── skills.js
├── jobs.js
├── .gitignore
├── LICENSE
└── README.md
```

## Run locally

1. Clone or download this repository.
2. Open `index.html` in a modern browser.

Alternatively, run a local server from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`, then save.
4. Wait for GitHub Pages to publish the site.

## Customize

- Add or edit recognized skill aliases in `skills.js`.
- Add or edit sample job postings in `jobs.js`. Required and preferred skills should use keys from `skills.js`.
- Adjust the score weights in `matcher.js` if you change the scoring approach.

## How matching works

The app extracts known skills from the resume, calculates weighted skill coverage (required skills count twice), and compares the resume text with each job description using TF-IDF vectors and cosine similarity. The displayed score is a heuristic ranking score, not a probability of getting hired.

## Important limitations

- The included job listings are illustrative sample data, not live vacancies or verified employer openings.
- Matching is based on keywords and text similarity; it may miss equivalent skills or misunderstand context.
- PDF.js and Google Fonts are loaded from third-party CDNs. Resume text is processed in the browser by this app; there is no application backend or resume database.
- Scanned/image-only PDFs are not OCR-processed. DOCX files are not supported.
- This is an educational portfolio project, not a validated recruitment or hiring decision system.

## Roadmap

- DOCX parsing and OCR for scanned PDFs.
- Optional live job feeds through a documented job API.
- Embedding-based semantic matching and explainable recommendations.
- Resume improvement suggestions tailored to each job.

## License

MIT. See [LICENSE](LICENSE).
