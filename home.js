const home = document.getElementById('view-home');
const book = document.getElementById('view-book');

function show(view) {
  home.hidden = view !== 'home';
  book.hidden = view !== 'book';
}

document.querySelectorAll('[data-open-book]').forEach(el =>
  el.addEventListener('click', () => show('book'))
);

document.querySelectorAll('[data-open-home]').forEach(el =>
  el.addEventListener('click', () => show('home'))
);