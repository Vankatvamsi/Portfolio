# Resume PDF Placement Instructions

To enable the **Download Resume** buttons in the portfolio:

1. Export your final resume as a PDF file.
2. Rename it to `resume.pdf` and place it directly inside this `public/` folder (`public/resume.pdf`).
3. Open `src/data/portfolioData.js` and set `resumeAvailable: true` inside `PERSONAL_INFO`.

Once `public/resume.pdf` is present and `resumeAvailable` is `true`, clicking **Download Resume** will immediately download `Vankat_Vamsi_Buddi_Resume.pdf`.
