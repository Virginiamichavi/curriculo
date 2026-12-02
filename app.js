const panels = Array.from(document.querySelectorAll('.panel'));
const navigation = Array.from(document.querySelectorAll('.toolbar a'));
const languages = Array.from(document.querySelectorAll('.languages a'));
const skipLink = document.querySelector('.skip');

function showSection(moveFocus = false) {
  const active = panels.find(panel => '#' + panel.id === location.hash) ?? panels[0];

  for (const panel of panels) {
    panel.hidden = panel !== active;
    panel.classList.remove('enter');
  }
  void active.offsetWidth;
  active.classList.add('enter');

  for (const link of navigation) {
    if (link.getAttribute('href') === '#' + active.id && !link.classList.contains('brand')) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  for (const link of languages) {
    link.hash = active === panels[0] ? '' : active.id;
  }

  if (moveFocus) {
    const heading = active.querySelector('h1, h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

skipLink.addEventListener('click', event => {
  event.preventDefault();
  const heading = document.querySelector('.panel:not([hidden]) :is(h1, h2)');
  heading.tabIndex = -1;
  heading.focus();
});
window.addEventListener('hashchange', () => showSection(true));
showSection();
