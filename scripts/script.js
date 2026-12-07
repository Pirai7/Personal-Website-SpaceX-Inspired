// Inject Schema.org Person JSON-LD structured data into <head>
const schemaScript = document.createElement("script");
schemaScript.type = "application/ld+json";
schemaScript.textContent = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Piraisudan K S",
  "alternateName": "Piraisudan",
  "url": "https://piraisudan.engineer/",
  "jobTitle": "Data Scientist and Software Engineer",
  "description": "Portfolio of Piraisudan K S, a Software and Data Science Engineer building scalable web apps, data analytics pipelines, and clean interactive systems.",
  "sameAs": [
    "https://github.com/Pirai7",
    "https://www.linkedin.com/in/piraisudan-k-s/",
    "https://leetcode.com/u/Pirai7/",
    "https://builder.aws.com/community/@piraisudan",
    "https://www.kaggle.com/piraisudanks"
  ],
  "knowsAbout": [
    "Software Engineering",
    "Data Science",
    "Data Analytics",
    "Web Development"
  ]
});
document.head.appendChild(schemaScript);

// Toggle mobile navigation menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}
