// =====================================================
// WanderBangla v2 — Realistic Interactive Engine
// Practical tools that real travelers can use
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initSearch();
  renderDestinations();
  renderFoods();
  renderCultures();
  renderTravelTips();
  initFilters();
  initTripPlanner();
  initFavorites();
  initModal();
  updateFavCount();
  animateOnScroll();
  setTimeout(initMap, 600);
});

function initTheme() {
  const saved = localStorage.getItem('wb-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('wb-theme', next);
    updateThemeIcon(next);
    showToast(next === 'dark' ? '🌙 ডার্ক মোড চালু' : '☀️ লাইট মোড চালু');
  });
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.getElementById('mobileToggle');
  const links = document.querySelector('.nav-links');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 40);
  });
  toggle?.addEventListener('click', () => links?.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links?.classList.remove('open'));
  });
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  });
}

function initSearch() {
  const searchBtn = document.getElementById('searchToggle');
  const searchBox = document.querySelector('.search-box');
  const input = document.getElementById('globalSearch');
  const results = document.getElementById('searchResults');
  searchBtn?.addEventListener('click', () => {
    searchBox?.classList.toggle('active');
    if (searchBox?.classList.contains('active')) input?.focus();
  });
  input?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 1) { results?.classList.remove('show'); return; }
    const matches = [
      ...destinations.filter(d => d.name.toLowerCase().includes(q) || d.nameBn.includes(q) || d.shortDesc.toLowerCase().includes(q) || d.region.toLowerCase().includes(q) || d.category.some(c => c.includes(q))).map(d => ({...d, type: 'destination'})),
      ...foods.filter(f => f.name.toLowerCase().includes(q) || f.nameBn.includes(q)).map(f => ({...f, type: 'food'}))
    ].slice(0, 8);
    if (matches.length === 0) {
      results.innerHTML = '<div class="search-item"><div class="info"><h4>কিছু পাওয়া যায়নি</h4></div></div>';
    } else {
      results.innerHTML = matches.map(item => '<div class="search-item" data-id="' + item.id + '" data-type="' + item.type + '"><img src="' + item.image + '" alt="' + item.name + '" loading="lazy"><div class="info"><h4>' + item.name + ' <small>' + (item.nameBn || '') + '</small></h4><span>' + (item.type === 'destination' ? item.shortDesc : (item.region || '')) + '</span></div></div>').join('');
    }
    results?.classList.add('show');
    results.querySelectorAll('.search-item').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.id; const type = el.dataset.type;
        results.classList.remove('show'); input.value = ''; searchBox.classList.remove('active');
        if (type === 'destination') openDestinationModal(id);
        else document.getElementById('food')?.scrollIntoView({behavior:'smooth'});
      });
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box') && !e.target.closest('#searchToggle')) results?.classList.remove('show');
  });
}

function renderDestinations(filter = 'all') {
  const grid = document.getElementById('destinationsGrid');
  if (!grid) return;
  let list = filter === 'all' ? destinations : destinations.filter(d => d.category.includes(filter));
  if (list.length === 0) {
    grid.innerHTML = '<div class="favorites-empty"><div class="icon">🔍</div><p>এই ক্যাটাগরিতে কোনো গন্তব্য নেই</p></div>';
    return;
  }
  const favs = getFavorites();
  grid.innerHTML = list.map(d => '<article class="card" data-id="' + d.id + '"><div class="card-img"><img src="' + d.image + '" alt="' + d.name + '" loading="lazy"><span class="card-badge">' + d.region + '</span><button class="fav-btn ' + (favs.includes(d.id) ? 'active' : '') + '" data-id="' + d.id + '">' + (favs.includes(d.id) ? '❤️' : '🤍') + '</button></div><div class="card-body"><h3>' + d.name + ' <small style="font-weight:400;font-size:0.85rem;color:var(--text-muted)">' + d.nameBn + '</small></h3><div class="card-meta"><span class="rating">★ ' + d.rating + '</span><span>' + d.reviewsCount + '+ রিভিউ</span><span>⏱️ ' + d.duration + '</span></div><p>' + d.shortDesc + '</p><div class="card-footer"><span class="price">' + d.budget + '</span><button class="explore-btn" data-id="' + d.id + '">বিস্তারিত →</button></div></div></article>').join('');
  grid.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.id);
      btn.classList.toggle('active');
      btn.textContent = btn.classList.contains('active') ? '❤️' : '🤍';
    });
  });
  grid.querySelectorAll('.explore-btn, .card').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('fav-btn')) return;
      const id = el.dataset.id || el.closest('.card')?.dataset.id;
      if (id) openDestinationModal(id);
    });
  });
}

