let allProjects = [];
let activeTechFilter = 'All';

// INITIALIZE 
async function loadPortfolio() {
    const loadingEl = document.getElementById('loading-state');
    const errorEl = document.getElementById('error-state');

    try {
        
        loadingEl.hidden = false;
        errorEl.hidden = true;

        const response = await fetch('data/portfolio.json');

        if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();


        loadingEl.hidden = true;

        renderPersonalInfo(data.personalInfo);
        renderSkills(data.skills);

        allProjects = data.projects || [];
        renderFilterButtons(allProjects);
        renderProjects(allProjects);

        renderEducation(data.education);
        renderSocialLinks(data.socialLinks);

        initActiveNavigation();

    } catch (error) {
        console.error('Portfolio fetch error:', error);
        loadingEl.hidden = true;
        errorEl.textContent = `Error loading portfolio data: ${error.message}. Verify that data/portfolio.json exists and contains valid JSON.`;
        errorEl.hidden = false;
    }
}

// DOM Render
function renderPersonalInfo(info) {
    if (!info) return;

    // Home 
    const heroImg = document.getElementById('hero-image');
    heroImg.src = info.profileImage;
    heroImg.alt = `Profile photo of ${info.fullName}`;

    document.getElementById('hero-name').textContent = info.fullName;
    document.getElementById('hero-role').textContent = info.role;
    document.getElementById('hero-tagline').textContent = info.tagline;

    const ctaBtn = document.getElementById('hero-cta');
    ctaBtn.textContent = info.ctaText || 'View My Work';
    ctaBtn.href = info.ctaLink || '#projects';

    // About 
    if (info.about) {
        document.getElementById('about-intro').textContent = info.about.introduction;
        document.getElementById('about-background').textContent = info.about.background;
        document.getElementById('about-interests').textContent = info.about.interests;
        document.getElementById('about-goals').textContent = info.about.goals;
    }

    // Contact email
    const emailLink = document.getElementById('contact-email');
    emailLink.textContent = info.email;
    emailLink.href = `mailto:${info.email}`;

    // Footer
    const year = info.copyrightYear || new Date().getFullYear();
    document.getElementById('footer-text').textContent = `© ${year} ${info.fullName}. All rights reserved.`;
}

function renderSkills(skillsArray) {
    const container = document.getElementById('skills-container');
    container.innerHTML = '';

    skillsArray.forEach((skillGroup) => {
        const article = document.createElement('article');
        article.className = 'skill-card';

        const heading = document.createElement('h3');
        heading.textContent = skillGroup.category;

        const ul = document.createElement('ul');
        ul.className = 'skill-list';

        skillGroup.items.forEach((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
        });

        article.appendChild(heading);
        article.appendChild(ul);
        container.appendChild(article);
    });
}

function renderProjects(projectsArray) {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    if (projectsArray.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.textContent = 'No projects match your current filter or search.';
        container.appendChild(emptyMsg);
        return;
    }

    projectsArray.forEach((project) => {
        const article = document.createElement('article');
        article.className = 'project-card';

        const img = document.createElement('img');
        img.src = project.image;
        img.alt = `Screenshot of ${project.title}`;
        img.loading = 'lazy';

        const body = document.createElement('div');
        body.className = 'project-body';

        const title = document.createElement('h3');
        title.textContent = project.title;

        const desc = document.createElement('p');
        desc.textContent = project.description;

        const techList = document.createElement('ul');
        techList.className = 'tech-tags';

        project.technologies.forEach((tech) => {
        const tag = document.createElement('li');
        tag.textContent = tech;
        techList.appendChild(tag);
        });

        const link = document.createElement('a');
        link.href = project.link;
        link.textContent = 'View Project';
        link.className = 'project-link';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        body.appendChild(title);
        body.appendChild(desc);
        body.appendChild(techList);
        body.appendChild(link);

        article.appendChild(img);
        article.appendChild(body);
        container.appendChild(article);
    });
}

function renderEducation(educationArray) {
    const container = document.getElementById('education-container');
    container.innerHTML = '';

    educationArray.forEach((edu) => {
        const article = document.createElement('article');
        article.className = 'education-card';

        const program = document.createElement('h3');
        program.textContent = edu.program;

        const institution = document.createElement('p');
        institution.className = 'edu-institution';
        institution.textContent = `${edu.institution} | ${edu.dates}`;

        const desc = document.createElement('p');
        desc.textContent = edu.description;

        article.appendChild(program);
        article.appendChild(institution);
        article.appendChild(desc);
        container.appendChild(article);
    });
}

function renderSocialLinks(linksArray) {
    const container = document.getElementById('social-links-container');
    container.innerHTML = '';

    linksArray.forEach((social) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = social.url;
        a.textContent = social.platform;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';

        li.appendChild(a);
        container.appendChild(li);
    });
}

// Filter + Keyword Search
function renderFilterButtons(projectsArray) {
    const filterContainer = document.getElementById('project-filters');
    filterContainer.innerHTML = '';

    const techSet = new Set(['All']);
    projectsArray.forEach((project) => {
        project.technologies.forEach((tech) => techSet.add(tech));
    });

    techSet.forEach((tech) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = tech;
        btn.className = tech === activeTechFilter ? 'filter-btn active' : 'filter-btn';

        btn.addEventListener('click', () => {
        activeTechFilter = tech;
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyProjectFilters();
        });

        filterContainer.appendChild(btn);
    });
}

function applyProjectFilters() {
    const searchTerm = document.getElementById('project-search').value.toLowerCase().trim();

    const filtered = allProjects.filter((project) => {
        const matchesTech = activeTechFilter === 'All' || project.technologies.includes(activeTechFilter);
        const matchesSearch =
        project.title.toLowerCase().includes(searchTerm) ||
        project.description.toLowerCase().includes(searchTerm) ||
        project.technologies.some((t) => t.toLowerCase().includes(searchTerm));

        return matchesTech && matchesSearch;
    });

    renderProjects(filtered);
}

document.getElementById('project-search').addEventListener('input', applyProjectFilters);

// Dark / Light Mode
const themeToggleBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggleBtn.textContent = 'Light Mode';
}

themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    themeToggleBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
});

// Mobile Navigation 
const menuToggleBtn = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggleBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu 
document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggleBtn.setAttribute('aria-expanded', 'false');
    });
});

// Back-to-Top & Navigation Highlight
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    backToTopBtn.hidden = window.scrollY <= 350;
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

function initActiveNavigation() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(
        (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
            }
        });
        },
        { rootMargin: '-30% 0px -60% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
}

// Start DOM load
document.addEventListener('DOMContentLoaded', loadPortfolio);