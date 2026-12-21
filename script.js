const navigation = document.querySelector('#site-nav');
const navToggle = document.querySelector('.nav-toggle');
const mobileLayout = window.matchMedia('(max-width: 720px)');

function updateNavigation(isExpanded) {
  navToggle.setAttribute('aria-expanded', String(isExpanded));
  navigation.hidden = mobileLayout.matches && !isExpanded;
}

document.documentElement.classList.add('js');
navToggle.hidden = false;
updateNavigation(false);

navToggle.addEventListener('click', () => {
  updateNavigation(navToggle.getAttribute('aria-expanded') !== 'true');
});

mobileLayout.addEventListener('change', () => updateNavigation(false));

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobileLayout.matches) return;

  const section = document.getElementById(link.hash.slice(1));
  const heading = section?.querySelector('h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  } else {
    navToggle.focus();
  }
  updateNavigation(false);
});

document.addEventListener('click', (event) => {
  if (navToggle.getAttribute('aria-expanded') !== 'true') return;
  if (navigation.contains(event.target) || navToggle.contains(event.target)) return;

  if (navigation.contains(document.activeElement)) navToggle.focus();
  updateNavigation(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || navToggle.getAttribute('aria-expanded') !== 'true') return;

  updateNavigation(false);
  navToggle.focus();
});
