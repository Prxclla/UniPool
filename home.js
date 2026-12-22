const home = document.getElementById('view-home');
const book = document.getElementById('view-book');
const pickupSel = document.getElementById('pickup');
const campusSel = document.getElementById('campus');

// ----- NEW: steps on the right side of the Book view -----
const STEPS = ['form', 'loading', 'result', 'nomatch', 'summary'];
function showStep(name) {
  STEPS.forEach(s => document.getElementById('step-' + s).hidden = (s !== name));

  const booked = name === 'summary';
  document.getElementById('book-title').textContent =
    booked ? 'Ride Booked!' : 'Book a Ride';
  document.getElementById('book-head').classList.toggle('is-booked', booked);
}

// ----- NEW: fake wallet -----
function getWallet() {
  const w = localStorage.getItem('wallet');
  return w === null ? 500000 : Number(w);
}
const rp = n => 'Rp' + n.toLocaleString('id-ID');

let current = null;   // remembers the match until the user pays

// ----- screen switching -----
function show(view) {
  home.hidden = view !== 'home';
  book.hidden = view !== 'book';
}

document.querySelectorAll('[data-open-book]').forEach(el =>
  el.addEventListener('click', () => show('book'))
);
// CHANGED: Back also resets the steps
document.querySelectorAll('[data-open-home]').forEach(el =>
  el.addEventListener('click', () => { show('home'); showStep('form'); })
);

// ----- fill dropdowns from data.js -----
function fillSelect(select, items) {
  select.innerHTML = items
    .map(i => `<option value="${i.id}">${i.name}</option>`)
    .join('');
}

// ----- fill the home screen from localStorage -----
function loadHome() {
  document.getElementById('wallet-amount').textContent = rp(getWallet());   // NEW
  document.getElementById('user-name').textContent =
    localStorage.getItem('userName') || 'User';

  const route = JSON.parse(localStorage.getItem('savedRoute')); // null if none
  if (route) {
    pickupSel.value = route.pickupId;
    campusSel.value = route.campusId;
  }

  const rides = JSON.parse(localStorage.getItem('rides')) || [];
  const todayStr = new Date().toLocaleDateString('en-CA');
  const upcoming = rides
    .filter(r => r.date >= todayStr)
    .sort((a, b) => a.date.localeCompare(b.date));
  
  document.getElementById('next-ride').textContent = upcoming.length
    ? upcoming[0].date + ' - ' + upcoming[0].route
    : 'None booked';
  
  const co2 = rides.reduce((sum, r) => sum + r.co2, 0);
  document.getElementById('rides-total').textContent = rides.length;
  document.getElementById('co2-total').textContent = co2.toFixed(1) + ' kg';

  document.getElementById('booked-body').innerHTML = rides.length
    ? rides.map((r, i) =>
        `<tr><td>${i + 1}</td><td>${r.date}</td><td>${r.route}</td><td>${r.driver}</td></tr>`).join('')
    : '<tr><td colspan="4" class="empty">No booked rides yet</td></tr>';
}

// ----- CHANGED: Find button now shows loading, then the result -----
document.getElementById('find-btn').addEventListener('click', () => {
  const request = {
    pickupId: pickupSel.value,
    campusId: campusSel.value,
    date: document.getElementById('date').value,
    time: document.getElementById('time').value
  };
  if (document.getElementById('save-route').checked) {
    localStorage.setItem('savedRoute',
      JSON.stringify({ pickupId: request.pickupId, campusId: request.campusId }));
  }

  showStep('loading');
  const messages = ['Checking drivers for your campus...',
                    'Calculating detours...',
                    'Scoring matches...'];
  let i = 0;
  const loadingText = document.getElementById('loading-text');
  loadingText.textContent = messages[0];
  const timer = setInterval(() => {
    i = (i + 1) % messages.length;
    loadingText.textContent = messages[i];
  }, 700);

  setTimeout(() => {                    // wait 2 seconds, then decide
    const near = driversNearPickup(request.pickupId);
    let match = findBestDriver(request, near.pool);      // nearby drivers first
    let note = 'Nearby drivers (group ' + (near.cluster + 1) + ')';
    if (!match) {                                        // nothing nearby: widen
      match = findBestDriver(request);
      note = 'Widened to all drivers';
    }
    clearInterval(timer);
    if (match) showResult(request, match, note);
    else showStep('nomatch');
  }, 2000);
});

