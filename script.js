const resumeData = {
  personal: {
    name: 'Jayveer Jebaliya',
    location: 'Gandhinagar, Gujarat',
    email: 'Jayveerjebaliya17@gmail.com',
    phone: '6351342418',
    linkedIn: 'https://www.linkedin.com/in/jayveer-jebaliya-616305342/',
    github: '#',
  },
  about: 'I am a dedicated developer with a strong focus on full-stack web applications, AI, and machine learning. I enjoy building scalable user experiences and solving real-world problems with modern web technologies.',
  skills: [
    'Python',
    'JavaScript',
    'ReactJS',
    'Node.js',
    'MySQL',
    'MongoDB',
    'TensorFlow',
    'PyTorch',
    'Scikit-learn',
    'Hugging Face',
    'Transformers',
    'LangChain',
    'YOLOv8',
    'OpenCV',
    'FastAPI',
    'Streamlit',
    'Docker',
    'Git',
  ],
  projects: [
    {
      title: 'School ERP Management System',
      description: 'Built a complete MERN stack school ERP with attendance, timetable, results and role-based access controls backed by REST APIs.',
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'REST API'],
    },
    {
      title: 'Weather Dashboard',
      description: 'Responsive weather dashboard using live API data and polished UI for a seamless forecasting experience.',
      tech: ['JavaScript', 'HTML', 'CSS', 'API Integration'],
    },
    {
      title: 'AI-Powered Internship Recommendation System',
      description: 'Intelligent internship matching system built with FastAPI, Streamlit and vector embeddings.',
      tech: ['FastAPI', 'Streamlit', 'Python', 'Embeddings'],
    },
    {
      title: 'Aquatic Object Detection',
      description: 'Developed an OpenCV and YOLOv8 based object detection system for underwater environments.',
      tech: ['YOLOv8', 'OpenCV', 'Computer Vision'],
    },
  ],
  experience: [
    {
      role: 'React Developer',
      company: 'AndSwitch Tech',
      period: 'Nov 2024 – Apr 2025',
      highlights: [
        'Built responsive UI using React, HTML, CSS and JavaScript.',
        'Created reusable components for a scalable codebase.',
        'Improved testing workflows and deployment pipelines.',
        'Used React Hooks for state management and app performance.',
      ],
    },
  ],
  education: [
    {
      degree: 'M.Tech in Data Science and Machine Learning',
      institution: 'Rashtriya Raksha University',
      period: '2025–2027',
      grade: 'SGPA: 7.33',
    },
    {
      degree: 'B.Tech in Computer Engineering',
      institution: 'R.K University',
      period: '2022–2025',
      grade: 'CGPA: 7.55',
    },
  ],
  certifications: [
    'HTML5 & CSS3 (Infosys Springboard)',
    'JavaScript (Infosys Springboard)',
  ],
};

const typedPhrases = [
  'React Developer',
  'AI & Machine Learning Enthusiast',
  'Full Stack Web Developer',
];

const heroName = document.getElementById('heroName');
const typedText = document.getElementById('typedText');
const personalInfo = document.getElementById('personalInfo');
const socialLinks = document.getElementById('socialLinks');
const aboutText = document.getElementById('aboutText');
const skillsGrid = document.getElementById('skillsGrid');
const projectsGrid = document.getElementById('projectsGrid');
const experienceTimeline = document.getElementById('experienceTimeline');
const educationGrid = document.getElementById('educationGrid');
const contactList = document.getElementById('contactList');
const navItems = document.querySelectorAll('.nav-item');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const downloadResumeBtn = document.getElementById('downloadResumeBtn');

heroName.textContent = resumeData.personal.name;
aboutText.textContent = resumeData.about;

const personalEntries = [
  { label: 'Location', value: resumeData.personal.location },
  { label: 'Email', value: resumeData.personal.email, href: `mailto:${resumeData.personal.email}` },
  { label: 'Phone', value: resumeData.personal.phone, href: `tel:${resumeData.personal.phone}` },
  { label: 'LinkedIn', value: 'View Profile', href: resumeData.personal.linkedIn },
];