function renderFoods() {
  const grid = document.getElementById('foodsGrid');
  if (!grid) return;
  grid.innerHTML = foods.map(f => '<article class="card food-card"><div class="card-img"><img src="' + f.image + '" alt="' + f.name + '" loading="lazy"><span class="card-badge">' + (f.category === 'street' ? 'স্ট্রিট ফুড' : f.category === 'dessert' ? 'মিষ্টি' : 'মূল খাবার') + '</span></div><div class="card-body"><h3>' + f.name + ' <small style="font-weight:400;color:var(--text-muted)">' + f.nameBn + '</small></h3><div class="card-meta"><span class="rating">★ ' + f.rating + '</span><span>' + (f.priceRange || '') + '</span></div><p>' + f.description + '</p>' + (f.mustTry ? '<p style="font-size:0.85rem;color:var(--primary);margin-top:0.4rem"><strong>⭐ অবশ্যই ট্রাই করুন:</strong> ' + f.mustTry + '</p>' : '') + '</div></article>').join('');
}

function renderCultures() {
  const grid = document.getElementById('culturesGrid');
  if (!grid) return;
  grid.innerHTML = cultures.map(c => '<article class="culture-card"><img src="' + c.image + '" alt="' + c.name + '" loading="lazy"><div class="body"><span class="type">' + c.type + '</span><h3>' + c.name + '</h3><p>' + c.description + '</p></div></article>').join('');
}

function renderTravelTips() {
  const grid = document.getElementById('tipsGrid');
  if (!grid) return;
  grid.innerHTML = travelTips.map(t => '<div class="why-card"><div class="icon">' + t.icon + '</div><h3>' + t.title + '</h3><ul style="text-align:left;font-size:0.9rem;color:var(--text-muted);padding-left:1.1rem;">' + t.points.map(p => '<li style="margin-bottom:0.35rem">' + p + '</li>').join('') + '</ul></div>').join('');
}

function initFilters() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;
  bar.innerHTML = categories.map(c => '<button class="filter-btn ' + (c.id === 'all' ? 'active' : '') + '" data-filter="' + c.id + '">' + c.icon + ' ' + c.name + '</button>').join('');
  bar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDestinations(btn.dataset.filter);
    });
  });
}

function getFavorites() {
  try { return JSON.parse(localStorage.getItem('wb-favorites') || '[]'); } catch { return []; }
}
function saveFavorites(arr) {
  localStorage.setItem('wb-favorites', JSON.stringify(arr));
  updateFavCount();
}
function toggleFavorite(id) {
  let favs = getFavorites();
  if (favs.includes(id)) { favs = favs.filter(f => f !== id); showToast('ফেভারিট থেকে সরানো হয়েছে'); }
  else { favs.push(id); showToast('❤️ ফেভারিটে যোগ হয়েছে!'); }
  saveFavorites(favs);
  renderFavoritesSection();
}
function updateFavCount() {
  const count = getFavorites().length;
  const badge = document.getElementById('favCount');
  if (badge) { badge.textContent = count; badge.style.display = count > 0 ? 'inline-flex' : 'none'; }
}
function initFavorites() {
  renderFavoritesSection();
  document.getElementById('favNavBtn')?.addEventListener('click', () => {
    document.getElementById('favorites')?.scrollIntoView({behavior: 'smooth'});
  });
}
function renderFavoritesSection() {
  const container = document.getElementById('favoritesGrid');
  if (!container) return;
  const favs = getFavorites();
  const items = destinations.filter(d => favs.includes(d.id));
  if (items.length === 0) {
    container.innerHTML = '<div class="favorites-empty"><div class="icon">🤍</div><h3>এখনো কোনো ফেভারিট নেই</h3><p>যেকোনো জায়গার হার্ট আইকনে ক্লিক করুন। ব্রাউজার বন্ধ করলেও সেভ থাকবে!</p></div>';
    return;
  }
  container.innerHTML = items.map(d => '<article class="card" data-id="' + d.id + '"><div class="card-img"><img src="' + d.image + '" alt="' + d.name + '" loading="lazy"><button class="fav-btn active" data-id="' + d.id + '">❤️</button></div><div class="card-body"><h3>' + d.name + '</h3><p>' + d.shortDesc + '</p><div class="card-footer"><span class="price">' + d.budget + '</span><button class="explore-btn" data-id="' + d.id + '">বিস্তারিত →</button></div></div></article>').join('');
  container.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); toggleFavorite(btn.dataset.id); });
  });
  container.querySelectorAll('.explore-btn, .card').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('fav-btn')) return;
      const id = el.dataset.id || el.closest('.card')?.dataset.id;
      if (id) openDestinationModal(id);
    });
  });
}

