// Edit publication records here; publications.html and cv.html render from this list.
(() => {
  const papers = [
    {
      title: "Multivariate Resultants: Complexity and Applications to Real Feasibility",
      titleLink: "https://goravjindal.github.io/assets/pdf/resultantsstoc2027.pdf",
      authors: "With C. S. Bhargav, Radu Curticapean, and Gorav Jindal.",
      citation: "Preprint, 2026; submitted to STOC 2027.",
      links: [{ label: "PDF ↗", href: "https://goravjindal.github.io/assets/pdf/resultantsstoc2027.pdf" }],
    },
    {
      title: "Approximate Polynomial Satisfiability and Integral Closure Membership in the Counting Hierarchy",
      titleLink: "https://arxiv.org/abs/2610.42138",
      authors: "With Sanyam Agarwal, Archit Hari, and Anurag Pandey.",
      citation: "Preprint, 2026; submitted to STOC 2027.",
      links: [{ label: "arXiv:2610.42138 ↗", href: "https://arxiv.org/abs/2610.42138" }],
    },
    {
      title: "When Hilbert Approximates: A Strong Nullstellensatz for Approximate Polynomial Satisfiability",
      titleLink: "https://drops.dagstuhl.de/entities/volume/LIPIcs-volume-383",
      authors: "With Sanyam Agarwal, Sagnik Dutta, and Anurag Pandey.",
      citation: "In the 41st Computational Complexity Conference (CCC 2026), LIPIcs, Volume 383, pp. 19:1–19:18.",
      links: [{ label: "LIPIcs volume ↗", href: "https://drops.dagstuhl.de/entities/volume/LIPIcs-volume-383" }],
    },
    {
      title: "11-descent on elliptic curves and twisted special <i>L</i>-value",
      authors: "With Céline Maistret.",
      citation: "Preprint, 2025.",
      links: [{ label: "arXiv:2501.09515 ↗", href: "https://arxiv.org/abs/2501.09515" }],
    },
    {
      title: "Towards a classification of isolated <i>j</i>-invariants",
      titleLink: "https://doi.org/10.1090/mcom/3956",
      authors: "With A. Bourdon, S. Hashimoto, T. Keller, Z. Klagsbrun, D. Lowry-Duda, T. Morrison, and F. Najman.",
      citation: "<i>Mathematics of Computation</i> 94 (351), 447–473, 2025.",
      links: [
        { label: "DOI ↗", href: "https://doi.org/10.1090/mcom/3956" },
        { label: "arXiv ↗", href: "https://arxiv.org/abs/2311.07740" },
      ],
    },
    {
      title: "The Cassels–Tate pairing on 2-Selmer groups of elliptic curves",
      authors: "With Michael Stoll.",
      citation: "Preprint, 2023.",
      links: [{ label: "arXiv:2302.01640 ↗", href: "https://arxiv.org/abs/2302.01640" }],
    },
    {
      title: "How many zeros of a random sparse polynomial are real?",
      authors: "With Gorav Jindal, Anurag Pandey, and Charilaos Zisopoulos.",
      citation: "Proceedings of the 45th International Symposium on Symbolic and Algebraic Computation (ISSAC), 273–280, 2020.",
      links: [
        { label: "DOI ↗", href: "https://doi.org/10.1145/3373207.3404031" },
        { label: "arXiv ↗", href: "https://arxiv.org/abs/1911.02540" },
      ],
    },
    {
      title: "Definable combinatorics with dense linear orders",
      authors: "With A. Kuber and A. Jain.",
      citation: "<i>Archive for Mathematical Logic</i> 59 (2020), no. 5–6, 679–701.",
      links: [{ label: "arXiv:1807.06097 ↗", href: "https://arxiv.org/abs/1807.06097" }],
    },
    {
      title: "On resource-bounded versions of van Lambalgen’s theorem",
      authors: "With D. Chakraborty and S. Nandakumar.",
      citation: "In <i>Theory and Applications of Models of Computation</i>, Lecture Notes in Computer Science 10185, 129–143, 2017.",
      links: [{ label: "arXiv:1704.01101 ↗", href: "https://arxiv.org/abs/1704.01101" }],
    },
  ];

  const thesis = {
    title: "On computation of the Cassels–Tate pairing",
    href: "https://doi.org/10.15495/EPub_UBT_00008348",
    institution: "Universität Bayreuth",
    year: "2024",
  };

  function appendTrustedMarkup(parent, markup) {
    const template = document.createElement("template");
    template.innerHTML = markup;
    parent.append(template.content.cloneNode(true));
  }

  function makeLink(link) {
    const anchor = document.createElement("a");
    anchor.href = link.href;
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
    anchor.textContent = link.label;
    return anchor;
  }

  function makePaper(paper, cvLayout) {
    const item = document.createElement("li");
    if (!cvLayout) item.className = "paper-row";

    const content = cvLayout ? item : document.createElement("div");
    if (!cvLayout) content.className = "paper-main";

    const title = document.createElement("strong");
    if (paper.titleLink) {
      const anchor = document.createElement("a");
      anchor.href = paper.titleLink;
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
      appendTrustedMarkup(anchor, paper.title);
      title.append(anchor);
    } else {
      appendTrustedMarkup(title, paper.title);
    }

    const details = document.createElement("p");
    details.append(document.createTextNode(`${paper.authors} `));
    appendTrustedMarkup(details, paper.citation);
    if (paper.links.length) {
      const links = document.createElement("span");
      if (cvLayout) links.className = "cv-links";
      links.append(document.createTextNode(" "));
      paper.links.forEach((link, index) => {
        if (index) links.append(document.createTextNode(" · "));
        links.append(makeLink(link));
      });
      details.append(links);
    }

    content.append(title, details);
    if (!cvLayout) item.append(content);
    return item;
  }

  document.querySelectorAll("[data-publication-list]").forEach((list) => {
    const cvLayout = list.dataset.publicationList === "cv";
    list.replaceChildren(...papers.map((paper) => makePaper(paper, cvLayout)));
  });

  document.querySelectorAll("[data-thesis-note]").forEach((note) => {
    const label = document.createElement("strong");
    label.textContent = "Thesis:";
    const link = document.createElement("a");
    link.href = thesis.href;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = thesis.title;
    note.replaceChildren(label, " ", link, document.createTextNode(`, ${thesis.institution}, ${thesis.year}.`));
  });
})();
