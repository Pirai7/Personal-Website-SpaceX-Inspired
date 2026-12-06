// Inject Schema.org Person JSON-LD structured data into <head>
const schemaScript = document.createElement("script");
schemaScript.type = "application/ld+json";
schemaScript.textContent = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Piraisudan K S",
  "alternateName": "Piraisudan",
  "url": "https://piraisudan.engineer/",
  "jobTitle": "Data Scientist",
  "description": "Data Scientist building predictive machine learning models, statistical analyses, and data pipelines in Python and SQL.",
  "sameAs": [
    "https://github.com/Pirai7",
    "https://www.linkedin.com/in/piraisudan-k-s/",
    "https://leetcode.com/u/Pirai7/",
    "https://builder.aws.com/community/@piraisudan"
  ],
  "knowsAbout": [
    "Data Science",
    "Machine Learning",
    "Statistical Modeling",
    "Data Analytics",
    "Python",
    "SQL"
  ]
});
document.head.appendChild(schemaScript);
