# AI-Powered Job & Resume Matching Platform

A website that ranks job postings against your resume. Paste your resume, and it shows a match score for each job, the skills you already have, and the required skills you are missing.

Everything runs in the browser with plain HTML, CSS and JavaScript (PDF.js is loaded from a CDN for PDF reading). No backend, no build step, and your resume never leaves your device.

## Features
- Skill extraction from resume text using an editable skill dictionary
- TF-IDF + cosine similarity between resume and each job description
- Weighted score: 65% skill fit (required skills count double) + 35% text similarity
- Matched, missing-required and missing-preferred skills for every job
- Sort results, upload a PDF or `.txt` resume (PDFs are read in the browser with PDF.js), one-click sample resume
- Responsive, keyboard accessible, reduced-motion friendly

## Project structure
```
ai-job-resume-matcher/
├── index.html        # page
├── css/style.css     # styles
├── js/
│   ├── skills.js     # skill dictionary (extend this)
│   ├── matcher.js    # skill extraction + TF-IDF matching engine
│   └── app.js        # UI logic
├── data/jobs.js      # sample job postings (extend this)
├── LICENSE
└── README.md
```

## Run locally
Open `index.html` in a browser. Or serve the folder: `python -m http.server 8000` and visit http://localhost:8000.

## Deploy on GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Customize
- Add skills to `js/skills.js` (`"skill name": ["spelling 1", "spelling 2"]`).
- Add jobs to `data/jobs.js` with `required` and `preferred` skills that exist in the dictionary.
- Tune the weights in `js/matcher.js` (`0.65` and `0.35`).

## Roadmap
- DOCX resume upload and OCR for scanned PDFs
- Live job feeds through a job API
- Embedding-based semantic matching
- Resume improvement suggestions per job

## License
MIT
