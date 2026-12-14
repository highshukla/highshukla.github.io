// Edit course records here; teaching.html and cv.html render from this shared list.
(() => {
  const teaching = {
    current: [
      {
        term: "Summer semester 2026",
        title: "Algebraic Complexity Theory",
        institution: "University of Regensburg",
        details: "with C. S. Bhargav and Gorav Jindal",
      },
      {
        term: "Winter semester 2026/27",
        title: "Seminar on Representation Theory of Symmetric Groups",
        institution: "University of Regensburg",
      },
    ],
    previous: [
      {
        term: "Winter semester 2025/26",
        title: "Seminar Algebraische Flächen",
        institution: "Universität Bayreuth",
      },
      {
        term: "Winter semester 2025/26",
        title: "Einführung in die Geometrie: Projektive und Algebraische Geometrie",
        institution: "Universität Bayreuth",
        details: "Teaching assistant with Christian Gleissner",
      },
      {
        term: "Summer semester 2025",
        title: "Seminarkurs: Seminar zur Kohomologie kohärenter Garben",
        institution: "Universität Bayreuth",
      },
      {
        term: "Summer semester 2025",
        title: "Einführung in die Algebra",
        institution: "Universität Bayreuth",
        details: "Teaching assistant with Christian Gleissner",
      },
      {
        term: "Winter semester 2024/25",
        title: "Einführung in die Zahlentheorie und Algebraische Strukturen",
        institution: "Universität Bayreuth",
        details: "Teaching assistant with Christian Gleissner",
      },
      {
        term: "Winter semester 2021/22",
        title: "Einführung in die Theorie der Modulformen und Modulkurven",
        institution: "Universität Bayreuth",
        details: "Teaching assistant with Timo Keller",
      },
      {
        term: "Winter semester 2019/20",
        title: "Introduction to Complexity Theory",
        institution: "Universität des Saarlandes",
        details: "Teaching assistant with Markus Blaeser",
      },
      {
        term: "2017–18",
        title: "Abstract Algebra",
        institution: "Indian Institute of Technology Kanpur",
        details: "Teaching assistant with Manindra Agarwal",
      },
    ],
  };

  function makeCourse(course, cvLayout) {
    const entry = document.createElement(cvLayout ? "div" : "li");
    entry.className = cvLayout ? "cv-entry" : "course-row";

    const term = document.createElement("span");
    term.className = cvLayout ? "cv-date" : "course-term";
    term.textContent = course.term;

    const content = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = course.title;
    const metadata = document.createElement("p");
    metadata.textContent = [course.institution, course.details].filter(Boolean).join(" · ");

    content.append(title, metadata);
    entry.append(term, content);
    return entry;
  }

  document.querySelectorAll("[data-teaching-list]").forEach((container) => {
    const listName = container.dataset.teachingList;
    const courses = listName === "all"
      ? [...teaching.current, ...teaching.previous]
      : teaching[listName] || [];
    const cvLayout = container.dataset.teachingLayout === "cv";
    container.replaceChildren(...courses.map((course) => makeCourse(course, cvLayout)));
  });
})();
