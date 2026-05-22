/**
 * PlayZone – script.js
 * Sports Rental & Partner Finder
 * Author: PlayZone Dev Team
 *
 * Sections:
 *  1. Data (JSON)
 *  2. Loader
 *  3. Navbar (scroll + hamburger + active link)
 *  4. Hero Particles
 *  5. Scroll Reveal
 *  6. Animated Counters
 *  7. Scroll-to-Top
 *  8. Equipment Section (render + search + filter)
 *  9. Indoor Games Section (render)
 * 10. Find Partner Section (render + form)
 * 11. Testimonials Section (render)
 * 12. Booking Modal
 * 13. Login / Signup Modal
 * 14. Contact Form
 * 15. Toast Notifications
 * 16. Smooth Scroll
 * 17. Init
 */

'use strict';

// Import Supabase client
import supabase from './supabase.js';

/* ============================================================
   1. DATA – JSON
   ============================================================ */

/** @type {Array<Object>} Equipment rental data */
const equipmentData = [
  {
    id: 'eq1',
    name: 'Cricket Bat',
    category: 'bat-ball',
    categoryLabel: 'Bat & Ball',
    price: 50,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80',
    emoji: '🏏'
  },
  {
    id: 'eq2',
    name: 'Football',
    category: 'bat-ball',
    categoryLabel: 'Bat & Ball',
    price: 30,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400&q=80',
    emoji: '⚽'
  },
  {
    id: 'eq3',
    name: 'Volleyball',
    category: 'net',
    categoryLabel: 'Net Sports',
    price: 25,
    unit: '/hr',
    status: 'busy',
    image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&q=80',
    emoji: '🏐'
  },
  {
    id: 'eq4',
    name: 'Badminton Kit',
    category: 'net',
    categoryLabel: 'Net Sports',
    price: 40,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&q=80',
    emoji: '🏸'
  },
  {
    id: 'eq5',
    name: 'Tennis Racket',
    category: 'racket',
    categoryLabel: 'Racket',
    price: 60,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&q=80',
    emoji: '🎾'
  },
  {
    id: 'eq6',
    name: 'Cricket Kit (Full)',
    category: 'bat-ball',
    categoryLabel: 'Bat & Ball',
    price: 150,
    unit: '/day',
    status: 'booked',
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&q=80',
    emoji: '🏏'
  }
];

/** @type {Array<Object>} Indoor games data */
const indoorGamesData = [
  {
    id: 'ig1',
    name: 'Table Tennis',
    price: 40,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1611251135345-18c56206b863?w=400&q=80',
    slots: ['6AM', '7AM', '8AM', '5PM', '6PM', '7PM'],
    takenSlots: ['8AM', '6PM']
  },
  {
    id: 'ig2',
    name: 'Chess',
    price: 20,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&q=80',
    slots: ['9AM', '10AM', '11AM', '3PM', '4PM'],
    takenSlots: []
  },
  {
    id: 'ig3',
    name: 'Carrom',
    price: 25,
    unit: '/hr',
    status: 'busy',
    image: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=400&q=80',
    slots: ['10AM', '11AM', '12PM', '4PM', '5PM'],
    takenSlots: ['10AM', '11AM']
  },
  {
    id: 'ig4',
    name: 'PS5 Gaming',
    price: 80,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&q=80',
    slots: ['12PM', '1PM', '2PM', '6PM', '7PM', '8PM'],
    takenSlots: ['1PM', '7PM']
  },
  {
    id: 'ig5',
    name: 'Snooker',
    price: 70,
    unit: '/hr',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1615213612138-4d1195b1c0e8?w=400&q=80',
    slots: ['11AM', '12PM', '5PM', '6PM', '7PM'],
    takenSlots: ['12PM']
  }
];

