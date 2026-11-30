# JSON-Driven Personal Portfolio Website

**Author:** Junard Gumatay
**Course:** IT 110 – Final Project  
**Section:** FVGW1
**GitHub Repository:** [https://github.com/junardgumatay-sys/Gumatay_Junard_FVGW1](https://github.com/junardgumatay-sys/Gumatay_Junard_FVGW1)  
**Live Website:** [https://yourusername.github.io/lastname-firstname-portfolio/](https://yourusername.github.io/lastname-firstname-portfolio/)  

---

## Project Description

A responsive, data-driven personal portfolio website built with vanilla HTML5, CSS3, and JavaScript. Rather than hardcoding portfolio information directly into the HTML markup, all personal details, skills, projects, education records, and social links are stored in a structured `data/portfolio.json` file. JavaScript asynchronously fetches, parses, and dynamically renders the content into semantic HTML5 containers, allowing new projects or portfolio updates to be added solely by editing the JSON file.

---

## Technologies Used

* **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
* **CSS3:** Custom properties (CSS variables), Flexbox, CSS Grid, and responsive media queries
* **JavaScript (ES6+):** `fetch()` API, `async/await`, `try/catch` error handling, and dynamic DOM manipulation
* **JSON:** Structured static data storage (`data/portfolio.json`)
* **Git & GitHub Pages:** Version control and static site deployment

---

## Key Features

### Core Architecture
* **Dynamic JSON Rendering:** Fetches and parses `data/portfolio.json` at runtime to populate the Hero, About Me, Skills, Projects, Education, Contact, and Footer sections.
* **Scalable Data Arrays:** Uses array iteration methods to render skills, projects, education entries, and social links automatically without modifying HTML or JavaScript code.
* **Loading & Error States:** Displays user feedback while fetching JSON data and handles network or parsing errors gracefully.
* **Responsive & Accessible Design:** Adapts cleanly across desktop, tablet, and mobile viewports with keyboard focus styles and high-contrast theming.

### Interactive Features
*(Customize the list below to match the 4+ features you implemented)*
* **Dark / Light Mode Toggle:** Switches between light and dark color themes and persists the user's preference in `localStorage`.
* **Responsive Mobile Navigation:** Collapses the navigation bar into an accessible toggleable menu on smaller screens.
* **Project Technology Filter:** Dynamically filters displayed project cards based on selected technology tags.
* **Active Section Highlighting:** Highlights the current section link in the navigation bar as the user scrolls down the page.
* **Back-to-Top Button:** Appears upon scrolling down and smoothly scrolls the viewport back to the top of the page.

---

## Folder Structure

```text
Lastname_Firstname_Section/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── project1.jpg
    ├── project2.jpg
    └── project3.jpg