personalEntries.forEach((item) => {
  const li = document.createElement('li');
  if (item.href) {
    li.innerHTML = `<strong>${item.label}:</strong> <a href="${item.href}" target="_blank" rel="noopener noreferrer">${item.value}</a>`;
  } else {
    li.innerHTML = `<strong>${item.label}:</strong> ${item.value}`;
  }
  personalInfo.appendChild(li);
});

const socialItems = [
  {
    label: 'LinkedIn',
    url: resumeData.personal.linkedIn,
    icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5C4.98 4.60457 4.10457 5.48 3 5.48C1.89543 5.48 1.02 4.60457 1.02 3.5C1.02 2.39543 1.89543 1.52 3 1.52C4.10457 1.52 4.98 2.39543 4.98 3.5Z" stroke="currentColor" stroke-width="1.5"/><path d="M1.62 8.43994H4.38V22.5H1.62V8.43994Z" stroke="currentColor" stroke-width="1.5"/><path d="M7.68 8.43994H10.32V10.48H10.36C10.82 9.5 11.88 8.48 13.68 8.48C17.26 8.48 18 10.77 18 14.34V22.5H15.24V14.94C15.24 12.92 15.18 10.32 12.7 10.32C10.18 10.32 9.84 12.54 9.84 14.82V22.5H7.68V8.43994Z" stroke="currentColor" stroke-width="1.5"/></svg>',
  },
  {
    label: 'GitHub',
    url: resumeData.personal.github,
    icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 1.75C6.34 1.75 1.75 6.34 1.75 12C1.75 16.78 4.88 20.85 8.99 22.07C9.59 22.15 9.82 21.81 9.82 21.53C9.82 21.29 9.81 20.5 9.81 19.63C7 20.19 6.27 18.38 6.27 18.38C5.77 17.15 5 16.86 5 16.86C4.02 16.2 5.08 16.21 5.08 16.21C6.17 16.27 6.74 17.3 6.74 17.3C7.72 18.97 9.3 18.49 9.96 18.24C10.04 17.49 10.32 17.02 10.63 16.75C7.99 16.49 5.24 15.5 5.24 11.26C5.24 10 5.68 8.99 6.42 8.18C6.3 7.91 5.95 6.68 6.53 5.04C6.53 5.04 7.51 4.75 9.81 6.24C10.73 6.03 11.72 5.92 12.71 5.92C13.7 5.92 14.69 6.03 15.61 6.24C17.91 4.75 18.89 5.04 18.89 5.04C19.47 6.68 19.12 7.91 19 8.18C19.74 8.99 20.18 10 20.18 11.26C20.18 15.5 17.43 16.48 14.79 16.75C15.18 17.12 15.53 17.82 15.53 18.94C15.53 20.56 15.51 21.72 15.51 21.53C15.51 21.81 15.74 22.16 16.35 22.07C20.46 20.85 23.59 16.78 23.59 12C23.59 6.34 18.99 1.75 13.33 1.75H12Z" stroke="currentColor" stroke-width="1.5"/></svg>',
  },
];

socialItems.forEach((item) => {
  const anchor = document.createElement('a');
  anchor.href = item.url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.className = 'social-link';
  anchor.title = item.label;
  anchor.innerHTML = item.icon;
  socialLinks.appendChild(anchor);
});

resumeData.skills.forEach((skill) => {
  const skillEl = document.createElement('div');
  skillEl.className = 'skill-chip';
  skillEl.textContent = skill;
  skillsGrid.appendChild(skillEl);
});

resumeData.projects.forEach((project) => {
  const card = document.createElement('article');
  card.className = 'project-card animate';
  card.dataset.animate = '';
  card.innerHTML = `\n    <h3>${project.title}</h3>\n    <p>${project.description}</p>\n    <div class="tech-tags">${project.tech.map((tag) => `<span class="tech-tag">${tag}</span>`).join('')}</div>\n  `;
  projectsGrid.appendChild(card);
});