/** @type {Array<Object>} Sample player profiles */
const playersData = [
  { id: 'p1', name: 'Arjun Sharma',   sport: 'Cricket',      skill: 'Advanced',     timing: 'Evening (5PM–9PM)',    avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 'p2', name: 'Priya Nair',     sport: 'Badminton',    skill: 'Intermediate', timing: 'Morning (6AM–10AM)',   avatar: 'https://i.pravatar.cc/150?img=47' },
  { id: 'p3', name: 'Rahul Verma',    sport: 'Football',     skill: 'Beginner',     timing: 'Evening (5PM–9PM)',    avatar: 'https://i.pravatar.cc/150?img=12' },
  { id: 'p4', name: 'Sneha Reddy',    sport: 'Tennis',       skill: 'Pro',          timing: 'Weekend Only',         avatar: 'https://i.pravatar.cc/150?img=48' },
  { id: 'p5', name: 'Kiran Patel',    sport: 'Table Tennis', skill: 'Intermediate', timing: 'Afternoon (12PM–4PM)', avatar: 'https://i.pravatar.cc/150?img=13' },
  { id: 'p6', name: 'Divya Menon',    sport: 'Chess',        skill: 'Advanced',     timing: 'Morning (6AM–10AM)',   avatar: 'https://i.pravatar.cc/150?img=49' },
  { id: 'p7', name: 'Rohan Gupta',    sport: 'Cricket',      skill: 'Beginner',     timing: 'Weekend Only',         avatar: 'https://i.pravatar.cc/150?img=14' },
  { id: 'p8', name: 'Ananya Singh',   sport: 'Badminton',    skill: 'Pro',          timing: 'Evening (5PM–9PM)',    avatar: 'https://i.pravatar.cc/150?img=50' }
];

/** @type {Array<Object>} Testimonials data */
const testimonialsData = [
  { id: 't1', name: 'Vikram Iyer',    sport: 'Cricket Player',   rating: 5, text: 'Rented a full cricket kit for our weekend match. The equipment was top-notch and the booking process was super smooth. Will definitely come back!', avatar: 'https://i.pravatar.cc/150?img=15' },
  { id: 't2', name: 'Meera Krishnan', sport: 'Badminton Player',  rating: 5, text: 'Found my regular badminton partner through PlayZone. The Find Partner feature is a game-changer for solo players like me.', avatar: 'https://i.pravatar.cc/150?img=51' },
  { id: 't3', name: 'Aditya Bose',    sport: 'PS5 Gamer',         rating: 4, text: 'The PS5 gaming room is amazing! Great setup, comfortable chairs, and the hourly rates are very affordable. Highly recommend.', avatar: 'https://i.pravatar.cc/150?img=16' },
  { id: 't4', name: 'Lakshmi Rao',    sport: 'Table Tennis',      rating: 5, text: 'Booked a table tennis slot for my kids. The staff was friendly and the equipment was well-maintained. Perfect for family fun!', avatar: 'https://i.pravatar.cc/150?img=52' },
  { id: 't5', name: 'Suresh Kumar',   sport: 'Football Player',   rating: 5, text: 'Organized a 5-a-side football match using PlayZone. Everything from equipment rental to finding extra players was handled here.', avatar: 'https://i.pravatar.cc/150?img=17' },
  { id: 't6', name: 'Nisha Pillai',   sport: 'Chess Enthusiast',  rating: 4, text: 'Love the chess corner! Quiet, well-lit, and the boards are of tournament quality. Great place to practice and meet fellow chess lovers.', avatar: 'https://i.pravatar.cc/150?img=53' }
];

/* ============================================================
   2. LOADER
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    // Trigger initial animations after loader hides
    triggerReveal();
    startCounters();
  }, 1200);
});

/* ============================================================
   3. NAVBAR
   ============================================================ */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const allNavLinks = document.querySelectorAll('.nav-link');

/** Make navbar solid on scroll */
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
  handleScrollTop();
  triggerReveal();
  startCounters();
});

/** Hamburger toggle */
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

/** Close mobile menu on link click */
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/** Highlight active nav link based on scroll position */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id], nav[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  allNavLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

/* ============================================================
   4. HERO PARTICLES
   ============================================================ */
function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left     = `${Math.random() * 100}%`;
    p.style.width    = `${Math.random() * 4 + 2}px`;
    p.style.height   = p.style.width;
    p.style.animationDuration  = `${Math.random() * 15 + 10}s`;
    p.style.animationDelay     = `${Math.random() * 10}s`;
    // Alternate colors
    p.style.background = i % 3 === 0 ? '#00d4ff' : i % 3 === 1 ? '#7c3aed' : '#f59e0b';
    container.appendChild(p);
  }
}

