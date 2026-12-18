// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Reliable scroll-based active navigation underline
(() => {
  const links = Array.from(document.querySelectorAll('.nav div a[href^="#"]'));
  const items = links.map(link => ({
    link,
    section: document.getElementById(link.getAttribute('href').slice(1))
  })).filter(item => item.section);

  if (!items.length) return;

  function updateActiveLink() {
    const header = document.querySelector('header');
    const offset = (header ? header.getBoundingClientRect().height : 0) + 90;
    let active = items[0];

    for (const item of items) {
      if (item.section.getBoundingClientRect().top <= offset) active = item;
      else break;
    }

    // At the very bottom, ensure the final section becomes active.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) {
      active = items[items.length - 1];
    }

    items.forEach(item => {
      const isActive = item === active;
      item.link.classList.toggle('active', isActive);
      if (isActive) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateActiveLink();
      ticking = false;
    });
  }

  links.forEach(link => link.addEventListener('click', () => {
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (target) {
      items.forEach(item => item.link.classList.toggle('active', item === items.find(x => x.section === target)));
    }
  }));

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', updateActiveLink);
  updateActiveLink();
})();
