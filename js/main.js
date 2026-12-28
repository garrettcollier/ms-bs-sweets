'use strict';

const navToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');

function closeNavigation() {
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}

navToggle.addEventListener('click', () => {
  const open = navToggle.getAttribute('aria-expanded') !== 'true';
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
    navToggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeNavigation();
});
window.matchMedia('(min-width: 901px)').addEventListener('change', closeNavigation);

const filters = document.querySelector('.menu-filters');
const menuCards = document.querySelectorAll('[data-category]');
filters.hidden = false;
filters.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.querySelectorAll('button').forEach(filter => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    menuCards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
    document.querySelector('.menu-note').hidden = category !== 'all';
    document.querySelector('#menu-status').textContent = category === 'all' ? 'Showing all sweets.' : `Showing ${button.textContent.toLowerCase()}.`;
  });
});

const form = document.querySelector('#order-form');
const preview = document.querySelector('#order-preview');
const previewText = document.querySelector('#email-preview');
const copyStatus = document.querySelector('#copy-status');
document.querySelector('.order-form-wrap').hidden = false;
const today = new Date();
const localDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
document.querySelector('#order-date').min = localDate;

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  if (!name) {
    document.querySelector('#customer-name').setCustomValidity('Please enter your name.');
    document.querySelector('#customer-name').reportValidity();
    return;
  }
  const dateValue = String(data.get('date'));
  const date = dateValue ? new Date(`${dateValue}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Flexible / please advise';
  const sweet = String(data.get('sweet')) || 'I’d love some help choosing';
  const quantity = String(data.get('quantity')).trim() || 'Let’s discuss';
  const details = String(data.get('details')).trim();
  const body = [
    'Hi Joanne and Claire,', '',
    'I’d love to ask about an order from Ms. B’s Sweets!', '',
    `Name: ${name}`, `Preferred date: ${date}`, `Sweets: ${sweet}`, `Quantity: ${quantity}`,
    ...(details ? ['', `Details / questions: ${details}`] : []), '',
    'Please let me know about availability, pricing, and pickup details.', '',
    'Thank you!', name
  ].join('\n');
  previewText.textContent = body;
  const subject = dateValue ? `Sweet order inquiry — ${date}` : 'Sweet order inquiry';
  document.querySelector('#email-draft').href = `mailto:order.ms.bs.sweets@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  copyStatus.textContent = '';
  form.hidden = true;
  preview.hidden = false;
  preview.focus({ preventScroll: true });
  preview.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
});
document.querySelector('#customer-name').addEventListener('input', event => event.target.setCustomValidity(''));
document.querySelector('.edit-request').addEventListener('click', () => {
  preview.hidden = true;
  form.hidden = false;
  document.querySelector('#customer-name').focus({ preventScroll: true });
});
document.querySelector('.copy-request').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(previewText.textContent);
    copyStatus.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(previewText);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Text selected. Use your device’s copy command.';
  }
});
document.querySelector('#year').textContent = new Date().getFullYear();
