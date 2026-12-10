import { portfolio as data } from '../../data/portfolio.js';
import { element } from './interface.js';
import { icon } from './icons.js';
import { mapBrick } from './voxel-art.js';
import { projectIllustration } from './scenery.js';
import { level } from '../game/level.js';

function button(text, action, primary = false) {
  const b = element('button', text, primary ? 'primary' : 'secondary');
  b.addEventListener('click', action);
  return b;
}
function field(title, value) {
  const box = element('section', '', 'content-box');
  box.append(element('h3', title));
  if (Array.isArray(value) && value.length) {
    const list = element('ul');
    value.forEach((v) => list.append(element('li', v)));
    box.append(list);
  } else {
    box.append(element('p', typeof value === 'string' && value ? value : 'Coming soon.'));
  }
  return box;
}
function links(title, items) {
  const box = field(title, '');
  const valid = items.filter((item) => item.url);
  if (valid.length) {
    box.lastChild.remove();
    const list = element('ul');
    for (const item of valid) {
      const link = element('a', item.label);
      link.href = item.url;
      const li = element('li');
      li.append(link);
      list.append(li);
    }
    box.append(list);
  }
  return box;
}
function gallery(title, photos) {
  const box = field(title, '');
  if (photos.length) box.lastChild.remove();
  for (const photo of photos) {
    const img = element('img');
    img.src = photo.src;
    img.alt = photo.alt || '';
    img.loading = 'lazy';
    box.append(img);
  }
  return box;
}
export class Menus {
  constructor(actions) {
    this.actions = actions;
    this.root = document.querySelector('#menu');
  }
  page(tag, title, color = '#419df4') {
    const body = element('div', '', 'menu-body');
    body.style.setProperty('--accent', color);
    const heading = element('h2', title);
    heading.tabIndex = -1;
    this.content = element('div', '', 'content-grid');
    this.buttons = element('div', '', 'menu-actions');
    const head = element('header', '', 'menu-head');
    const art = element('canvas');
    art.setAttribute('aria-hidden', 'true');
    mapBrick(art, color);
    head.append(element('p', tag, 'menu-tag'), heading, art);
    body.append(head, this.content, this.buttons);
    this.root.replaceChildren(body);
    this.root.scrollTop = 0;
    heading.focus({ preventScroll: true });
  }
  help() {
    this.page('Game controls', 'How to play');
    const list = element('dl', '', 'control-list');
    for (const [keys, text] of [
      ['A / D', 'Move left or right'],
      ['Space', 'Jump across gaps'],
      ['E', 'Open the section on your platform'],
      ['Esc', 'Pause or resume'],
    ]) {
      const dt = element('dt');
      dt.append(element('kbd', keys));
      list.append(dt, element('dd', text));
    }
    this.content.replaceWith(list);
    list.after(
      element('p', 'On touchscreens, hold a direction and tap jump with a second finger.')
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
  section(p, index) {
    this.page('Checkpoint ' + String(index + 1).padStart(2, '0'), p.title, p.color);
    switch (p.id) {
      case 'about': {
        const profile = element('section', '', 'content-box about-intro');
        const slot = element('div', '', 'photo-slot');
        if (data.profilePhoto) {
          const img = element('img');
          img.src = data.profilePhoto;
          img.alt = data.fullName;
          slot.append(img);
        } else {
          slot.setAttribute('role', 'img');
          slot.setAttribute('aria-label', 'Profile photograph placeholder');
          slot.append(icon('user'));
        }
        const biography = element('div');
        biography.append(
          element('h3', data.fullName),
          element('p', data.biography || 'Biography coming soon.')
        );
        profile.append(slot, biography);
        this.content.append(
          profile,
          field('Education', data.education),
          field('Qualifications', data.qualifications),
          field('Skills', data.skills),
          field('Achievements', data.achievements),
          field('Activities', data.activities),
          links('CV / résumé', [{ label: 'View résumé', url: data.resumeUrl }])
        );
        break;
      }
      case 'projects':
        data.projects.forEach((project, i) => {
          const card = element('button', '', 'project-card');
          const art = element(project.images.length ? 'img' : 'canvas');
          if (project.images.length) {
            art.src = project.images[0].src;
            art.alt = project.images[0].alt || '';
          } else {
            art.setAttribute('aria-hidden', 'true');
            projectIllustration(art, i);
          }
          card.append(art, element('span', project.title));
          card.addEventListener('click', () => this.actions.project(i));
          this.content.append(card);
        });
        break;
      case 'contact':
        this.content.append(
          field('Contact information', data.contact.details),
          links('Email', [
            {
              label: data.contact.email,
              url: data.contact.email ? 'mailto:' + data.contact.email : '',
            },
          ]),
          links('GitHub', [
            { label: 'GitHub profile', url: data.githubProfileUrl },
            { label: 'GitHub repository', url: data.githubRepositoryUrl },
          ]),
          links('Social media', data.socialLinks)
        );
        break;
      case 'interests':
        this.content.append(
          field('Personal interests', data.interests),
          gallery('Personal photographs', data.personalPhotographs)
        );
        break;
    }
    this.buttons.append(button('Return to Game', this.actions.resume, true));
  }
  project(index) {
    const project = data.projects[index];
    this.page(
      'Projects / ' + String(index + 1).padStart(2, '0'),
      project.title,
      level.platforms.find((p) => p.id === 'projects').color
    );
    this.content.append(
      field('Project description', project.description),
      field('Individual contributions', project.contributions),
      gallery('Project images', project.images)
    );
    this.buttons.append(
      button('Return to Game', this.actions.resume, true),
      button('Back to projects', this.actions.projects)
    );
  }
}
