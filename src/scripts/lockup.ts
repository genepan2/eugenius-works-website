/** Shows the logo icon while "Works" stands at the top of the window, next to "Eugenius". */
const word = document.querySelector('.lockup-second')!;
const rows = word.nextElementSibling!;

// At rest the first row starts right below the word. Once the word stays, the rows move under it.
const update = () => {
  const met = rows.getBoundingClientRect().top < word.getBoundingClientRect().bottom - 1;
  word.classList.toggle('is-met', met);
};

addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();
