// ── Scroll reveal ─────────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

// ── Navbar scroll ─────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ── Hamburger ─────────────────────────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.querySelector('.nav-links').classList.remove('open'));
});

// ── Carousel ──────────────────────────────────────────────────────
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const dots   = document.querySelectorAll('.dot');

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = n;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

setInterval(() => goToSlide((currentSlide + 1) % slides.length), 5000);

// ── Virtual Tour Modal ────────────────────────────────────────────
const tourData = {
  rumtek: {
    title: 'Rumtek Monastery',
    hotspots: ['Main Prayer Hall', 'Golden Stupa', 'Dharma Chakra Centre', 'Nalanda Institute'],
    info: 'Founded in the 12th century and rebuilt in 1740 by the 12th Gyalwang Karmapa. Houses precious relics and hosts the annual Kagyu Monlam festival attracting thousands of devotees.'
  },
  pemayangtse: {
    title: 'Pemayangtse Monastery',
    hotspots: ['Sangthok Palri Palace', 'Ancient Murals Hall', 'Library of Manuscripts', 'Roof Temple'],
    info: 'Established in 1705 by Lhatsun Chhenpo. Home to the extraordinary seven-tiered wooden sculpture "Sangthok Palri" depicting the celestial palace of Guru Rinpoche.'
  },
  tashiding: {
    title: 'Tashiding Monastery',
    hotspots: ['Thongwa Rangdol Chorten', 'Bumchu Shrine', 'Panoramic Viewpoint', 'Meditation Caves'],
    info: 'Situated on a hilltop at the confluence of the Rangit and Rathong rivers. Hosts the sacred Bumchu festival where holy water predicts the year\'s fortune for Sikkim.'
  }
};

function openTour(id) {
  const data = tourData[id];
  document.getElementById('modalTitle').textContent = data.title;

  const hotspotHTML = data.hotspots.map(h =>
    `<span class="vh-tag">${h}</span>`
  ).join('');
  document.getElementById('hotspotList').innerHTML = hotspotHTML;

  document.getElementById('modalInfo').innerHTML = `
    <p style="font-size:0.875rem;color:rgba(255,248,231,0.6);line-height:1.8;">${data.info}</p>
  `;

  document.getElementById('tourModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeTour() {
  document.getElementById('tourModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('tourModal').addEventListener('click', function(e) {
  if (e.target === this) closeTour();
});

// ── Transport Tabs ────────────────────────────────────────────────
function showTab(id) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById('tab-' + id).classList.remove('hidden');
  event.currentTarget.classList.add('active');
}

// ── Calendar ──────────────────────────────────────────────────────
let calDate = new Date(2026, 4, 1); // May 2026

const eventDays = {
  '2026-5-12': 'Buddha Purnima',
  '2026-5-20': 'Losar Ceremony',
  '2026-6-15': 'Saga Dawa begins',
};

function renderCalendar() {
  const year  = calDate.getFullYear();
  const month = calDate.getMonth();
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

  document.getElementById('calMonthYear').textContent = `${months[month]} ${year}`;

  const firstDay  = new Date(year, month, 1).getDay();
  const daysCount = new Date(year, month + 1, 0).getDate();
  const today     = new Date();

  let html = '';
  for (let i = 0; i < firstDay; i++) html += '<div class="cal-day"></div>';
  for (let d = 1; d <= daysCount; d++) {
    const key     = `${year}-${month + 1}-${d}`;
    const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    const hasEv   = eventDays[key];
    const classes = ['cal-day','current', isToday ? 'today' : '', hasEv ? 'has-event' : ''].filter(Boolean).join(' ');
    html += `<div class="${classes}" title="${hasEv || ''}">${d}</div>`;
  }

  document.getElementById('calDays').innerHTML = html;
}

function changeMonth(dir) {
  calDate.setMonth(calDate.getMonth() + dir);
  renderCalendar();
}

renderCalendar();

// ── Gallery Filter ─────────────────────────────────────────────────
function filterGallery(cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.currentTarget.classList.add('active');

  document.querySelectorAll('.gallery-item').forEach(item => {
    if (cat === 'all' || item.classList.contains(cat)) {
      item.classList.remove('hidden-filter');
    } else {
      item.classList.add('hidden-filter');
    }
  });
}

// ── Booking Form ──────────────────────────────────────────────────
function submitBooking(e) {
  e.preventDefault();
  document.getElementById('bookingSuccess').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeSuccess() {
  document.getElementById('bookingSuccess').style.display = 'none';
  document.body.style.overflow = '';
  document.getElementById('bookingForm').reset();
}
HTMLEOF