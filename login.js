document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();  
  window.location.href = 'home.html';
}); 

document.getElementById('login-btn').addEventListener('click', () => {
  const id = document.getElementById('login-id').value.trim();
  const error = document.getElementById('login-error');

  if (!id) { error.hidden = false; return; }   // empty: show error message

  // Demo login: any input works and saves name during signups;
  // otherwise use the part before @ as the name.
  if (!localStorage.getItem('userName')) {
    const name = id.split('@')[0];
    localStorage.setItem('userName', name.charAt(0).toUpperCase() + name.slice(1));
  }
  window.location.href = 'home.html';
});