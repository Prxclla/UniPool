document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();
  window.location.href = 'Login.html';
}); 

document.getElementById('signup-btn').addEventListener('click', () => {
  const name = document.getElementById('signup-name').value.trim();
  if (!name) return;
  localStorage.setItem('userName', name);
  window.location.href = 'home.html';
});

document.getElementById('signup-btn').addEventListener('click', () => {
  const name = document.getElementById('signup-name').value.trim();
  const id = document.getElementById('signup-id').value.trim();   // email or phone
  const pass = document.getElementById('signup-pass').value;
  const confirm = document.getElementById('signup-confirm').value;
  const error = document.getElementById('signup-error');

  function fail(msg) { error.textContent = msg; error.hidden = false; }

  if (!name || !id || !pass || !confirm) return fail('Please fill in every field.');
  if (pass.length < 6) return fail('Password must be at least 6 characters.');
  if (pass !== confirm) return fail('Passwords do not match.');

  localStorage.setItem('userName', name);
  localStorage.setItem('userId', id);      // used for the fake login check
  window.location.href = 'home.html';
});

