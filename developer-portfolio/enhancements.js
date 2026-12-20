// Keep the games collection shareable while retaining the existing project filters.
const filters = document.querySelectorAll('#projects .filter');
const projects = document.querySelectorAll('#projects .project');
const gameGrid = document.querySelector('.game-grid');
const workTitle = document.querySelector('#games h2');
const workIntro = document.querySelector('#games .section-intro');
const defaultTitle = workTitle.textContent;
const defaultIntro = workIntro.textContent;

function showProjects(category) {
  const gamesOnly = category === 'games';
  workTitle.textContent = gamesOnly ? 'Browser games.' : defaultTitle;
  workIntro.textContent = gamesOnly
    ? 'Play my four HTML5 games on mobile or desktop. No download needed.'
    : defaultIntro;
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  let count = 0;
  projects.forEach(project => {
    project.hidden = category !== 'all' && !project.dataset.categories.split(' ').includes(category);
    if (!project.hidden) count++;
  });
  gameGrid.hidden = !gameGrid.querySelector('.project:not([hidden])');
  document.getElementById('filterStatus').textContent =
    `Showing ${count} ${gamesOnly ? 'games' : count === 1 ? 'project' : 'projects'}`;
}

filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  showProjects(category);
  if (category === 'games' || location.hash === '#games') {
    history.replaceState(null, '', category === 'games' ? '#games' : '#projects');
  }
}));

function syncProjectLink() {
  if (location.hash === '#games') showProjects('games');
  else if (location.hash === '#projects' || location.hash.startsWith('#project-')) showProjects('all');
}
syncProjectLink();
window.addEventListener('hashchange', syncProjectLink);

// Help visitors prepare a relevant inquiry without overwriting their own words.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const subject = contactForm.elements.namedItem('subject');
  const message = contactForm.elements.namedItem('message');
  const hint = document.getElementById('briefHint');
  const choices = [...document.querySelectorAll('[data-contact-kind]')];
  let generatedBrief = '';

  function prepareInquiry(kind, service = '') {
    const hiring = kind === 'hiring';
    const nextSubject = hiring ? 'Job opportunity' : 'Project collaboration';
    subject.value = nextSubject;
    const brief = hiring
      ? 'I would like to discuss a developer role.\n\nCompany / team: \nRole and main technologies: \nLocation / remote arrangement: \nNext step: '
      : `${service ? `I would like a quote for ${service}.` : 'I would like to discuss a development project.'}\n\nBusiness goal: \nExisting website / system: \nRequired features: \nBudget range: \nPreferred timeline: `;
    if (!message.value.trim() || message.value === generatedBrief) {
      message.value = brief;
      generatedBrief = brief;
    }
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.contactKind === kind)));
    if (hint) hint.textContent = hiring
      ? 'Share the role, technologies and working arrangement. You can review your message before sending.'
      : 'Share the business goal and the smallest useful scope. Final deliverables and timing are agreed together.';
  }

  document.querySelectorAll('[data-contact-intent]').forEach(link => {
    link.addEventListener('click', () => prepareInquiry(link.dataset.contactIntent));
  });
  choices.forEach(button => button.addEventListener('click', () => prepareInquiry(button.dataset.contactKind)));
  document.querySelectorAll('.price-quote').forEach(link => {
    link.addEventListener('click', () => {
      prepareInquiry('project', link.dataset.service || 'development services');
      if (link.dataset.subject) subject.value = link.dataset.subject;
    });
  });
  subject.addEventListener('change', () => {
    choices.forEach(button => button.setAttribute('aria-pressed', String(
      button.dataset.contactKind === (subject.value === 'Job opportunity' ? 'hiring' : 'project')
    )));
  });
}

// Keep decorative arrows consistent across font and platform combinations.
document.querySelectorAll('span[aria-hidden="true"]').forEach(span => {
  if (!['↗', '↘', '→'].includes(span.textContent.trim())) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'arrow-icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.7');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M5 12h14m-6-6 6 6-6 6');
  svg.append(path);
  span.replaceChildren(svg);
});