resumeData.experience.forEach((exp) => {
  const item = document.createElement('article');
  item.className = 'timeline-item animate';
  item.dataset.animate = '';
  item.innerHTML = `\n    <h3>${exp.role}</h3>\n    <p class="meta">${exp.company} • ${exp.period}</p>\n    <ul>${exp.highlights.map((point) => `<li>${point}</li>`).join('')}</ul>\n  `;
  experienceTimeline.appendChild(item);
});

resumeData.education.forEach((edu) => {
  const card = document.createElement('article');
  card.className = 'education-card animate';
  card.dataset.animate = '';
  card.innerHTML = `\n    <h3>${edu.degree}</h3>\n    <p class="meta">${edu.institution} • ${edu.period}</p>\n    <p>${edu.grade}</p>\n  `;
  educationGrid.appendChild(card);
});

const certificationsCard = document.createElement('article');
certificationsCard.className = 'education-card animate';
certificationsCard.dataset.animate = '';
certificationsCard.innerHTML = `\n  <h3>Certifications</h3>\n  <p class="meta">Infosys Springboard</p>\n  <ul>${resumeData.certifications.map((cert) => `<li>${cert}</li>`).join('')}</ul>\n`;
educationGrid.appendChild(certificationsCard);

const contactEntries = [
  { label: 'Email', value: resumeData.personal.email, href: `mailto:${resumeData.personal.email}` },
  { label: 'Phone', value: resumeData.personal.phone, href: `tel:${resumeData.personal.phone}` },
  { label: 'LinkedIn', value: resumeData.personal.linkedIn, href: resumeData.personal.linkedIn },
];

contactEntries.forEach((contact) => {
  const li = document.createElement('li');
  li.innerHTML = `<strong>${contact.label}:</strong> <a href="${contact.href}" target="_blank" rel="noopener noreferrer">${contact.value}</a>`;
  contactList.appendChild(li);
});

let phraseIndex = 0;
let letterIndex = 0;
let typingForward = true;
let typingSpeed = 80;

function updateTyping() {
  const currentPhrase = typedPhrases[phraseIndex];
  if (typingForward) {
    letterIndex += 1;
    if (letterIndex > currentPhrase.length) {
      typingForward = false;
      setTimeout(updateTyping, 1000);
      return;
    }
  } else {
    letterIndex -= 1;
    if (letterIndex < 0) {
      typingForward = true;
      phraseIndex = (phraseIndex + 1) % typedPhrases.length;
      setTimeout(updateTyping, 300);
      return;
    }
  }
  typedText.textContent = currentPhrase.slice(0, letterIndex);
  setTimeout(updateTyping, typingForward ? typingSpeed : 40);
}

updateTyping();

const sections = document.querySelectorAll('main section');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.id;
      const navLink = document.querySelector(`.nav-item[href="#${id}"]`);
      if (entry.isIntersecting) {
        navItems.forEach((link) => link.classList.remove('active'));
        if (navLink) navLink.classList.add('active');
      }
      if (entry.intersectionRatio > 0.15) {
        entry.target.querySelectorAll('[data-animate]').forEach((item) => item.classList.add('visible'));
      }
    });
  },
  {
    threshold: 0.15,
  }
);

sections.forEach((section) => observer.observe(section));

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

downloadResumeBtn.addEventListener('click', () => {
  const resumeText = `Jayveer Jebaliya\nLocation: ${resumeData.personal.location}\nEmail: ${resumeData.personal.email}\nPhone: ${resumeData.personal.phone}\nLinkedIn: ${resumeData.personal.linkedIn}\n\nAbout:\n${resumeData.about}\n\nExperience:\n${resumeData.experience
    .map((exp) => `- ${exp.role} at ${exp.company} (${exp.period})`).join('\n')}\n\nEducation:\n${resumeData.education
    .map((edu) => `- ${edu.degree}, ${edu.institution} (${edu.period}) | ${edu.grade}`).join('\n')}\n\nProjects:\n${resumeData.projects
    .map((project) => `- ${project.title}: ${project.description}`).join('\n')}\n`;
  const blob = new Blob([resumeText], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Jayveer_Jebaliya_Resume.txt';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
});
