/** Marks the page while "Works" stands at the top of the window, below "Eugenius". The style sheet then turns both words into the logo. */
const page = document.querySelector('.landing')!;
const works = document.querySelector('#works')!;

// "Works" is the first thing in its section, so it stops when the section reaches the top.
const update = () => {
  page.classList.toggle('is-met', works.getBoundingClientRect().top <= 0.5);
};

addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();
