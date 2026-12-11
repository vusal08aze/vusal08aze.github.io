import { element } from './interface.js';
import { icon } from './icons.js';

function panel(title, style) {
  const section = element('section', '', 'player-panel ' + style);
  section.append(element('h3', title));
  return section;
}

function identity(data) {
  const section = element('section', '', 'player-identity');
  if (data.profilePhoto) {
    const portrait = element('img');
    portrait.src = data.profilePhoto;
    portrait.alt = 'Portrait of ' + data.fullName;
    section.append(portrait);
  }
  const summary = element('div', '', 'player-summary');
  summary.append(element('h3', data.fullName));
  const details = element('dl', '', 'player-details');
  for (const [label, value] of [
    ['University', data.university], ['Major', data.major], ['Year', data.year],
  ]) {
    if (!value) continue;
    const pair = element('div');
    pair.append(element('dt', label), element('dd', value));
    details.append(pair);
  }
  summary.append(details, element('p', data.biography));
  section.append(summary);
  return section;
}

function timeline(education) {
  const section = panel('Education', 'player-education');
  const list = element('ol', '', 'player-timeline');
  for (const [i, entry] of education.entries()) {
    const step = element('li');
    step.style.setProperty('--step', i);
    step.append(element('strong', entry.school), element('span', entry.period));
    list.append(step);
  }
  section.append(list);
  return section;
}

function skillsCard(skills) {
  const section = panel('Skills', 'player-skills');
  const list = element('ul', '', 'player-skill-list');
  for (const skill of skills) {
    const item = element('li');
    const tile = element('span', '', 'player-icon');
    tile.append(icon(skill.icon));
    item.append(tile, element('span', skill.label));
    list.append(item);
  }
  section.append(list);
  return section;
}

function awards(data) {
  const section = panel('Achievements', 'player-awards');
  for (const award of data.achievements) {
    const row = element('div', '', 'player-award');
    const tile = element('span', '', 'player-icon');
    tile.append(icon('trophy'));
    row.append(tile, element('p', award));
    section.append(row);
  }
  for (const photo of data.certificatePhotos) {
    if (!photo?.src?.trim()) continue;
    const image = element('img', '', 'player-certificate');
    image.src = photo.src;
    image.alt = photo.alt || '';
    image.loading = 'lazy';
    section.append(image);
  }
  return section;
}

function languageCards(languages) {
  const section = panel('Languages', 'player-languages');
  const list = element('ul', '', 'player-language-list');
  for (const language of languages) {
    const card = element('li');
    const flag = element('span', '', 'player-flag');
    flag.dataset.flag = language.flag;
    flag.setAttribute('aria-hidden', 'true');
    card.append(flag, element('span', language.name));
    list.append(card);
  }
  section.append(list);
  return section;
}

export function renderProfile(root, data) {
  root.classList.add('player-profile');
  root.append(identity(data), timeline(data.education), skillsCard(data.skills),
    awards(data), languageCards(data.languages));
}
