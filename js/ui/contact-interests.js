import { element } from './interface.js';
import { icon } from './icons.js';

function iconTile(name) {
  const tile = element('span', '', 'checkpoint-icon');
  tile.append(icon(name));
  return tile;
}

function socialCard(label, url, symbol) {
  const link = element('a', '', 'contact-social');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const caption = element('span');
  caption.append(element('strong', label), element('small', new URL(url).pathname.split('/')[1]));
  link.append(iconTile(symbol), caption, icon('external'));
  return link;
}

function emailCard(address) {
  const card = element('section', '', 'contact-email');
  const heading = element('h3');
  heading.append(iconTile('mail'), 'University email');
  const actions = element('div', '', 'email-actions');
  const send = element('a', 'Send email', 'secondary');
  send.href = 'mailto:' + address;
  const copy = element('button', '', 'secondary');
  copy.type = 'button';
  copy.append(icon('copy'), 'Copy email');
  const status = element('p', '', 'email-status');
  status.setAttribute('role', 'status');
  // Only reveal a selectable address if the browser blocks clipboard access.
  const manual = element('input');
  manual.setAttribute('aria-label', 'University email address');
  manual.readOnly = true;
  manual.hidden = true;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address);
      manual.hidden = true;
      status.textContent = 'Email address copied.';
    } catch {
      manual.value = address;
      manual.hidden = false;
      manual.focus();
      manual.select();
      status.textContent = 'Copy the selected email address.';
    }
  });
  actions.append(send, copy);
  card.append(heading, actions, status, manual);
  return card;
}

export function renderContact(root, data) {
  root.classList.add('contact-page');
  const identity = element('section', '', 'contact-identity');
  const location = element('span');
  location.append(icon('pin'), data.contact.location);
  const facts = element('p', '', 'contact-facts');
  facts.append(element('strong', data.university), location);
  identity.append(element('h3', data.fullName), facts, element('p', data.contact.introduction));
  root.append(identity);
  if (data.githubProfileUrl) root.append(socialCard('GitHub', data.githubProfileUrl, 'github'));
  for (const social of data.socialLinks) {
    if (social.url) root.append(socialCard(social.label, social.url, social.icon));
  }
  if (data.contact.email) root.append(emailCard(data.contact.email));
}

export function renderInterests(root, data) {
  root.classList.add('interests-page');
  root.append(element('p', data.interestsIntroduction, 'interests-intro'));
  for (const [index, interest] of data.interests.entries()) {
    const card = element('section', '', 'interest-card');
    card.style.setProperty('--card-color', interest.color);
    card.style.setProperty('--delay', index * 35 + 'ms');
    const heading = element('h3');
    heading.append(iconTile(interest.icon), interest.title);
    card.append(heading, element('p', interest.description));
    root.append(card);
  }
}