/* ============================================================
   5. SCROLL REVEAL
   ============================================================ */
let countersStarted = false;

function triggerReveal() {
  const reveals = document.querySelectorAll('.reveal:not(.visible)');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

/* ============================================================
   6. ANIMATED COUNTERS
   ============================================================ */
function startCounters() {
  if (countersStarted) return;
  const counters = document.querySelectorAll('.stat-counter, .stat-number');
  let allVisible = true;
  counters.forEach(c => {
    const rect = c.getBoundingClientRect();
    if (rect.top > window.innerHeight) allVisible = false;
  });
  if (!allVisible) return;
  countersStarted = true;

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10);
    if (!target) return;
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current);
    }, 16);
  });
}

/* ============================================================
   7. SCROLL TO TOP
   ============================================================ */
const scrollTopBtn = document.getElementById('scrollTop');

function handleScrollTop() {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   8. EQUIPMENT SECTION
   ============================================================ */
let activeFilter = 'all';
let searchQuery  = '';

/**
 * Renders equipment cards based on current filter and search query.
 */
function renderEquipment() {
  const grid = document.getElementById('equipmentGrid');
  if (!grid) return;

  const filtered = equipmentData.filter(item => {
    const matchFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:60px 20px; color:var(--clr-muted);">
        <i class="fas fa-search" style="font-size:2rem; margin-bottom:12px; display:block;"></i>
        <p>No equipment found. Try a different search or filter.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map((item, i) => `
    <div class="equip-card reveal" style="animation-delay:${i * 0.08}s">
      <div class="equip-card-img-wrap">
        <img
          class="equip-card-img"
          src="${item.image}"
          alt="${item.name}"
          loading="lazy"
          onerror="this.src='https://via.placeholder.com/400x180/141929/00d4ff?text=${encodeURIComponent(item.emoji)}'"
        />
        <span class="equip-card-badge badge-${item.status}">
          ${item.status === 'available' ? '✓ Available' : item.status === 'busy' ? '⏳ Busy' : '✗ Booked'}
        </span>
      </div>
      <div class="equip-card-body">
        <p class="equip-card-cat">${item.categoryLabel}</p>
        <h3 class="equip-card-name">${item.emoji} ${item.name}</h3>
        <div class="equip-card-price">
          <span class="price-amount">₹${item.price}</span>
          <span class="price-unit">${item.unit}</span>
        </div>
        <button
          class="btn btn-primary btn-sm btn-full"
          onclick="openBookingModal('${item.id}', '${item.name}', 'equipment')"
          ${item.status === 'booked' ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}
          aria-label="Rent ${item.name}"
        >
          <i class="fas fa-shopping-bag"></i>
          ${item.status === 'booked' ? 'Fully Booked' : 'Rent Now'}
        </button>
      </div>
    </div>
  `).join('');

  // Re-trigger reveal for newly rendered cards
  setTimeout(triggerReveal, 50);
}

// Search input handler
document.getElementById('equipSearch')?.addEventListener('input', e => {
  searchQuery = e.target.value;
  renderEquipment();
});

// Filter buttons handler
document.getElementById('equipFilters')?.addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeFilter = btn.dataset.filter;
  renderEquipment();
});

/* ============================================================
   9. INDOOR GAMES SECTION
   ============================================================ */
function renderIndoorGames() {
  const grid = document.getElementById('indoorGrid');
  if (!grid) return;

  grid.innerHTML = indoorGamesData.map((game, i) => `
    <div class="indoor-card reveal" style="animation-delay:${i * 0.08}s">
      <div class="indoor-card-img-wrap">
        <img
          class="indoor-card-img"
          src="${game.image}"
          alt="${game.name}"
          loading="lazy"
          onerror="this.src='https://via.placeholder.com/400x180/141929/7c3aed?text=${encodeURIComponent(game.name)}'"
        />
        <span class="equip-card-badge badge-${game.status}" style="top:12px;right:12px;">
          ${game.status === 'available' ? '✓ Available' : '⏳ Busy'}
        </span>
      </div>
      <div class="indoor-card-body">
        <h3 class="indoor-card-name">${game.name}</h3>
        <div class="equip-card-price" style="margin-bottom:12px;">
          <span class="price-amount">₹${game.price}</span>
          <span class="price-unit">${game.unit}</span>
        </div>
        <div class="indoor-slots">
          ${game.slots.map(slot => `
            <span class="slot-chip ${game.takenSlots.includes(slot) ? 'taken' : ''}">${slot}</span>
          `).join('')}
        </div>
        <button
          class="btn btn-primary btn-sm btn-full"
          onclick="openBookingModal('${game.id}', '${game.name}', 'indoor')"
          aria-label="Book ${game.name}"
        >
          <i class="fas fa-calendar-check"></i> Book Slot
        </button>
      </div>
    </div>
  `).join('');

  setTimeout(triggerReveal, 50);
}

/* ============================================================
   10. FIND PARTNER SECTION
   ============================================================ */

/**
 * Renders player cards, optionally filtered by sport/skill/timing.
 * @param {Array<Object>} players - Array of player objects to render
 */
function renderPlayers(players) {
  const grid = document.getElementById('playerGrid');
  if (!grid) return;

  if (players.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:40px 20px; color:var(--clr-muted);">
        <i class="fas fa-user-slash" style="font-size:2rem; margin-bottom:12px; display:block;"></i>
        <p>No players found matching your criteria. Try different filters.</p>
      </div>`;
    return;
  }

  grid.innerHTML = players.map((player, i) => `
    <div class="player-card reveal" style="animation-delay:${i * 0.07}s">
      <img
        class="player-avatar"
        src="${player.avatar}"
        alt="${player.name}"
        loading="lazy"
        onerror="this.src='https://i.pravatar.cc/150?img=${Math.floor(Math.random()*70)}'"
      />
      <p class="player-name">${player.name}</p>
      <p class="player-sport">${player.sport}</p>
      <span class="skill-badge skill-${player.skill.toLowerCase()}">${player.skill}</span>
      <div class="player-meta">
        <span><i class="fas fa-clock"></i> ${player.timing}</span>
      </div>
      <button
        class="btn btn-outline btn-sm btn-full"
        onclick="connectPlayer('${player.id}', '${player.name}')"
        aria-label="Connect with ${player.name}"
      >
        <i class="fas fa-user-plus"></i> Connect
      </button>
    </div>
  `).join('');

  setTimeout(triggerReveal, 50);
}

/** Handle partner search form submission */
document.getElementById('partnerForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const sport  = document.getElementById('partnerSport').value;
  const skill  = document.getElementById('partnerSkill').value;
  const timing = document.getElementById('partnerTime').value;

  if (!sport || !skill || !timing) {
    showToast('Please fill in all fields to find partners.', 'warning');
    return;
  }

  const filtered = playersData.filter(p => {
    const matchSport  = p.sport  === sport;
    const matchSkill  = p.skill  === skill;
    const matchTiming = p.timing === timing;
    return matchSport || matchSkill || matchTiming; // broad match
  });

  renderPlayers(filtered);
  showToast(`Found ${filtered.length} player(s) matching your criteria!`, 'success');
});

/**
 * Handles connect button click on player cards.
 * @param {string} playerId - Player ID
 * @param {string} playerName - Player name
 */
function connectPlayer(playerId, playerName) {
  // TODO: Integrate with Supabase to send connection request
  showToast(`Connection request sent to ${playerName}! 🎉`, 'success');
}

/* ============================================================
   11. TESTIMONIALS SECTION
   ============================================================ */
function renderTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid) return;

  grid.innerHTML = testimonialsData.map((t, i) => `
    <div class="testimonial-card reveal" style="animation-delay:${i * 0.1}s">
      <div class="testimonial-stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <img
          class="testimonial-avatar"
          src="${t.avatar}"
          alt="${t.name}"
          loading="lazy"
        />
        <div>
          <p class="testimonial-name">${t.name}</p>
          <p class="testimonial-sport">${t.sport}</p>
        </div>
      </div>
    </div>
  `).join('');

  setTimeout(triggerReveal, 50);
}

/* ============================================================
   12. BOOKING MODAL
   ============================================================ */
const bookingModal   = document.getElementById('bookingModal');
const bookingOverlay = document.getElementById('bookingOverlay');
const closeBooking   = document.getElementById('closeBooking');
const bookingForm    = document.getElementById('bookingForm');

let currentBookingItem = null;

/**
 * Opens the booking modal for a specific item.
 * @param {string} itemId   - Item ID
 * @param {string} itemName - Item display name
 * @param {string} type     - 'equipment' or 'indoor'
 */
function openBookingModal(itemId, itemName, type) {
  currentBookingItem = { id: itemId, name: itemName, type };

  document.getElementById('bookingTitle').textContent    = `Book – ${itemName}`;
  document.getElementById('bookingSubtitle').textContent = type === 'indoor'
    ? 'Reserve your indoor gaming slot'
    : 'Reserve your equipment rental';

  const icon = document.getElementById('bookingIcon');
  icon.innerHTML = type === 'indoor'
    ? '<i class="fas fa-gamepad"></i>'
    : '<i class="fas fa-shopping-bag"></i>';

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('bookDate').min = today;
  document.getElementById('bookDate').value = today;

  bookingModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/** Close booking modal */
function closeBookingModal() {
  bookingModal.classList.remove('open');
  document.body.style.overflow = '';
  bookingForm.reset();
  currentBookingItem = null;
}

closeBooking?.addEventListener('click', closeBookingModal);
bookingOverlay?.addEventListener('click', closeBookingModal);

/** Booking form submission */
bookingForm?.addEventListener('submit', e => {
  e.preventDefault();
  const name  = document.getElementById('bookName').value.trim();
  const phone = document.getElementById('bookPhone').value.trim();
  const date  = document.getElementById('bookDate').value;
  const slot  = document.getElementById('bookSlot').value;

  if (!name || !phone || !date || !slot) {
    showToast('Please fill in all required fields.', 'warning');
    return;
  }

  // TODO: Submit booking to Supabase
  // Example: supabase.from('bookings').insert({ name, phone, date, slot, item_id: currentBookingItem.id })

  closeBookingModal();
  showToast(`Booking confirmed for ${currentBookingItem?.name} on ${date} at ${slot}! 🎉`, 'success');
});

/* ============================================================
   13. LOGIN / SIGNUP MODAL
   ============================================================ */
const loginModal   = document.getElementById('loginModal');
const loginOverlay = document.getElementById('loginOverlay');
const openLoginBtn = document.getElementById('openLogin');
const closeLoginBtn = document.getElementById('closeLogin');
const tabLogin     = document.getElementById('tabLogin');
const tabSignup    = document.getElementById('tabSignup');
const loginForm    = document.getElementById('loginForm');
const signupForm   = document.getElementById('signupForm');
const switchToSignup = document.getElementById('switchToSignup');
const switchToLogin  = document.getElementById('switchToLogin');

/** Open login modal */
openLoginBtn?.addEventListener('click', () => {
  loginModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  showAuthTab('loginForm');
});

/** Close login modal */
function closeLoginModal() {
  loginModal.classList.remove('open');
  document.body.style.overflow = '';
}
closeLoginBtn?.addEventListener('click', closeLoginModal);
loginOverlay?.addEventListener('click', closeLoginModal);

/**
 * Switch between login and signup tabs.
 * @param {string} tabId - 'loginForm' or 'signupForm'
 */
function showAuthTab(tabId) {
  document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(tabId)?.classList.add('active');
  if (tabId === 'loginForm') tabLogin?.classList.add('active');
  else tabSignup?.classList.add('active');
}

tabLogin?.addEventListener('click',  () => showAuthTab('loginForm'));
tabSignup?.addEventListener('click', () => showAuthTab('signupForm'));
switchToSignup?.addEventListener('click', () => showAuthTab('signupForm'));
switchToLogin?.addEventListener('click',  () => showAuthTab('loginForm'));

/** Toggle password visibility */
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    if (input.type === 'password') {
      input.type = 'text';
      btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
      input.type = 'password';
      btn.innerHTML = '<i class="fas fa-eye"></i>';
    }
  });
});

/** Login form submission */
loginForm?.addEventListener('submit', async e => {
  e.preventDefault();
  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showToast('Please enter your email and password.', 'warning');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address.', 'warning');
    return;
  }

  const submitBtn = loginForm.querySelector('[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  submitBtn.disabled = false;
  submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Login';

  if (error) {
    showToast(error.message || 'Login failed. Please try again.', 'error');
    return;
  }

  closeLoginModal();
  showToast('Login successful! Welcome back 👋', 'success');
});

/** Signup form submission – email only (magic link) */
signupForm?.addEventListener('submit', async e => {
  e.preventDefault();
  const email = document.getElementById('signupEmail').value.trim();

  if (!email) {
    showToast('Please enter your email address.', 'warning');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address.', 'warning');
    return;
  }

  const submitBtn = signupForm.querySelector('[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending link...';

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true }
  });

  submitBtn.disabled = false;
  submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Sign-Up Link';

  if (error) {
    showToast(error.message || 'Could not send link. Try again.', 'error');
    return;
  }

  closeLoginModal();
  showToast(`Sign-up link sent to ${email}! Check your inbox 📩`, 'success');
});

/** Google sign-in buttons (login + signup) */
async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin }
  });
  if (error) showToast(error.message || 'Google sign-in failed.', 'error');
}

document.getElementById('googleLogin')?.addEventListener('click', signInWithGoogle);
document.getElementById('googleSignup')?.addEventListener('click', signInWithGoogle);

/* ============================================================
   14. CONTACT FORM
   ============================================================ */
document.getElementById('contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const name    = document.getElementById('cName').value.trim();
  const phone   = document.getElementById('cPhone').value.trim();
  const email   = document.getElementById('cEmail').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  if (!name || !phone || !email || !message) {
    showToast('Please fill in all contact fields.', 'warning');
    return;
  }

  // TODO: Submit to Supabase or email service
  e.target.reset();
  showToast('Message sent! We\'ll get back to you soon. 📩', 'success');
});

/* ============================================================
   15. TOAST NOTIFICATIONS
   ============================================================ */
let toastTimer = null;

/**
 * Shows a toast notification.
 * @param {string} message - Message to display
 * @param {'success'|'error'|'warning'|'info'} type - Toast type
 * @param {number} duration - Duration in ms (default 3500)
 */
function showToast(message, type = 'success', duration = 3500) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  // Clear existing timer
  if (toastTimer) clearTimeout(toastTimer);

  const icons = {
    success: '✓',
    error:   '✗',
    warning: '⚠',
    info:    'ℹ'
  };

  toast.textContent = `${icons[type] || ''} ${message}`;
  toast.className   = `toast ${type} show`;

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

/* ============================================================
   16. SMOOTH SCROLL (for anchor links)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================================================
   17. KEYBOARD ACCESSIBILITY – close modals on Escape
   ============================================================ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (loginModal?.classList.contains('open'))   closeLoginModal();
    if (bookingModal?.classList.contains('open')) closeBookingModal();
  }
});

/* ============================================================
   INIT – Run everything on DOM ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  renderEquipment();
  renderIndoorGames();
  renderPlayers(playersData);
  renderTestimonials();
  triggerReveal();

  // Listen for Supabase auth state changes
  supabase.auth.onAuthStateChange((event, session) => {
    const loginBtn = document.getElementById('openLogin');
    if (!loginBtn) return;

    if (session?.user) {
      // User is logged in – show their email / logout option
      const email = session.user.email;
      const short = email.split('@')[0];
      loginBtn.innerHTML = `<i class="fas fa-user-check"></i> ${short}`;
      loginBtn.onclick = async () => {
        await supabase.auth.signOut();
        loginBtn.innerHTML = '<i class="fas fa-user"></i> Login';
        loginBtn.onclick = () => {
          loginModal.classList.add('open');
          document.body.style.overflow = 'hidden';
          showAuthTab('loginForm');
        };
        showToast('Logged out successfully.', 'success');
      };
    }
  });
});
