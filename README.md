# Shubham — Portfolio

Modern portfolio built with React + Vite. Pure black UI with red thread cursor.

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Folder Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── cv.pdf               ← Your actual CV PDF (already included)
└── src/
    ├── main.jsx
    ├── App.jsx              ← Assembles all sections in order
    ├── data/
    │   └── portfolioData.js ← Edit ALL your info here
    ├── hooks/
    │   └── index.js
    ├── components/
    │   ├── Icons.jsx
    │   ├── Navbar.jsx
    │   ├── ThreadCursor.jsx
    │   └── UI.jsx
    ├── pages/               ← One file per section
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── Resume.jsx         ← Download CV button → /public/cv.pdf
    │   ├── Education.jsx
    │   ├── Skills.jsx
    │   ├── Projects.jsx
    │   ├── Certifications.jsx
    │   ├── Achievements.jsx
    │   ├── Internship.jsx
    │   ├── Competitive.jsx    ← HackerRank, LeetCode, CodeChef, Codeforces
    │   └── Contact.jsx
    ├── assets/
    │   └── avatar.jpg
    └── styles/
        └── global.css
```

## Section Order
1. Home  2. About  3. Resume  4. Education  5. Skills
6. Projects  7. Certifications  8. Achievements
9. Internship  10. Competitive Programming  11. Contact

## CV Download
Your CV (`public/cv.pdf`) is already included. The Download button in the Resume section
points directly to this file. Only users with your site link can access it.
