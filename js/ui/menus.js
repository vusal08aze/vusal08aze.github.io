import { portfolio as data } from '../../data/portfolio.js';
import { element } from './interface.js';
import { mapBrick, trophyArt } from './voxel-art.js';
import { level } from '../game/level.js';
import { renderProfile } from './profile.js';
import { renderContact, renderInterests } from './contact-interests.js';
import { icon } from './icons.js';

function button(text, action, primary = false) {
  const b = element('button', text, primary ? 'primary' : 'secondary');
  b.addEventListener('click', action);
  return b;
}
function field(title, value) {
  const entries = (Array.isArray(value) ? value : [value]).filter(v => v?.trim());
  if (!entries.length) return document.createDocumentFragment();
  const box = element('section', '', 'content-box');
  box.append(element('h3', title));
  if (Array.isArray(value)) {
    const list = element('ul');
    entries.forEach(v => list.append(element('li', v)));
    box.append(list);
  } else box.append(element('p', entries[0]));
  return box;
}
function links(title, items) {
  const valid = items.filter(item => item?.url?.trim() && item.label?.trim());
  if (!valid.length) return document.createDocumentFragment();
  const box = element('section', '', 'content-box'), list = element('ul');
  box.append(element('h3', title), list);
  for (const item of valid) {
    const link = element('a', item.label), li = element('li');
    link.href = item.url; li.append(link); list.append(li);
  }
  return box;
}
function gallery(title, photos) {
  const valid = photos.filter(p => p?.src?.trim());
  if (!valid.length) return document.createDocumentFragment();
  const box = element('section', '', 'content-box');
  box.append(element('h3', title));
  for (const photo of valid) {
    const image = element('img'); image.src = photo.src; image.alt = photo.alt || '';
    box.append(image);
  }
  return box;
}
function renderVideoProject(root, project) {
  root.classList.add('video-project');
  const lead = element('div', '', 'project-lead');
  const video = element('a', '', 'project-video');
  video.href = project.videoUrl;
  video.target = '_blank';
  video.rel = 'noopener noreferrer';
  video.setAttribute('aria-label', 'Watch ' + project.title + ' on YouTube (opens in a new tab)');
  const image = element('img');
  image.src = project.images[0].src;
  image.alt = project.images[0].alt;
  const play = element('span', '', 'project-play');
  play.append(icon('play'), 'Watch on YouTube');
  video.append(image, play);

  const info = element('div', '', 'project-brief');
  const details = element('dl');
  for (const [label, value] of [
    ['Course', project.course],
    ['Team', project.team],
    ['Location', project.location],
    ['Technology', project.technology],
  ]) {
    if (value) details.append(element('dt', label), element('dd', value));
  }
  info.append(details);
  for (const label of project.roles ?? [project.role]) {
    const role = element('span', '', 'project-role');
    role.append(icon('flag'), label);
    info.append(role);
  }
  lead.append(video, info);

  const tags = element('ul', '', 'project-tags');
  tags.setAttribute('aria-label', 'Technologies');
  for (const tag of project.technologies) tags.append(element('li', tag));
  root.append(lead, tags);
  for (const section of project.sections) {
    const panel = element('section', '', 'project-story');
    const heading = element('h3');
    heading.append(icon(section.icon), section.title);
    panel.append(heading, element('p', section.text));
    root.append(panel);
  }
}

export class Menus {
  constructor(actions) {
    this.actions = actions;
    this.root = document.querySelector('#menu');
  }
  page(tag, title, color = '#419df4', subtitle = '', drawArt = mapBrick) {
    const body = element('div', '', 'menu-body');
    body.style.setProperty('--accent', color);
    const heading = element('h2', title);
    heading.tabIndex = -1;
    this.content = element('div', '', 'content-grid');
    this.buttons = element('div', '', 'menu-actions');
    const head = element('header', '', 'menu-head');
    const art = element('canvas');
    art.setAttribute('aria-hidden', 'true');
    drawArt(art, color);
    if (tag) head.append(element('p', tag, 'menu-tag'));
    head.append(heading, art);
    if (subtitle) head.append(element('p', subtitle));
    body.append(head, this.content, this.buttons);
    this.root.replaceChildren(body);
    this.root.scrollTop = 0;
    heading.focus({ preventScroll: true });
  }
  victory(state, coinTotal, sectionTotal) {
    this.page('', 'Congratulations!', level.reward.color, 'You have successfully completed VoxelFolio!', trophyArt);
    const body = this.content.parentElement;
    body.classList.add('victory-screen');
    const confetti = element('div', '', 'victory-confetti');
    confetti.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 28; i++) {
      const piece = element('i');
      piece.style.left = ((i * 37) % 100) + '%';
      piece.style.animationDelay = ((i * 13) % 23) / 18 + 's';
      confetti.append(piece);
    }
    body.querySelector('.menu-head').prepend(confetti);