function showResult(request, match, note) {
  const d = match.driver;
  const pickup = areas.find(a => a.id === request.pickupId);
  const campus = campuses.find(c => c.id === request.campusId);
  const km = distance(pickup, campus);
  const co2 = estimateCo2Saved(km, match.detour, d.vehicle);
  const fare = Math.max(5000, Math.round(km * 1500 / 500) * 500);

  current = { request, driver: d, pickup, campus, co2, fare };

  document.getElementById('r-name').textContent = d.name;
  document.getElementById('r-rating').textContent = d.rating;
  document.getElementById('r-seats').textContent = d.seatsLeft;
  document.getElementById('r-route').textContent = pickup.name + ' → ' + campus.name;
  document.getElementById('r-gap').textContent = match.gap + ' min';
  document.getElementById('r-travel').textContent = '~' + Math.round(km / 25 * 60) + ' min';
  document.getElementById('r-co2').textContent = co2.toFixed(2) + ' kg (estimated)';
  document.getElementById('pay-fare').textContent = rp(fare);
  document.getElementById('pay-balance').textContent = rp(getWallet());
  document.getElementById('pay-msg').hidden = true;
  document.getElementById('r-area').textContent = note;
  showStep('result');
}

document.getElementById('change-time-btn').addEventListener('click', () => showStep('form'));
document.getElementById('notify-btn').addEventListener('click', () => {
  document.getElementById('notify-msg').hidden = false;
});

document.getElementById('pay-btn').addEventListener('click', () => {
  const wallet = getWallet();
  const payMsg = document.getElementById('pay-msg');
  if (wallet < current.fare) {
    payMsg.textContent = 'Not enough balance. Please top up (demo).';
    payMsg.hidden = false;
    return;
  }
  localStorage.setItem('wallet', wallet - current.fare);

  const d = current.driver;
  d.seatsLeft--;                        // one seat is now taken (resets on reload)
  const routeText = current.pickup.name + ' → ' + current.campus.name;

  const rides = JSON.parse(localStorage.getItem('rides')) || [];
  rides.push({ date: current.request.date, route: routeText, driver: d.name, co2: current.co2 });
  localStorage.setItem('rides', JSON.stringify(rides));

  document.getElementById('s-name').textContent = d.name;
  document.getElementById('s-when').textContent = current.request.date + ', ' + current.request.time;
  document.getElementById('s-route').textContent = routeText;
  document.getElementById('s-car').textContent = d.carType;
  document.getElementById('s-color').textContent = d.carColor;
  document.getElementById('s-plate').textContent = d.plate;
  document.getElementById('s-paid').textContent = rp(current.fare);
  document.getElementById('s-co2').textContent = current.co2.toFixed(2) + ' kg';
  showStep('summary');
  loadHome();                           // refresh table, CO2 total, wallet
});

document.getElementById('done-btn').addEventListener('click', () => { show('home'); showStep('form'); });
document.querySelectorAll('[data-demo]').forEach(b =>
  b.addEventListener('click', () => alert('Demo only')));

// ----- search bar jumps to the Book view -----
const searchBox = document.querySelector('.search');

searchBox.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const match = campuses.find(c =>
    c.name.toLowerCase() === searchBox.value.trim().toLowerCase());
  if (match) {
    campusSel.value = match.id;   // preselect the campus
    show('book');
  } else {
    searchBox.value = '';
    searchBox.placeholder = 'Campus not found, try Anggrek';
  }
});

// ----- run on page load (keep these at the bottom) -----
fillSelect(pickupSel, areas);
fillSelect(campusSel, campuses);
document.getElementById('campus-list').innerHTML =
  campuses.map(c => `<option value="${c.name}">`).join('');
const dateInput = document.getElementById('date');
const today = new Date().toLocaleDateString('en-CA');  // YYYY-MM-DD in local time
dateInput.value = today;
dateInput.min = today;
loadHome();