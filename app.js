/**
 * NAKSA - Kathmandu Valley offer map MVP
 * Simple, self-contained demo: map + dummy listings + detail card.
 */

const PLACES = [
  {
    id: 'ktm-city-winter-sale',
    name: 'KTM City',
    category: 'shopping',
    categoryLabel: 'Clothing Store',
    area: 'New Road, Kathmandu',
    address: 'New Road, Kathmandu 44600',
    lat: 27.7048,
    lng: 85.3076,
    hours: 'Sun - Fri: 10:00 AM - 8:00 PM',
    phone: '+977 980-1112233',
    price: 'Rs. 1,500 - 8,000',
    badges: ['Offer'],
    isNew: false,
    offerTitle: 'Winter Sale: 30% off every jacket',
    offerDesc: 'Grab your winter look for less. Flat 30% off on jackets — puffer, denim, fleece, all in.',
    discount: '30% OFF',
    extraDiscount: 'Show this map at KTM City and get an extra 10% off on any jacket.',
    startDate: '2026-12-01',
    endDate: '2027-01-15',
    image: 'https://images.unsplash.com/photo-1520975958225-5f5f6f6d3f63?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1520975958225-5f5f6f6d3f63?auto=format&fit=crop&w=500&q=70',
    tags: ['Winter sale', 'Jackets'],
    clearance: null
  },
  {
    id: 'himalayan-java-koteshwor',
    name: 'Himalayan Java',
    category: 'food',
    categoryLabel: 'Cafe',
    area: 'Koteshwor, Kathmandu',
    address: 'Koteshwor Chowk, Kathmandu 44600',
    lat: 27.6756,
    lng: 85.3459,
    hours: 'Daily: 7:00 AM - 9:00 PM',
    phone: '+977 01-5100000',
    price: 'Rs. 200 - 900',
    badges: ['New'],
    isNew: true,
    offerTitle: 'New opening: free cookie with any coffee',
    offerDesc: 'Freshly opened at Koteshwor. Drop by for your usual brew and get a free cookie on us.',
    discount: 'FREE COOKIE',
    extraDiscount: 'Show this map and get an extra 10% off your total bill.',
    startDate: '2026-12-10',
    endDate: '2027-01-10',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=70',
    tags: ['New opening', 'Coffee'],
    clearance: null
  },
  {
    id: 'socks-nepal',
    name: 'Socks Nepal',
    category: 'shopping',
    categoryLabel: 'Accessories',
    area: 'Thamel, Kathmandu',
    address: 'Thamel Marg, Kathmandu 44600',
    lat: 27.7159,
    lng: 85.3105,
    hours: 'Daily: 10:00 AM - 8:30 PM',
    phone: '+977 981-2223344',
    price: 'Rs. 100 - 500',
    badges: ['Offer'],
    isNew: false,
    offerTitle: 'Every sock Rs. 100–500',
    offerDesc: 'Colorful, comfy, and cheap. Pick any pair — nothing above Rs. 500.',
    discount: 'Rs. 100-500',
    extraDiscount: 'Show this map and get an extra 10% off when you buy 3+ pairs.',
    startDate: '2026-12-01',
    endDate: '2027-02-28',
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=500&q=70',
    tags: ['Budget', 'Accessories'],
    clearance: null
  },
  {
    id: 'goldstar-anniversary',
    name: 'GoldStar Shoes',
    category: 'shopping',
    categoryLabel: 'Shoe Shop',
    area: 'Kupondole, Lalitpur',
    address: 'Kupondole Road, Lalitpur 44700',
    lat: 27.6869,
    lng: 85.3147,
    hours: 'Sun - Fri: 10:00 AM - 7:30 PM',
    phone: '+977 01-5544332',
    price: 'Rs. 1,200 - 4,500',
    badges: ['Offer'],
    isNew: false,
    offerTitle: 'Anniversary deal: 25% off every pair',
    offerDesc: 'Classic Nepali sneakers, fresh styles. Walk in and get 25% off any pair — no catch.',
    discount: '25% OFF',
    extraDiscount: 'Show this map and get an extra 10% off on top.',
    startDate: '2026-12-05',
    endDate: '2027-01-31',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=500&q=70',
    tags: ['Shoes', 'Anniversary'],
    clearance: null
  },
  {
    id: 'kathmandu-momo-house',
    name: 'Kathmandu Momo House',
    category: 'food',
    categoryLabel: 'Restaurant',
    area: 'Thamel, Kathmandu',
    address: 'Narsingh Chowk, Thamel, Kathmandu 44600',
    lat: 27.7154,
    lng: 85.3123,
    hours: 'Sun - Fri: 11:00 AM - 9:30 PM',
    phone: '+977 01-5551234',
    price: 'Rs. 300 - 800',
    badges: ['Offer'],
    isNew: false,
    offerTitle: 'Momo platter feast: 20% off',
    offerDesc: 'Steamy, juicy, and 20% off. Bring your crew and go all in on buff, chicken, or veg.',
    discount: '20% OFF',
    extraDiscount: 'Show this map at the counter for an extra 10% off the total bill.',
    startDate: '2026-12-10',
    endDate: '2027-01-20',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=70',
    tags: ['Momo', 'Local favorite'],
    clearance: null
  },
  {
    id: 'sneaker-clearance',
    name: 'Sneaker Hub KTM',
    category: 'shopping',
    categoryLabel: 'Shoe Shop',
    area: 'New Road, Kathmandu',
    address: 'New Road Gate, Kathmandu 44600',
    lat: 27.7038,
    lng: 85.3118,
    hours: 'Sun - Fri: 10:30 AM - 7:30 PM',
    phone: '+977 980-1234567',
    price: 'Rs. 2,000 - 8,000',
    badges: ['Clearance'],
    isNew: false,
    offerTitle: 'Last pairs: up to 40% off',
    offerDesc: 'Last sizes, last chance. Grab a pair before they are gone for good.',
    discount: 'UP TO 40% OFF',
    extraDiscount: 'Show this map and get an extra 10% off clearance pairs.',
    startDate: '2026-12-01',
    endDate: '2027-01-05',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=70',
    tags: ['Clearance', 'Limited sizes'],
    clearance: {
      name: 'Air Street Runner (White/Red)',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=70',
      discount: '30% off',
      piecesLeft: 6,
      totalPieces: 20,
      soldOut: false
    }
  },
  {
    id: 'garden-of-dreams',
    name: 'Garden of Dreams',
    category: 'activity',
    categoryLabel: 'Park & Hangout',
    area: 'Thamel, Kathmandu',
    address: 'Kaiser Mahal, Tridevi Sadak, Kathmandu 44600',
    lat: 27.7141,
    lng: 85.3145,
    hours: 'Daily: 9:00 AM - 9:00 PM',
    phone: '+977 01-4425340',
    price: 'Entry: Rs. 150 - 400',
    badges: ['Offer'],
    isNew: false,
    offerTitle: 'Weekday chill pass: 15% off entry',
    offerDesc: 'Escape the city noise. A quiet garden, good coffee, and 15% off on weekdays.',
    discount: '15% OFF',
    extraDiscount: 'Show this map at the counter for an extra 10% off (demo).',
    startDate: '2026-12-01',
    endDate: '2027-01-15',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=500&q=70',
    tags: ['Relax', 'Hangout'],
    clearance: null
  },
  {
    id: 'koteshwor-local',
    name: 'Koteshwor Local Picks',
    category: 'activity',
    categoryLabel: 'Local Area',
    area: 'Koteshwor, Kathmandu',
    address: 'Koteshwor Chowk, Kathmandu 44600',
    lat: 27.6788,
    lng: 85.3493,
    hours: 'Always open',
    phone: 'N/A',
    price: 'Free to explore',
    badges: ['New'],
    isNew: true,
    offerTitle: 'Explore offers near Koteshwor',
    offerDesc: 'Your local starting point. Check nearby food, shops, and deals around Koteshwor.',
    discount: 'LOCAL',
    extraDiscount: 'More local deals are being added. Use “Near me” to jump to your location.',
    startDate: '2026-12-01',
    endDate: '2027-12-31',
    image: 'https://images.unsplash.com/photo-1526711657229-e7e080ed7aa1?auto=format&fit=crop&w=1200&q=80',
    thumb: 'https://images.unsplash.com/photo-1526711657229-e7e080ed7aa1?auto=format&fit=crop&w=500&q=70',
    tags: ['Koteshwor', 'Nearby'],
    clearance: null
  }
];

