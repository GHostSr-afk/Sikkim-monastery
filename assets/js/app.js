const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const tourButtons = document.querySelectorAll('.tour-btn');
const tourModal = document.getElementById('tour-modal');
const closeTourModalBtn = document.querySelector('.close');
const calendarGrid = document.getElementById('calendar-grid');
const currentMonthElement = document.getElementById('current-month');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
const bookingForm = document.getElementById('booking-form');
const eventButtons = document.querySelectorAll('.event-btn');

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const modalIds = {
  rumtek: 'rumtek-modal',
  pemayangtse: 'pemayangtse-modal',
  tashiding: 'tashiding-modal',
  signin: 'signin-modal',
  signup: 'signup-modal',
  snt: 'snt-modal',
  cab: 'cab-modal',
  air: 'air-modal',
  carRental: 'car-rental-modal'
};

const panoramaSources = {
  rumtek: {
    title: 'Rumtek Monastery Virtual Tour',
    description: 'Seat of the Karmapa lineage with prayer halls, sacred relics and living traditions.',
    views: {
      default: 'https://www.karmapa.org/wp-content/uploads/Rumtek_Monastery_-_Inside_Close_View-1400px-cropped.jpg',
      stupa: 'https://media.istockphoto.com/id/183380513/photo/rumtek-monastery.jpg?s=1024x1024&w=is&k=20&c=5-G9kTDbQkY_Sz7MNgG3dbW4rGlM-w7ZeVMuYFO2jSk=',
      hall: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/07/e6/16/caption.jpg?w=1400&h=-1&s=1'
    }
  },
  pemayangtse: {
    title: 'Pemayangtse Monastery Virtual Tour',
    description: 'One of the oldest monasteries in Sikkim, known for murals and ceremonial architecture.',
    views: {
      default: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/07/e9/e0/6a/pemayangtse-monastery.jpg?w=2000&h=-1&s=1',
      mural: 'https://kagyuoffice.org/wp-content/uploads/2016/02/2016.02.21ii.jpg',
      courtyard: 'https://adventuresindbad.com/wp-content/uploads/2019/04/LogoLicious_20190414_103925.png'
    }
  },
  tashiding: {
    title: 'Tashiding Monastery Virtual Tour',
    description: 'A sacred hilltop site with prayer wheels, chortens and panoramic Himalayan vistas.',
    views: {
      default: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2b/0e/cb/ac/caption.jpg?w=1100&h=-1&s=1',
      stones: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Mani_stone_slabs_outside_Tashiding_Monastery.jpg/1920px-Mani_stone_slabs_outside_Tashiding_Monastery.jpg',
      landscape: 'https://brightspotcdn.byu.edu/dims4/default/eda6d09/2147483647/strip/true/crop/6720x4078+0+0/resize/840x510!/quality/90/?url=https%3A%2F%2Fbrigham-young-brightspot-us-east-2.s3.us-east-2.amazonaws.com%2F55%2F3b%2F1d22a3d142e0adceeca90dd8c497%2Fbyodo-in-mark5-copy.jpg'
    }
  }
};

const calendarEvents = {
  2026: {
    2: { 15: 'Losar Festival' },
    4: { 28: 'Saga Dawa' },
    8: { 21: 'Cham Dance Ceremony' },
    12: { 3: 'Ganden Ngamchoe' }
  }
};