function initTripPlanner() {
  const destSelect = document.getElementById('tripDestination');
  if (destSelect) {
    destSelect.innerHTML = '<option value="">গন্তব্য বেছে নিন</option>' + destinations.map(d => '<option value="' + d.id + '">' + d.name + ' (' + d.nameBn + ')</option>').join('');
  }
  document.getElementById('generateTrip')?.addEventListener('click', generateTrip);
}

function generateTrip() {
  const destId = document.getElementById('tripDestination')?.value;
  const days = parseInt(document.getElementById('tripDays')?.value || '2');
  const budget = document.getElementById('tripBudget')?.value || 'medium';
  const people = parseInt(document.getElementById('tripPeople')?.value || '2');
  if (!destId) { showToast('আগে একটা গন্তব্য বেছে নিন!'); return; }
  const dest = destinations.find(d => d.id === destId);
  if (!dest) return;
  let template = tripTemplates[destId] || tripTemplates['default'];
  let plan = template[days] || template[3] || template[2];
  if (!plan) {
    plan = Array.from({length: days}, (_, i) => ({
      day: i + 1, title: 'দিন ' + (i + 1),
      items: [
        { time: 'সকাল', activity: (dest.highlights[0] || dest.name) + ' ঘুরে দেখুন', place: dest.highlights[0] || dest.name, note: '' },
        { time: 'দুপুর', activity: 'স্থানীয় খাবার ও বিশ্রাম', place: 'Local restaurant', note: '' },
        { time: 'বিকাল', activity: (dest.highlights[1] || 'আরো এক্সপ্লোর'), place: dest.highlights[1] || 'Area', note: '' }
      ]
    }));
  }
  const costMultiplier = { low: 0.75, medium: 1, high: 1.4 };
  let baseCost = 9000;
  if (dest.budgetBreakdown) {
    const t = parseInt((dest.budgetBreakdown.transport || '3000').replace(/[^\d]/g, '')) || 3000;
    const s = parseInt((dest.budgetBreakdown.stay || '2000').replace(/[^\d]/g, '')) || 2000;
    const f = parseInt((dest.budgetBreakdown.food || '1000').replace(/[^\d]/g, '')) || 1000;
    const l = parseInt((dest.budgetBreakdown.local || '1000').replace(/[^\d]/g, '')) || 1000;
    baseCost = t + s * Math.max(1, days - 1) + f * days + l;
  }
  const estimated = Math.round((baseCost * (costMultiplier[budget] || 1) * Math.max(0.8, people * 0.65)) / 500) * 500;
  const budgetLabel = { low: 'সাশ্রয়ী', medium: 'মাঝারি', high: 'প্রিমিয়াম' };
  const resultBox = document.getElementById('tripResult');
  if (!resultBox) return;
  resultBox.innerHTML = '<h3>🧳 ' + days + ' দিনের ' + dest.name + ' ট্রিপ প্ল্যান</h3><div style="display:flex;flex-wrap:wrap;gap:1rem;margin-bottom:1.2rem;font-size:0.95rem;opacity:0.95"><span>👥 ' + people + ' জন</span><span>💰 আনুমানিক খরচ: <strong>৳' + estimated.toLocaleString() + ' – ' + Math.round(estimated * 1.25).toLocaleString() + '</strong></span><span>📅 সেরা সময়: ' + dest.bestTime + '</span><span>🏷️ ' + budgetLabel[budget] + ' বাজেট</span></div>' +
    plan.map((day, idx) => '<div class="day-card"><h4>দিন ' + (day.day || idx + 1) + (day.title ? ' — ' + day.title : '') + '</h4>' + (day.items || []).map(item => '<div class="activity-item"><span class="activity-time">' + item.time + '</span><span><strong>' + item.activity + '</strong> — ' + item.place + (item.note ? '<br><small style="opacity:0.8">💡 ' + item.note + '</small>' : '') + '</span></div>').join('') + '</div>').join('') +
    '<div style="margin-top:1.2rem;padding:1rem;background:rgba(0,0,0,0.15);border-radius:12px;font-size:0.9rem"><strong>📦 প্যাকিং লিস্ট:</strong> ' + (dest.packing || ['সানস্ক্রিন', 'আরামদায়ক জুতা', 'পাওয়ার ব্যাংক']).join(' • ') + '</div>' +
    '<div style="margin-top:1.2rem;display:flex;gap:0.8rem;flex-wrap:wrap"><button class="btn btn-secondary" onclick="saveTripPlan(\'' + destId + '\', ' + days + ', ' + people + ')">💾 প্ল্যান সেভ করুন</button><button class="btn btn-outline" style="border-color:white;color:white" onclick="window.print()">🖨️ প্রিন্ট করুন</button><button class="btn btn-outline" style="border-color:white;color:white" onclick="shareTrip(\'' + dest.name + '\', ' + days + ')">📤 শেয়ার</button></div>';
  resultBox.classList.add('show');
  resultBox.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  showToast('✨ আপনার ব্যক্তিগত ট্রিপ প্ল্যান তৈরি হয়েছে!');
}

