const portfolioData = {
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Hobbies', href: '#hobbies' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 92 },
    { name: 'Vanilla JavaScript', level: 88 },
    { name: 'Responsive Design', level: 90 },
    { name: 'UI/UX Basics', level: 86 },
    { name: 'Git & GitHub', level: 80 },
  ],
  projects: [
    {
      title: 'Study Planner App',
      description: 'A simple productivity dashboard for tracking assignments and deadlines.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Portfolio Landing Page',
      description: 'A modern landing page focused on polished design and mobile responsiveness.',
      tech: ['HTML', 'CSS', 'JS'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Interactive Card UI',
      description: 'A component library concept for clean, card-based user experiences.',
      tech: ['CSS Grid', 'JavaScript'],
      github: '#',
      demo: '#',
    },
  ],
  hobbies: [
    { title: 'Design Exploration', icon: '🎨', description: 'I enjoy exploring modern UI concepts and visual layouts.' },
    { title: 'Photography', icon: '📷', description: 'Capturing everyday scenes and storytelling through visuals.' },
    { title: 'Gaming', icon: '🎮', description: 'I like strategy and puzzle games that sharpen creativity.' },
  ],
  contactInfo: [
    { label: 'Email', value: 'garciatristan66@gmail.com' },
    { label: 'Phone', value: '09452508305' },
    { label: 'Location', value: 'Manila, Philippines' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
  ],
  footerLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
};

const navList = document.getElementById('navList');
const skillsGrid = document.getElementById('skillsGrid');
const projectsContainer = document.getElementById('projects-container');
const hobbiesGrid = document.getElementById('hobbiesGrid');
const contactInfo = document.getElementById('contactInfo');
const socialLinks = document.getElementById('socialLinks');
const footerLinks = document.getElementById('footerLinks');
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const themeToggle = document.getElementById('themeToggle');
const loader = document.getElementById('loader');
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const backToTop = document.getElementById('backToTop');

const projects = [
  {
    title: 'Study Planner App',
    description: 'A simple productivity dashboard for tracking assignments and deadlines.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Portfolio Landing Page',
    description: 'A modern landing page focused on polished design and mobile responsiveness.',
    tech: ['HTML', 'CSS', 'JS'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Interactive Card UI',
    description: 'A component library concept for clean, card-based user experiences.',
    tech: ['CSS Grid', 'JavaScript'],
    github: '#',
    demo: '#',
  },
];

function renderNavLinks() {
  navList.innerHTML = portfolioData.navLinks
    .map(
      (link) => `
        <li>
          <a class="nav-link" href="${link.href}">${link.label}</a>
        </li>
      `
    )
    .join('');
}

function renderSkills() {
  skillsGrid.innerHTML = portfolioData.skills
    .map(
      (skill) => `
        <div class="skill-card reveal">
          <h3>${skill.name}</h3>
          <div class="skill-card__bar" aria-hidden="true">
            <span style="width: ${skill.level}%"></span>
          </div>
        </div>
      `
    )
    .join('');
}

function renderProjects() {
  projectsContainer.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <p><strong>Technologies:</strong> ${project.tech.join(', ')}</p>
          <div class="project-links">
            <a href="${project.github}" target="_blank" rel="noreferrer">GitHub</a>
            <a href="${project.demo}" target="_blank" rel="noreferrer">Live Demo</a>
          </div>
        </article>
      `
    )
    .join('');
}

function renderHobbies() {
  hobbiesGrid.innerHTML = portfolioData.hobbies
    .map(
      (hobby) => `
        <article class="hobby-card reveal">
          <div class="hobby-icon">${hobby.icon}</div>
          <h3>${hobby.title}</h3>
          <p>${hobby.description}</p>
        </article>
      `
    )
    .join('');
}

function renderContactInfo() {
  contactInfo.innerHTML = portfolioData.contactInfo
    .map(
      (item) => `
        <p><strong>${item.label}:</strong> ${item.value}</p>
      `
    )
    .join('');
}

function renderSocialLinks() {
  socialLinks.innerHTML = portfolioData.socials
    .map(
      (link) => `
        <li>
          <a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>
        </li>
      `
    )
    .join('');
}

function renderFooterLinks() {
  footerLinks.innerHTML = portfolioData.footerLinks
    .map(
      (link) => `
        <li>
          <a href="${link.href}">${link.label}</a>
        </li>
      `
    )
    .join('');
}

function initializeReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function initializeNavigationHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('active', isActive);
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));
}

function toggleMenu() {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

function initializeThemeToggle() {
  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.querySelector('.theme-toggle__icon').textContent = '☀️';
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const darkMode = document.body.classList.contains('dark-theme');
    themeToggle.querySelector('.theme-toggle__icon').textContent = darkMode ? '☀️' : '🌙';
    localStorage.setItem('portfolio-theme', darkMode ? 'dark' : 'light');
  });
}

function initializeFormValidation() {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      formMessage.textContent = 'Please complete all fields before submitting.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      return;
    }

    formMessage.textContent = 'Thank you for your message! I will get back to you soon.';
    form.reset();
  });
}

function initializeBackToTop() {
  const toggleButton = () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  };

  toggleButton();
  window.addEventListener('scroll', toggleButton);

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initializeLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 350);
  });
}

function initializeMenu() {
  menuToggle.addEventListener('click', toggleMenu);
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function init() {
  renderNavLinks();
  renderSkills();
  renderProjects();
  renderHobbies();
  renderContactInfo();
  renderSocialLinks();
  renderFooterLinks();
  initializeReveal();
  initializeNavigationHighlight();
  initializeThemeToggle();
  initializeFormValidation();
  initializeBackToTop();
  initializeLoader();
  initializeMenu();
}

init();
