export const site = {
  name: "SYRKHAN MADIYEV",
  role: "FRONTEND DEVELOPER",
  /** Production origin — metadataBase, sitemap, robots, JSON-LD. */
  url: "https://syrkhanmadiyev.vercel.app",
  /** First job (Mindwave, Aug 2024): "N+ years of experience" counts from here. */
  careerStart: "2024-08-01",
  email: "madiev.inc@gmail.com",
  phone: "+7 771 509 3213",
  linkedin: "https://www.linkedin.com/in/syrkhan-madiyev-5b7a11291/",
  github: "https://github.com/Syrhundred",
  /** Built from cv/cv.tex — `pdflatex -output-directory=public cv/cv.tex`. */
  cv: "/cv.pdf",
};

export const phoneHref = `tel:${site.phone.replace(/\s/g, "")}`;
