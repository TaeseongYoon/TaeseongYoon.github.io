// Keep the artwork visible if either SVG fails to load or decode.
const ribbon = document.querySelector('.ribbon img');
if (ribbon) {
  function usePng() {
    const source = ribbon.parentElement.querySelector('source');
    source.srcset = source.dataset.fallback;
    ribbon.src = ribbon.dataset.fallback;
  }
  if (ribbon.complete && !ribbon.naturalWidth) usePng();
  else ribbon.addEventListener('error', usePng, {once: true});
}

// Navigation is expanded and usable when scripting is disabled.
const nav = document.querySelector('.nav');
const menu = nav.querySelector('.menu');
const links = nav.querySelector('.nav-links');
const mobile = window.matchMedia('(max-width: 720px)');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
}
nav.classList.add('enhanced');
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false);
});
nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
});
mobile.addEventListener('change', () => setMenu(false));

// Keep older links to manuscripts usable when the list is collapsed.
function revealPaper() {
  const target = document.getElementById(location.hash.slice(1));
  const folded = target?.closest('details:not([open])');
  if (folded) {
    folded.open = true;
    target.scrollIntoView();
  }
}
window.addEventListener('hashchange', revealPaper);
revealPaper();

const sections = Array.from(links.querySelectorAll('a[href^="#"]:not(.nav-cv)'), anchor =>
  [anchor, document.getElementById(anchor.hash.slice(1))]);
if (sections.length) {
  let previous;
  function highlightSection() {
    const y = nav.offsetHeight + Math.min(160, window.innerHeight * .25);
    let current = sections[0][0];
    for (const [anchor, section] of sections) {
      if (section.getBoundingClientRect().top <= y) current = anchor;
    }
    if (document.querySelector('#cv').getBoundingClientRect().top <= y) current = null;
    if (previous === current) return;
    previous?.removeAttribute('aria-current');
    current?.setAttribute('aria-current', 'location');
    previous = current;
  }
  addEventListener('scroll', highlightSection, {passive: true});
  addEventListener('resize', highlightSection);
  addEventListener('pageshow', highlightSection);
  highlightSection();
}