function openModalById(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeModalById(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function openRumtekModal() { openModalById(modalIds.rumtek); }
function closeRumtekModal() { closeModalById(modalIds.rumtek); }
function openPemayangtseModal() { openModalById(modalIds.pemayangtse); }
function closePemayangtseModal() { closeModalById(modalIds.pemayangtse); }
function openTashidingModal() { openModalById(modalIds.tashiding); }
function closeTashidingModal() { closeModalById(modalIds.tashiding); }
function openSignInModal() { openModalById(modalIds.signin); }
function closeSignInModal() { closeModalById(modalIds.signin); closeModalById(modalIds.signup); }
function openSNTModal() { openModalById(modalIds.snt); }
function closeSNTModal() { closeModalById(modalIds.snt); }
function openCabModal() { openModalById(modalIds.cab); }
function closeCabModal() { closeModalById(modalIds.cab); }
function openAirModal() { openModalById(modalIds.air); }
function closeAirModal() { closeModalById(modalIds.air); }
function openCarRentalModal() { openModalById(modalIds.carRental); }
function closeCarRentalModal() { closeModalById(modalIds.carRental); }

function switchToSignUp() {
  closeModalById(modalIds.signin);
  openModalById(modalIds.signup);
  return false;
}

function switchToSignIn() {
  closeModalById(modalIds.signup);
  openModalById(modalIds.signin);
  return false;
}

function togglePassword() {
  const input = document.getElementById('password');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

function toggleSignUpPassword() {
  const input = document.getElementById('signup-password');
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

function scrollToBooking() {
  closeRumtekModal();
  closePemayangtseModal();
  closeTashidingModal();
  const booking = document.getElementById('booking');
  if (!booking) return;
  window.scrollTo({ top: booking.offsetTop - 85, behavior: 'smooth' });
}

function bookSNT() {
  window.open('https://www.redbus.in/online-booking/sikkim-nationalised-transport-snt', '_blank', 'noopener');
}

function bookCab() {
  window.open('https://www.makemytrip.com/car-rental/cab-services-in-sikkim.html', '_blank', 'noopener');
}

function bookAir() {
  window.open('https://www.expedia.co.in/Destinations-In-Sikkim.d6049946.Flight-Destinations', '_blank', 'noopener');
}

function bookCarRental() {
  window.open('https://www.sikkim.taxi/', '_blank', 'noopener');
}

function renderTourView(tourType, viewKey = 'default') {
  const panoramaView = document.getElementById('panorama-view');
  const tourInfoPanel = document.getElementById('tour-info-panel');
  const tourTitle = document.getElementById('tour-title');
  const tourData = panoramaSources[tourType];
  if (!panoramaView || !tourData) return;

  const imageUrl = tourData.views[viewKey] || tourData.views.default;
  if (tourTitle) tourTitle.textContent = tourData.title;
  if (tourInfoPanel) {
    tourInfoPanel.innerHTML = `<h4>${tourData.title}</h4><p>${tourData.description}</p><p>Select different points to explore alternate views.</p>`;
  }

  panoramaView.innerHTML = `
    <div style="width:100%;height:100%;position:relative;overflow:hidden;">
      <img src="${imageUrl}" alt="${tourData.title}" style="width:100%;height:100%;object-fit:cover;"/>
      <div style="position:absolute;bottom:16px;left:16px;display:flex;gap:8px;flex-wrap:wrap;">
        ${Object.keys(tourData.views)
          .map((key) => `<button class="tour-view-btn" data-tour="${tourType}" data-view="${key}" style="padding:8px 12px;border:none;border-radius:20px;background:#ffffffd9;cursor:pointer;font-weight:600;">${key}</button>`)
          .join('')}
      </div>
    </div>
  `;

  panoramaView.querySelectorAll('.tour-view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderTourView(btn.getAttribute('data-tour'), btn.getAttribute('data-view'));
    });
  });
}

function openTourModal(tourType) {
  if (!tourModal) return;
  renderTourView(tourType, 'default');
  tourModal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeTourModal() {
  if (!tourModal) return;
  tourModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

function generateCalendar() {
  if (!calendarGrid || !currentMonthElement) return;

  const firstDay = new Date(currentYear, currentMonth, 1);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();

  currentMonthElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
  calendarGrid.innerHTML = '';

  ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach((day) => {
    const el = document.createElement('div');
    el.className = 'calendar-day-header';
    el.textContent = day;
    calendarGrid.appendChild(el);
  });

  for (let i = 0; i < startingDay; i += 1) {
    const empty = document.createElement('div');
    empty.className = 'calendar-day other-month';
    calendarGrid.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dayElement = document.createElement('div');
    dayElement.className = 'calendar-day';
    dayElement.textContent = String(day);

    const eventName = calendarEvents[currentYear]?.[currentMonth + 1]?.[day];
    if (eventName) {
      dayElement.classList.add('has-event');
      dayElement.title = eventName;
    }

    dayElement.addEventListener('click', () => {
      if (eventName) {
        alert(`Event: ${eventName}\nDate: ${day}/${currentMonth + 1}/${currentYear}`);
      }
    });

    calendarGrid.appendChild(dayElement);
  }
}

function initTabs() {
  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-tab');
      const target = document.getElementById(targetId);
      if (!target) return;

      const parent = button.closest('.cultural-calendar') || document;
      parent.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
      parent.querySelectorAll('.tab-content').forEach((content) => content.classList.remove('active'));

      button.classList.add('active');
      target.classList.add('active');
    });
  });
}