/* -------------------------------------------------------
   Helpers
------------------------------------------------------- */
const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateRange(start, end) {
  const s = formatDate(start);
  const e = formatDate(end);
  if (s && e) return `${s} - ${e}`;
  return s || e || 'Limited time';
}

function getStatus(place) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = place.startDate ? new Date(place.startDate + 'T00:00:00') : null;
  const end = place.endDate ? new Date(place.endDate + 'T23:59:59') : null;

  if (end && end < today) return { key: 'ended', label: 'Offer ended' };
  if (start && start > today) return { key: 'upcoming', label: 'Coming soon' };
  return { key: 'active', label: 'Active now' };
}

function getPrimaryBadge(place) {
  const status = getStatus(place);
  if (status.key === 'ended') return { text: 'Ended', className: 'ended' };
  if (place.badges.includes('Clearance')) return { text: 'Clearance', className: 'clearance' };
  if (place.isNew || place.badges.includes('New')) return { text: 'New', className: 'new' };
  if (place.badges.includes('Offer')) return { text: 'Offer', className: 'offer' };
  return { text: 'Place', className: 'offer' };
}

function categoryColor(category) {
  switch (category) {
    case 'food': return '#E86A4B';
    case 'shopping': return '#2F7D66';
    case 'activity': return '#5B7FD6';
    default: return '#D9654C';
  }
}

