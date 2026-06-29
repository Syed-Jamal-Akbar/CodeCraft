const sidebar = document.getElementById('sidebar');
const toggleButton = document.getElementById('toggleSidebar');
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('page-title');

function activateSection(targetId) {
    sections.forEach((section) => {
        section.classList.toggle('active', section.id === targetId);
    });

    navItems.forEach((item) => {
        const isActive = item.dataset.target === targetId;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
    });

    const sectionTitle = targetId.charAt(0).toUpperCase() + targetId.slice(1);
    pageTitle.textContent = sectionTitle === 'Home' ? 'Home' : sectionTitle;
}

navItems.forEach((item) => {
    item.addEventListener('click', () => {
        activateSection(item.dataset.target);
    });
});

toggleButton.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

const sandboxInput = document.getElementById('sandbox-input');
const sandboxOutput = document.getElementById('sandbox-output');
const runSandboxButton = document.getElementById('runSandbox');

runSandboxButton.addEventListener('click', () => {
    const code = sandboxInput.value.trim();
    if (!code) {
        sandboxOutput.textContent = 'No input yet. Write a snippet and try again.';
        return;
    }

    const logs = [];
    const consoleCapture = {
        log: (...items) => logs.push(items.map((item) => String(item)).join(' ')),
        error: (...items) => logs.push(items.map((item) => String(item)).join(' ')),
        warn: (...items) => logs.push(items.map((item) => String(item)).join(' ')),
        info: (...items) => logs.push(items.map((item) => String(item)).join(' ')),
    };

    try {
        const userFunction = new Function('console', code);
        const result = userFunction(consoleCapture);
        if (result !== undefined) {
            logs.push(String(result));
        }
        sandboxOutput.textContent = logs.length ? logs.join('\n') : 'No output.';
    } catch (error) {
        sandboxOutput.textContent = `Error: ${error.message}`;
    }
});

const skills = [
    { name: 'HTML', description: 'Markup structure and semantic HTML5.' },
    { name: 'CSS', description: 'Styling, layout, and responsive design.' },
    { name: 'JS', description: 'Vanilla JavaScript, DOM, and logic.' },
    { name: 'Python', description: 'Scripting, automation, and backend logic.' },
    { name: 'Next.js', description: 'React framework for server-side rendering.' },
    { name: 'Express', description: 'Node.js server and API routing.' },
    { name: 'PHP', description: 'Server-side scripting and legacy integration.' },
    { name: 'Git', description: 'Version control workflows and branches.' },
    { name: 'GitHub', description: 'Remote repos, pull requests, and collaboration.' },
];
const skillGrid = document.getElementById('skill-grid');
const progressCards = document.getElementById('progress-cards');
const storageKey = 'devNexusSkillProgress';

function getSavedProgress() {
    try {
        return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
        return {};
    }
}

function saveProgress(progress) {
    localStorage.setItem(storageKey, JSON.stringify(progress));
}

function renderSkillCard(skill) {
    const card = document.createElement('article');
    card.className = 'skill-card';

    const title = document.createElement('h4');
    title.textContent = skill.name;

    const description = document.createElement('p');
    description.textContent = skill.description;

    const buttonRow = document.createElement('div');
    buttonRow.className = 'skill-actions';

    [30, 60, 100].forEach((level) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'skill-btn';
        button.textContent = `${level}%`;
        button.addEventListener('click', () => updateSkillProgress(skill.name, level));
        buttonRow.appendChild(button);
    });

    card.append(title, description, buttonRow);
    return card;
}

function renderSkills() {
    skillGrid.innerHTML = '';
    skills.forEach((skill) => {
        skillGrid.appendChild(renderSkillCard(skill));
    });
}

function setEmptyStateVisibility() {
    const emptyState = progressCards.querySelector('.empty-state');
    const hasProgress = progressCards.querySelectorAll('.progress-card').length > 0;
    if (emptyState) {
        emptyState.style.display = hasProgress ? 'none' : 'block';
    }
}

function createProgressCard(skillName, level) {
    const card = document.createElement('article');
    card.className = 'progress-card';
    card.dataset.skill = skillName;

    const header = document.createElement('div');
    header.className = 'progress-card-header';

    const label = document.createElement('span');
    label.className = 'progress-card-label';
    label.textContent = `${skillName} · ${level}%`;

    const barContainer = document.createElement('div');
    barContainer.className = 'progress-track';
    const bar = document.createElement('div');
    bar.className = 'progress-bar';
    bar.style.width = `${level}%`;
    barContainer.appendChild(bar);

    card.append(header, barContainer);
    header.appendChild(label);
    return card;
}

function updateProgressCard(skillName, level) {
    const existingCard = progressCards.querySelector(`.progress-card[data-skill="${skillName}"]`);
    if (existingCard) {
        const label = existingCard.querySelector('.progress-card-label');
        const bar = existingCard.querySelector('.progress-bar');
        if (label) label.textContent = `${skillName} · ${level}%`;
        if (bar) bar.style.width = `${level}%`;
    } else {
        const card = createProgressCard(skillName, level);
        progressCards.appendChild(card);
    }
    setEmptyStateVisibility();
}

function updateSkillProgress(skillName, level) {
    const progress = getSavedProgress();
    progress[skillName] = level;
    saveProgress(progress);
    updateProgressCard(skillName, level);
}

function restoreProgress() {
    const progress = getSavedProgress();
    Object.entries(progress).forEach(([skillName, level]) => {
        updateProgressCard(skillName, level);
    });
}

renderSkills();
restoreProgress();
setEmptyStateVisibility();
activateSection('home');