function initGalleryFilters() {
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        item.style.display = filter === 'all' || category === filter ? 'block' : 'none';
      });
    });
  });
}

function initBookingForm() {
  if (!bookingForm) return;
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Booking request submitted successfully. Our team will contact you soon.');
    bookingForm.reset();
  });
}

function initNavigation() {
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || !targetId.startsWith('#')) return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 85, behavior: 'smooth' });
      if (hamburger) hamburger.classList.remove('active');
      if (navMenu) navMenu.classList.remove('active');
    });
  });
}

function initTourModal() {
  tourButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      openTourModal(button.getAttribute('data-tour'));
    });
  });

  if (closeTourModalBtn) closeTourModalBtn.addEventListener('click', closeTourModal);
}

function initModalCloseHandlers() {
  const closeMap = {
    '.monastery-close': [closeRumtekModal, closePemayangtseModal, closeTashidingModal],
    '.signin-close': [closeSignInModal],
    '.snt-close': [closeSNTModal],
    '.cab-close': [closeCabModal],
    '.air-close': [closeAirModal],
    '.car-rental-close': [closeCarRentalModal]
  };

  Object.entries(closeMap).forEach(([selector, handlers]) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener('click', () => handlers[0]());
    });
  });

  window.addEventListener('click', (e) => {
    Object.values(modalIds).forEach((id) => {
      const modal = document.getElementById(id);
      if (modal && e.target === modal) {
        closeModalById(id);
      }
    });
    if (tourModal && e.target === tourModal) closeTourModal();
  });
}

function initEventButtons() {
  eventButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('primary')) {
        btn.textContent = 'Reminder Set';
      } else {
        alert('Event details and itinerary guidance will be available soon.');
      }
    });
  });
}

function initMonasteryCards() {
  const cardBindings = [
    { id: 'rumtek-card', fn: openRumtekModal },
    { id: 'pemayangtse-card', fn: openPemayangtseModal },
    { id: 'tashiding-card', fn: openTashidingModal }
  ];

  cardBindings.forEach(({ id, fn }) => {
    const card = document.getElementById(id);
    if (card) {
      card.addEventListener('click', fn);
    }
  });
}

function initCalendarControls() {
  if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', () => {
      currentMonth -= 1;
      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear -= 1;
      }
      generateCalendar();
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', () => {
      currentMonth += 1;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear += 1;
      }
      generateCalendar();
    });
  }
}

function initApp() {
  initNavigation();
  initTourModal();
  initTabs();
  initGalleryFilters();
  initBookingForm();
  initModalCloseHandlers();
  initEventButtons();
  initMonasteryCards();
  initCalendarControls();
  generateCalendar();
}

window.openTourModal = openTourModal;
window.openRumtekModal = openRumtekModal;
window.closeRumtekModal = closeRumtekModal;
window.openPemayangtseModal = openPemayangtseModal;
window.closePemayangtseModal = closePemayangtseModal;
window.openTashidingModal = openTashidingModal;
window.closeTashidingModal = closeTashidingModal;
window.openSignInModal = openSignInModal;
window.closeSignInModal = closeSignInModal;
window.switchToSignUp = switchToSignUp;
window.switchToSignIn = switchToSignIn;
window.togglePassword = togglePassword;
window.toggleSignUpPassword = toggleSignUpPassword;
window.openSNTModal = openSNTModal;
window.closeSNTModal = closeSNTModal;
window.bookSNT = bookSNT;
window.openCabModal = openCabModal;
window.closeCabModal = closeCabModal;
window.bookCab = bookCab;
window.openAirModal = openAirModal;
window.closeAirModal = closeAirModal;
window.bookAir = bookAir;
window.openCarRentalModal = openCarRentalModal;
window.closeCarRentalModal = closeCarRentalModal;
window.bookCarRental = bookCarRental;
window.scrollToBooking = scrollToBooking;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