function categoryIcon(category) {
  switch (category) {
    case 'food': return '🍜';
    case 'shopping': return '🛍️';
    case 'activity': return '🌿';
    default: return '📍';
  }
}

function mapsDirectionsUrl(place) {
  const q = encodeURIComponent(`${place.name}, ${place.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

function markerSvg(color) {
  // Simple pin SVG with a white inner circle.
  return `
    <div class="pin" style="--pin:${color}">
      <svg viewBox="0 0 36 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="g-${color.replace('#','')}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.98"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0.78"/>
          </linearGradient>
        </defs>
        <path d="M18 2C10.82 2 5 7.82 5 15c0 9.75 13 27 13 27s13-17.25 13-27C31 7.82 25.18 2 18 2Z" fill="url(#g-${color.replace('#','')})"/>
        <path d="M18 2C10.82 2 5 7.82 5 15c0 9.75 13 27 13 27s13-17.25 13-27C31 7.82 25.18 2 18 2Z" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.2"/>
        <circle cx="18" cy="15" r="5.5" fill="#FFFFFF" fill-opacity="0.96"/>
      </svg>
      <span class="pin-emoji">${categoryIconForPin(color)}</span>
    </div>
  `;
}

// We pick emoji by color to avoid extra arg plumbing in this tiny MVP.
function categoryIconForPin(color) {
  if (color === '#E86A4B') return '🍜';
  if (color === '#2F7D66') return '🛍️';
  if (color === '#5B7FD6') return '🌿';
  return '📍';
}

function buildPinIcon(place, isActive) {
  const color = categoryColor(place.category);
  return L.divIcon({
    className: 'pin-marker',
    html: markerSvg(color),
    iconSize: [38, 50],
    iconAnchor: [19, 48],
    popupAnchor: [0, -40],
    tooltipAnchor: [0, -40]
  });
}
/* -------------------------------------------------------
   State
------------------------------------------------------- */
const state = {
  filter: 'all',
  search: '',
  activeId: null,
  markers: new Map(),
  userMarker: null,
  userCircle: null
};

let map;
let markerLayer;

/* -------------------------------------------------------
   Rendering
------------------------------------------------------- */
function matchesFilter(place) {
  const f = state.filter;
  if (f === 'all') return true;
  if (f === 'offers') return getStatus(place).key !== 'ended' && !!place.offerTitle;
  return place.category === f;
}

function matchesSearch(place) {
  const q = state.search.trim().toLowerCase();
  if (!q) return true;
  const hay = [
    place.name,
    place.area,
    place.address,
    place.categoryLabel,
    place.offerTitle,
    place.offerDesc,
    ...(place.tags || [])
  ].join(' ').toLowerCase();
  return hay.includes(q);
}

function getVisiblePlaces() {
  return PLACES.filter(p => matchesFilter(p) && matchesSearch(p));
}

function placeCardHtml(place) {
  const badge = getPrimaryBadge(place);
  const active = place.id === state.activeId ? 'active' : '';
  return `
    <article class="place-card ${active}" data-id="${escapeHtml(place.id)}" role="button" tabindex="0" aria-label="Open ${escapeHtml(place.name)} details">
      <img class="place-thumb" src="${escapeHtml(place.thumb)}" alt="${escapeHtml(place.name)}" loading="lazy" />
      <div class="place-body">
        <div class="place-top">
          <span class="place-cat">${escapeHtml(place.categoryLabel)}</span>
          <span class="place-badge ${escapeHtml(badge.className)}">${escapeHtml(badge.text)}</span>
        </div>
        <h3 class="place-name">${escapeHtml(place.name)}</h3>
        <p class="place-area">${escapeHtml(place.area)}</p>
        <p class="place-offer">✦ ${escapeHtml(place.offerTitle)}</p>
      </div>
    </article>
  `;
}

function bindPlaceCards(container) {
  if (!container) return;
  container.querySelectorAll('.place-card').forEach(card => {
    const id = card.getAttribute('data-id');
    card.addEventListener('click', () => selectPlace(id, { pan: true }));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPlace(id, { pan: true });
      }
    });
  });
}

function renderList() {
  const desktop = $('placeList');
  const mobile = $('mobilePlaceList');
  const visible = getVisiblePlaces();
  const html = visible.length
    ? visible.map(placeCardHtml).join('')
    : '<div class="empty-state"><strong>No places found</strong>Try a different search or filter.</div>';

  if (desktop) desktop.innerHTML = html;
  if (mobile) mobile.innerHTML = html;
  if ($('listCount')) $('listCount').textContent = String(visible.length);
  if ($('mobileListCount')) $('mobileListCount').textContent = String(visible.length);

  bindPlaceCards(desktop);
  bindPlaceCards(mobile);
}

function renderDetail(place) {
  const container = $('detailContent');
  if (!container) return;
  const status = getStatus(place);
  const isNew = place.isNew || place.badges.includes('New');
  const isClearance = place.badges.includes('Clearance');
  const badgeHtml = [
    '<span class="hero-badge">' + escapeHtml(place.categoryLabel) + '</span>',
    isNew ? '<span class="hero-badge green">New</span>'
      : isClearance ? '<span class="hero-badge accent">Clearance</span>'
      : '<span class="hero-badge accent">Offer</span>'
  ].join('');
  const phoneHtml = place.phone === 'N/A'
    ? 'Not listed'
    : '<a href="tel:' + escapeHtml(place.phone.replace(/[^+\d]/g, '')) + '">' + escapeHtml(place.phone) + '</a>';

  container.innerHTML = `
    <div class="detail-hero">
      <img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)}" />
      <div class="detail-hero-badges">${badgeHtml}</div>
      <div class="detail-hero-bottom">
        <small>${escapeHtml(place.area)}</small>
        <h2>${escapeHtml(place.name)}</h2>
      </div>
    </div>

    <div class="detail-body">
      <div class="offer-card">
        <div class="offer-head">
          <small>${status.key === 'active' ? 'Happening now' : escapeHtml(status.label)}</small>
          <span class="offer-discount">${escapeHtml(place.discount)}</span>
        </div>
        <h3>${escapeHtml(place.offerTitle)}</h3>
        <p>${escapeHtml(place.offerDesc)}</p>
        <div class="bonus-box">
          <span class="bonus-icon">10</span>
          <div>
            <p class="bonus-title">Extra 10% with this map</p>
            <p class="bonus-note">${escapeHtml(place.extraDiscount)}</p>
          </div>
        </div>
        <div class="offer-dates">
          <span>From <strong>${escapeHtml(formatDate(place.startDate))}</strong></span>
          <span>Until <strong>${escapeHtml(formatDate(place.endDate))}</strong></span>
        </div>
      </div>

      ${place.clearance ? renderClearanceCompact(place.clearance) : ''}

      <div class="facts">
        <div class="fact">
          <span>◎</span>
          <div><small>Find it</small><p>${escapeHtml(place.address)}</p></div>
        </div>
        <div class="fact">
          <span>◷</span>
          <div><small>Open</small><p>${escapeHtml(place.hours)}</p></div>
        </div>
        <div class="fact">
          <span>☎</span>
          <div><small>Contact</small><p>${phoneHtml}</p></div>
        </div>
      </div>

      <div class="actions">
        <a class="btn-primary" href="${escapeHtml(mapsDirectionsUrl(place))}" target="_blank" rel="noopener noreferrer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l19-9-9 19-2-8-8-2Z"/></svg>
          Directions
        </a>
        <button class="btn-secondary" id="copyOfferBtn" type="button">Copy offer</button>
      </div>
      <p class="footnote">Demo listing • Show this map in-store to claim +10%.</p>
    </div>
  `;

  const copyBtn = $('copyOfferBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = place.name + ' — ' + place.offerTitle + ' (' + formatDateRange(place.startDate, place.endDate) + '). ' + place.extraDiscount;
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Copied';
        setTimeout(() => { copyBtn.textContent = 'Copy offer'; }, 1500);
      } catch (err) {
        window.prompt('Copy this offer:', text);
      }
    });
  }
}

function renderClearanceCompact(item) {
  const soldOut = !!item.soldOut;
  const low = !soldOut && item.piecesLeft <= 5;
  const stockClass = soldOut ? 'out' : low ? 'low' : '';
  const stockLabel = soldOut ? 'Sold out' : low ? 'Low stock' : 'In stock';
  const pieces = soldOut ? 'No pieces left' : item.piecesLeft + ' of ' + item.totalPieces + ' left';
  return `
    <div class="clearance-mini">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
      <div>
        <small>Clearance item</small>
        <strong>${escapeHtml(item.name)}</strong>
        <p><b>${escapeHtml(item.discount)}</b> • ${escapeHtml(pieces)}</p>
      </div>
      <span class="stock ${stockClass}">${stockLabel}</span>
    </div>
  `;
}

/* -------------------------------------------------------
   Map
------------------------------------------------------- */
function initMap() {
  // Centered around Kathmandu Valley
  map = L.map('map', {
    zoomControl: false,
    scrollWheelZoom: true
  }).setView([27.6935, 85.3450], 12);

  // Free basemap (no API key needed).
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri &mdash; Sources: Esri, HERE, Garmin, FAO, NOAA, USGS, OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);

  markerLayer = L.layerGroup().addTo(map);
  addUserDot(27.6760, 85.3470, false);

  PLACES.forEach(place => {
    const marker = L.marker([place.lat, place.lng], { icon: buildPinIcon(place, false) });
    marker.bindTooltip(
      `<span>${escapeHtml(place.name)}</span><span class="tooltip-sub">${escapeHtml(place.area)}</span>`,
      { direction: 'top', offset: [0, -36], className: 'place-tooltip', opacity: 1 }
    );
    marker.on('click', () => selectPlace(place.id, { pan: false, scrollCard: true }));
    marker.addTo(markerLayer);
    state.markers.set(place.id, marker);
  });

  // Map setup only. UI events are wired once in wireUI().
}

function updateMarkerStyles() {
  state.markers.forEach((marker, id) => {
    const place = PLACES.find(p => p.id === id);
    if (!place) return;
    const isActive = id === state.activeId;
    const icon = buildPinIcon(place, isActive);
    marker.setIcon(icon);
    // Add active class to the pin element after icon is set
    const el = marker.getElement();
    if (el) {
      const pin = el.querySelector('.pin');
      if (pin) pin.classList.toggle('is-active', isActive);
      el.style.zIndex = isActive ? '1000' : '';
    }
  });

  // A second pass after icon DOM updates (Leaflet re-renders icon element)
  requestAnimationFrame(() => {
    state.markers.forEach((marker, id) => {
      const el = marker.getElement();
      if (!el) return;
      const isActive = id === state.activeId;
      const pin = el.querySelector('.pin');
      if (pin) pin.classList.toggle('is-active', isActive);
      el.style.zIndex = isActive ? '1000' : '';
    });
  });
}

function refreshMarkersForFilter() {
  const visibleIds = new Set(getVisiblePlaces().map(p => p.id));
  state.markers.forEach((marker, id) => {
    const shouldShow = visibleIds.has(id);
    const onMap = markerLayer.hasLayer(marker);
    if (shouldShow && !onMap) marker.addTo(markerLayer);
    if (!shouldShow && onMap) markerLayer.removeLayer(marker);
  });

  // If active place was filtered out, close detail
  if (state.activeId && !visibleIds.has(state.activeId)) {
    closeDetail();
  }
}

function fitToVisibleMarkers() {
  const visible = getVisiblePlaces();
  if (visible.length === 0) return;
  if (visible.length === 1) {
    map.setView([visible[0].lat, visible[0].lng], 14, { animate: true });
    return;
  }
  const bounds = L.latLngBounds(visible.map(p => [p.lat, p.lng]));
  map.fitBounds(bounds.pad(0.18), { animate: true, maxZoom: 14 });
}
/* -------------------------------------------------------
   Interactions
------------------------------------------------------- */
function selectPlace(id, options = {}) {
  const { pan = true } = options;
  const place = PLACES.find(p => p.id === id);
  if (!place) return;

  state.activeId = id;
  renderDetail(place);
  openDetail();
  renderList();
  refreshMarkersForFilter();
  updateMarkerStyles();

  const nearby = $('nearbySheet');
  if (nearby && window.innerWidth < 900) nearby.classList.remove('expanded');

  if (pan) {
    const targetZoom = Math.max(map.getZoom(), 14);
    const offset = getPanOffset();
    const targetPoint = map.project([place.lat, place.lng], targetZoom).subtract(offset);
    map.panTo(map.unproject(targetPoint, targetZoom), { animate: true });
  }
}

function getPanOffset() {
  if (window.innerWidth >= 900) return L.point(170, 0);
  return L.point(0, 110);
}

function openDetail() {
  const detail = $('detailCard');
  if (detail) detail.classList.add('open');
  document.body.classList.add('detail-open');
}

function closeDetail() {
  const detail = $('detailCard');
  if (detail) detail.classList.remove('open');
  document.body.classList.remove('detail-open');
  state.activeId = null;
  renderList();
  updateMarkerStyles();
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll('.filter-btn, .chip').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
  });
  renderList();
  refreshMarkersForFilter();
  const visible = getVisiblePlaces();
  if (state.activeId && visible.some(p => p.id === state.activeId)) {
    updateMarkerStyles();
  } else {
    closeDetail();
    if (visible.length > 0) fitToVisibleMarkers();
  }
}

function handleSearchInput(value) {
  state.search = value;
  const a = $('searchInput');
  const b = $('searchInputDesktop');
  if (a && a.value !== value) a.value = value;
  if (b && b.value !== value) b.value = value;
  renderList();
  refreshMarkersForFilter();
}

function showToast(msg) {
  const el = $('mapToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2500);
}

function addUserDot(lat, lng, accuracy) {
  if (state.userCircle) { map.removeLayer(state.userCircle); state.userCircle = null; }
  if (state.userMarker) { map.removeLayer(state.userMarker); state.userMarker = null; }

  if (accuracy && accuracy > 5) {
    state.userCircle = L.circle([lat, lng], {
      radius: Math.min(accuracy, 120),
      color: '#1a73e8', weight: 1, fillColor: '#1a73e8', fillOpacity: .10, interactive: false
    }).addTo(map);
  }
  state.userMarker = L.marker([lat, lng], {
    icon: L.divIcon({ className: 'user-dot-wrap', html: '<span class="user-dot"></span>', iconSize: [24, 24], iconAnchor: [12, 12] }),
    zIndexOffset: 3000,
    interactive: false
  }).addTo(map).bindTooltip('You are here', { direction: 'top', offset: [0, -12], className: 'place-tooltip' });
}

function locateMe() {
  const btn = $('locateBtn');
  if (!navigator.geolocation) {
    addUserDot(27.6760, 85.3470, null);
    map.flyTo([27.6760, 85.3470], 15, { duration: .8 });
    showToast('Showing Koteshwor area');
    return;
  }
  if (btn) btn.classList.add('busy');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      if (btn) btn.classList.remove('busy');
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      addUserDot(lat, lng, pos.coords.accuracy);
      map.flyTo([lat, lng], 15, { duration: .8 });
      showToast('You are here');
    },
    () => {
      if (btn) btn.classList.remove('busy');
      addUserDot(27.6760, 85.3470, null);
      map.flyTo([27.6760, 85.3470], 15, { duration: .8 });
      showToast('Location unavailable — showing Koteshwor');
    },
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
  );
}

function toggleNearby(force) {
  const sheet = $('nearbySheet');
  const toggle = $('nearbyToggle');
  if (!sheet) return;
  const expanded = typeof force === 'boolean' ? force : !sheet.classList.contains('expanded');
  sheet.classList.toggle('expanded', expanded);
  if (toggle) toggle.textContent = expanded ? 'Show less' : 'See all';
  setTimeout(() => map.invalidateSize(), 300);
}

function wireUI() {
  document.querySelectorAll('.filter-btn, .chip').forEach(btn => {
    btn.addEventListener('click', () => setFilter(btn.getAttribute('data-filter')));
  });

  const searchInputs = [$('searchInput'), $('searchInputDesktop')].filter(Boolean);
  searchInputs.forEach(input => input.addEventListener('input', (e) => handleSearchInput(e.target.value)));

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !isFormField(document.activeElement)) {
      e.preventDefault();
      (window.innerWidth < 900 ? $('searchInput') : $('searchInputDesktop'))?.focus();
    }
    if (e.key === 'Escape') {
      const active = document.activeElement;
      if (active && active.tagName === 'INPUT' && active.value) {
        active.value = '';
        handleSearchInput('');
      } else if (active && active.tagName === 'INPUT') {
        active.blur();
      } else {
        closeDetail();
      }
    }
  });

  const closeBtn = $('detailClose');
  if (closeBtn) closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closeDetail(); });
  const detail = $('detailCard');
  if (detail) detail.addEventListener('click', (e) => e.stopPropagation());

  const locate = $('locateBtn');
  if (locate) locate.addEventListener('click', locateMe);

  const listBtn = $('mobileListBtn');
  if (listBtn) listBtn.addEventListener('click', () => { closeDetail(); toggleNearby(); });
  const nearbyToggle = $('nearbyToggle');
  if (nearbyToggle) nearbyToggle.addEventListener('click', () => toggleNearby());
  const nearbyHandle = $('nearbyHandle');
  if (nearbyHandle) nearbyHandle.addEventListener('click', () => toggleNearby());
}

function isFormField(el) {
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
}

function init() {
  wireUI();
  initMap();
  renderList();
  updateMarkerStyles();
  setTimeout(() => map.invalidateSize(), 200);
}

document.addEventListener('DOMContentLoaded', init);