function saveTripPlan(destId, days, people) {
  const plans = JSON.parse(localStorage.getItem('wb-trip-plans') || '[]');
  plans.unshift({ destId, days, people, date: new Date().toISOString() });
  localStorage.setItem('wb-trip-plans', JSON.stringify(plans.slice(0, 15)));
  showToast('ট্রিপ প্ল্যান সেভ হয়েছে!');
}

function shareTrip(name, days) {
  const text = 'আমি WanderBangla দিয়ে ' + days + ' দিনের ' + name + ' ট্রিপ প্ল্যান বানিয়েছি! 🇧🇩\nনিজেও বানাও: ' + window.location.href;
  if (navigator.share) navigator.share({ title: 'WanderBangla Trip', text }).catch(() => {});
  else { navigator.clipboard?.writeText(text); showToast('লিংক কপি হয়েছে!'); }
}

function initModal() {
  document.querySelector('.modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

function openDestinationModal(id) {
  const d = destinations.find(x => x.id === id);
  if (!d) return;
  const favs = getFavorites();
  const overlay = document.querySelector('.modal-overlay');
  const modal = document.getElementById('destModal');
  if (!modal || !overlay) return;
  const reviews = getReviews(id);
  modal.innerHTML = '<button class="modal-close" onclick="closeModal()">✕</button><img class="modal-img" src="' + d.image + '" alt="' + d.name + '"><div class="modal-body"><h2>' + d.name + ' <small style="font-weight:400;color:var(--text-muted)">' + d.nameBn + '</small></h2><div class="modal-meta"><span>★ ' + d.rating + ' (' + d.reviewsCount + '+ রিভিউ)</span><span>📍 ' + d.region + '</span><span>⏱️ ' + d.duration + '</span><span>💰 ' + d.budget + '</span></div><p>' + d.description + '</p><h4 style="margin:1rem 0 0.5rem">✨ হাইলাইটস</h4><div class="highlights">' + (d.highlights || []).map(h => '<span class="highlight-tag">' + h + '</span>').join('') + '</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:1.2rem 0"><div><h4 style="margin-bottom:0.4rem">🚌 কীভাবে যাবেন</h4><ul style="font-size:0.9rem;color:var(--text-muted);padding-left:1.1rem">' + (d.howToGo || []).map(t => '<li style="margin-bottom:0.3rem">' + t + '</li>').join('') + '</ul></div><div><h4 style="margin-bottom:0.4rem">💡 টিপস</h4><ul style="font-size:0.9rem;color:var(--text-muted);padding-left:1.1rem">' + (d.tips || []).slice(0,4).map(t => '<li style="margin-bottom:0.3rem">' + t + '</li>').join('') + '</ul></div></div>' +
    (d.budgetBreakdown ? '<h4 style="margin:1rem 0 0.5rem">💰 খরচের হিসাব (আনুমানিক)</h4><div style="display:flex;flex-wrap:wrap;gap:0.6rem;font-size:0.9rem"><span class="highlight-tag">পরিবহন: ' + d.budgetBreakdown.transport + '</span><span class="highlight-tag">থাকা: ' + d.budgetBreakdown.stay + '</span><span class="highlight-tag">খাওয়া: ' + d.budgetBreakdown.food + '</span><span class="highlight-tag">লোকাল: ' + d.budgetBreakdown.local + '</span></div>' : '') +
    '<div style="margin-top:1rem"><h4 style="margin-bottom:0.4rem">🛡️ নিরাপত্তা পরামর্শ</h4><p style="font-size:0.9rem;color:var(--text-muted)">' + (d.safety || []).join(' • ') + '</p></div><div style="margin-top:1rem"><h4 style="margin-bottom:0.4rem">📦 কী নিয়ে যাবেন</h4><p style="font-size:0.9rem;color:var(--text-muted)">' + (d.packing || []).join(' • ') + '</p></div>' +
    '<div style="margin-top:1.5rem;border-top:1px solid var(--border);padding-top:1rem"><h4>💬 ভ্রমণকারীদের মতামত (' + reviews.length + ')</h4><div style="margin:0.8rem 0">' + (reviews.length ? reviews.slice(0,5).map(r => '<div style="background:var(--bg);padding:0.7rem;border-radius:10px;margin-bottom:0.5rem;font-size:0.9rem"><strong>' + '★'.repeat(r.rating) + '☆'.repeat(5-r.rating) + '</strong> <span style="color:var(--text-muted)">— ' + (r.name || 'অজানা') + '</span><p style="margin-top:0.3rem">' + r.text + '</p></div>').join('') : '<p style="color:var(--text-muted);font-size:0.9rem">এখনো কোনো রিভিউ নেই। প্রথম রিভিউ দিন!</p>') + '</div><div style="margin-top:0.8rem"><input id="reviewName" placeholder="আপনার নাম" style="width:100%;padding:0.5rem;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);margin-bottom:0.4rem"><select id="reviewRating" style="width:100%;padding:0.5rem;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);margin-bottom:0.4rem"><option value="5">★★★★★ (৫)</option><option value="4">★★★★ (৪)</option><option value="3">★★★ (৩)</option><option value="2">★★ (২)</option><option value="1">★ (১)</option></select><textarea id="reviewText" placeholder="আপনার অভিজ্ঞতা লিখুন..." rows="2" style="width:100%;padding:0.5rem;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text);margin-bottom:0.4rem;resize:vertical"></textarea><button class="btn btn-primary" style="padding:0.5rem 1.2rem;font-size:0.9rem" onclick="submitReview(\'' + id + '\')">রিভিউ দিন</button></div></div>' +
    '<div class="modal-actions" style="margin-top:1.5rem"><button class="btn btn-primary" onclick="toggleFavorite(\'' + d.id + '\'); this.innerHTML = getFavorites().includes(\'' + d.id + '\') ? \'❤️ সেভ করা আছে\' : \'🤍 ফেভারিট করুন\'">' + (favs.includes(d.id) ? '❤️ সেভ করা আছে' : '🤍 ফেভারিট করুন') + '</button><button class="btn btn-secondary" onclick="document.getElementById(\'tripDestination\').value=\'' + d.id + '\'; document.getElementById(\'planner\').scrollIntoView({behavior:\'smooth\'}); closeModal();">🧳 ট্রিপ প্ল্যান করুন</button></div></div>';
  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.querySelector('.modal-overlay')?.classList.remove('show');
  document.body.style.overflow = '';
}

function getReviews(destId) {
  try { const all = JSON.parse(localStorage.getItem('wb-reviews') || '{}'); return all[destId] || []; } catch { return []; }
}

function submitReview(destId) {
  const name = document.getElementById('reviewName')?.value.trim() || 'ভ্রমণকারী';
  const rating = parseInt(document.getElementById('reviewRating')?.value || '5');
  const text = document.getElementById('reviewText')?.value.trim();
  if (!text || text.length < 5) { showToast('অনুগ্রহ করে কিছু লিখুন'); return; }
  const all = JSON.parse(localStorage.getItem('wb-reviews') || '{}');
  if (!all[destId]) all[destId] = [];
  all[destId].unshift({ name, rating, text, date: new Date().toISOString() });
  localStorage.setItem('wb-reviews', JSON.stringify(all));
  showToast('ধন্যবাদ! আপনার রিভিউ যোগ হয়েছে');
  openDestinationModal(destId);
}

function initMap() {
  const mapEl = document.getElementById('bdMap');
  if (!mapEl || typeof L === 'undefined') return;
  try {
    const map = L.map('bdMap').setView([23.7, 90.4], 7);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);
    destinations.forEach(d => {
      if (d.lat && d.lng) {
        const marker = L.marker([d.lat, d.lng]).addTo(map);
        marker.bindPopup('<strong>' + d.name + '</strong><br>' + d.shortDesc + '<br><button onclick="openDestinationModal(\'' + d.id + '\')" style="margin-top:6px;padding:4px 10px;background:#0d9488;color:white;border:none;border-radius:6px;cursor:pointer">বিস্তারিত</button>');
      }
    });
  } catch (e) { console.log('Map skipped'); }
}

function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast); }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function animateOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.card, .culture-card, .why-card').forEach(el => {
    el.style.opacity = '0'; el.style.transform = 'translateY(25px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

window.toggleFavorite = toggleFavorite;
window.getFavorites = getFavorites;
window.closeModal = closeModal;
window.saveTripPlan = saveTripPlan;
window.shareTrip = shareTrip;
window.openDestinationModal = openDestinationModal;
window.submitReview = submitReview;