    const stats = element('dl', '', 'victory-stats');
    for (const [label, symbol, count, total] of [
      ['Coins collected', 'coin', state.collected.size, coinTotal],
      ['Checkpoints discovered', 'flag', state.discovered.size, sectionTotal],
    ]) {
      const stat = element('div');
      const name = element('dt');
      name.append(icon(symbol), label);
      stat.append(name, element('dd', count + ' / ' + total));
      stats.append(stat);
    }
    this.content.append(stats, element('p', 'Thank you for exploring my portfolio!'));
    const github = element('a', '', 'secondary');
    github.href = data.githubProfileUrl;
    github.target = '_blank';
    github.rel = 'noopener noreferrer';
    github.append(icon('github'), 'Visit My GitHub');
    this.buttons.append(
      button('Play Again', this.actions.start, true),
      button('Return to Home', this.actions.home),
      github
    );
  }
  help() {
    this.page('Game controls', 'How to play');
    const list = element('dl', '', 'control-list');
    for (const [keys, text] of [
      ['A / D', 'Move left or right'],
      ['Space', 'Jump across gaps'],
      ['E', 'Open a portfolio section or finish near the golden flag'],
      ['Esc', 'Pause or resume'],
    ]) {
      const dt = element('dt');
      dt.append(element('kbd', keys));
      list.append(dt, element('dd', text));
    }
    this.content.replaceWith(list);
    list.after(
      element('p', 'Collect all six coins and open the page at each flag to unlock the next stage. On touchscreens, hold a direction and tap jump with a second finger.')
    );
    this.buttons.append(
      button('Start Game', this.actions.start, true),
      button('Return to home', this.actions.home)
    );
  }
  settings() {
    this.page('Settings', 'Game paused');
    const soundButton = button('', () => {
      this.actions.toggleSound();
      refresh();
    });
    const refresh = () => {
      soundButton.textContent = 'Sound ' + (this.actions.sound.enabled ? 'on' : 'off');
      soundButton.setAttribute('aria-pressed', String(this.actions.sound.enabled));
    };
    refresh();
    this.buttons.append(
      button('Return to Game', this.actions.resume, true),
      soundButton,
      button('Restart game', this.actions.start),
      button('Return to home', this.actions.home)
    );
  }
  portfolioArea(title) {
    this.content.classList.add('portfolio-area');
    this.content.setAttribute('role', 'region');
    this.content.setAttribute('aria-label', title + ' content');
    this.content.tabIndex = 0;
  }
  section(p) {
    this.page('', p.title, p.color);
    this.portfolioArea(p.title);
    switch (p.id) {
      case 'about': {
        renderProfile(this.content, data);
        this.content.append(
          field('Qualifications', data.qualifications),
          field('Activities', data.activities),
          links('CV / résumé', [{ label: 'View résumé', url: data.resumeUrl }])
        );
        break;
      }
      case 'projects':
        data.projects.forEach((project, i) => {
          const card = element('button', '', 'project-card');
          if (project.videoUrl) card.classList.add('project-video-card');
          const cover = project.images.find(p => p?.src?.trim());
          if (cover) {
            const art = element('img');
            art.src = cover.src;
            art.alt = cover.alt || '';
            card.append(art);
          }
          card.append(element('span', project.title));
          card.addEventListener('click', () => this.actions.project(i));
          this.content.append(card);
        });
        break;
      case 'contact':
        renderContact(this.content, data);
        break;
      case 'interests':
        renderInterests(this.content, data);
        this.content.append(gallery('Personal photographs', data.personalPhotographs));
        break;
    }
    this.buttons.append(button('Return to Game', this.actions.resume, true));
  }
  project(index) {
    const project = data.projects[index];
    this.page(
      '',
      project.title,
      level.platforms.find((p) => p.id === 'projects').color,
      project.subtitle
    );
    this.portfolioArea(project.title);
    if (project.videoUrl) {
      renderVideoProject(this.content, project);
    } else {
      this.content.append(
        field('Project description', project.description),
        field('Individual contributions', project.contributions),
        gallery('Project images', project.images)
      );
    }
    this.buttons.append(
      button('Return to Game', this.actions.resume, true),
      button('Back to projects', this.actions.projects)
    );
  }
}
