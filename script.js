const menuItems = [
  // Coffee
  { id: 1,  name: 'Classic Espresso',       desc: 'Double shot of our house blend — rich, bold, velvety smooth',                            price: 160, emoji: '☕', cat: 'coffee',   badge: 'bestseller' },
  { id: 2,  name: 'Lilac Latte',            desc: 'Butterfly pea cold brew, oat milk foam, vanilla — our signature',                        price: 320, emoji: '🌸', cat: 'coffee',   badge: 'new'        },
  { id: 3,  name: 'Rose Cardamom Latte',    desc: 'Arabica espresso with house rose-cardamom syrup & steamed milk',                         price: 290, emoji: '🌹', cat: 'coffee',   badge: ''           },
  { id: 4,  name: 'Oat Milk Cappuccino',    desc: 'Creamy microfoam, intense espresso, a dusting of cocoa',                                 price: 260, emoji: '🍵', cat: 'coffee',   badge: ''           },
  { id: 5,  name: 'Cold Brew',              desc: '18-hour steeped single-origin cold brew over ice',                                       price: 240, emoji: '🧊', cat: 'coffee',   badge: 'bestseller' },
  { id: 6,  name: 'Filter Kaapi',           desc: 'Traditional South Indian filter coffee, freshly brewed',                                 price: 120, emoji: '🫖', cat: 'coffee',   badge: ''           },
 
  // Tea & More
  { id: 7,  name: 'Masala Chai',            desc: 'Ginger, cardamom, cinnamon — warming & spiced just right',                               price: 110, emoji: '🍃', cat: 'tea',      badge: ''           },
  { id: 8,  name: 'Lavender Earl Grey',     desc: 'Bergamot black tea with house lavender syrup & lemon',                                   price: 190, emoji: '💜', cat: 'tea',      badge: 'new'        },
  { id: 9,  name: 'Matcha Latte',           desc: 'Ceremonial grade matcha whisked with oat milk',                                          price: 280, emoji: '🍵', cat: 'tea',      badge: 'bestseller' },
  { id: 10, name: 'Hibiscus Cooler',        desc: 'Tart hibiscus, rose water, sparkling water & mint',                                      price: 180, emoji: '🌺', cat: 'tea',      badge: ''           },
 
  // Bites
  { id: 11, name: 'Almond Croissant',       desc: 'Flaky, buttery croissant with frangipane almond filling',                                price: 180, emoji: '🥐', cat: 'food',     badge: 'bestseller' },
  { id: 12, name: 'Avocado Toast',          desc: 'Sourdough, smashed avo, cherry tomatoes, microgreens',                                   price: 240, emoji: '🥑', cat: 'food',     badge: ''           },
  { id: 13, name: 'Banana Walnut Muffin',   desc: 'Moist, warmly spiced, studded with toasted walnuts',                                     price: 140, emoji: '🧁', cat: 'food',     badge: ''           },
  { id: 14, name: 'Cheese Bagel Sandwich',  desc: 'Sesame bagel, herb cream cheese, cucumber & smoked carrots',                             price: 260, emoji: '🥯', cat: 'food',     badge: 'new'        },
 
  // Desserts
  { id: 15, name: 'Lavender Cheesecake',    desc: 'Velvety cream cheese, lavender compote, graham cracker base',                            price: 320, emoji: '🍰', cat: 'dessert',  badge: 'new'        },
  { id: 16, name: 'Dark Chocolate Brownie', desc: 'Fudgy, intense 70% dark chocolate, served warm with ice cream',                          price: 220, emoji: '🍫', cat: 'dessert',  badge: 'bestseller' },
  { id: 17, name: 'Mango Panna Cotta',      desc: 'Silky vanilla panna cotta with fresh Alphonso mango coulis',                             price: 280, emoji: '🥭', cat: 'dessert',  badge: ''           },
 
  // Seasonal
  { id: 18, name: 'Strawberry Blossom Latte', desc: 'Fresh strawberry reduction, steamed milk, edible flower',                              price: 310, emoji: '🍓', cat: 'seasonal', badge: 'new'        },
  { id: 19, name: 'Mango Cold Foam Brew',   desc: 'Cold brew topped with whipped Alphonso mango foam',                                      price: 290, emoji: '🥭', cat: 'seasonal', badge: ''           },
];
 
// ── CUSTOM CURSOR ──────────────────────────────────────────────────────
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
 
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top  = e.clientY + 'px';
  }, 60);
});
 
document.addEventListener('mousedown', () => cursor.classList.add('clicked'));
document.addEventListener('mouseup',   () => cursor.classList.remove('clicked'));
 
function attachCursorHovers() {
  document.querySelectorAll('a, button, .menu-card, .feature-item, .special-card, .cart-fab').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('expand'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('expand'));
  });
}
attachCursorHovers();
 
// ── NAV SCROLL ─────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
});
 
// ── CART STATE ─────────────────────────────────────────────────────────
const cart      = [];
let   cartTotal = 0;
 
function updateCartBadge() {
  const count = document.getElementById('cartCount');
  count.textContent = cartTotal;
  count.classList.add('show');
}
 
function showToast(msg) {
  const toast = document.getElementById('cartToast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}
 
document.getElementById('cartFab').addEventListener('click', () => {
  if (cart.length === 0) { showToast('Your cart is empty! 🛒'); return; }
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  showToast(`${cart.length} item${cart.length > 1 ? 's' : ''} — ₹${total} total`);
});
 
// ── RENDER MENU ────────────────────────────────────────────────────────
function renderMenu(cat) {
  const grid  = document.getElementById('menuGrid');
  const items = cat === 'all' ? menuItems : menuItems.filter(i => i.cat === cat);
 
  const badgeLabel = badge => {
    if (badge === 'new')        return '✦ New';
    if (badge === 'bestseller') return '⭐ Best Seller';
    return badge;
  };
 
  grid.innerHTML = items.map(item => `
    <div class="menu-card reveal visible" data-id="${item.id}">
      ${item.badge
        ? `<div class="menu-card-badge ${item.badge}">${badgeLabel(item.badge)}</div>`
        : ''
      }
      <span class="menu-card-emoji">${item.emoji}</span>
      <div class="menu-card-name">${item.name}</div>
      <div class="menu-card-desc">${item.desc}</div>
      <div class="menu-card-footer">
        <div class="menu-card-price">₹${item.price}</div>
        <button class="add-btn" data-id="${item.id}" title="Add to order">+</button>
      </div>
    </div>
  `).join('');
 
  // Attach add-to-cart listeners
  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const id   = parseInt(this.dataset.id);
      const item = menuItems.find(i => i.id === id);
      cart.push(item);
      cartTotal++;
      showToast(`${item.emoji} ${item.name} added!`);
      updateCartBadge();
      this.textContent = '✓';
      this.classList.add('added');
      setTimeout(() => {
        this.textContent = '+';
        this.classList.remove('added');
      }, 1500);
    });
  });
 
  // Re-attach cursor hovers to new cards
  attachCursorHovers();
}
 
// ── MENU TABS ──────────────────────────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    renderMenu(this.dataset.cat);
  });
});
 
// Initial render
renderMenu('all');
 
// ── TESTIMONIALS SLIDER ────────────────────────────────────────────────
let tIdx  = 0;
const track = document.getElementById('testimonialsTrack');
const cards = track.querySelectorAll('.testimonial-card');
 
function updateSlider() {
  const cardW = cards[0].offsetWidth + 24; // card width + gap
  track.style.transform = `translateX(-${tIdx * cardW}px)`;
}
 
document.getElementById('tNext').addEventListener('click', () => {
  tIdx = tIdx < cards.length - 3 ? tIdx + 1 : 0;
  updateSlider();
});
 
document.getElementById('tPrev').addEventListener('click', () => {
  tIdx = tIdx > 0 ? tIdx - 1 : cards.length - 3;
  updateSlider();
});
 
// Auto-slide every 5 seconds
setInterval(() => {
  tIdx = tIdx < cards.length - 3 ? tIdx + 1 : 0;
  updateSlider();
}, 5000);
 
// ── NEWSLETTER ─────────────────────────────────────────────────────────
document.getElementById('nlBtn').addEventListener('click', () => {
  const input = document.getElementById('nlInput');
  const btn   = document.getElementById('nlBtn');
  const val   = input.value.trim();
 
  if (val && val.includes('@')) {
    showToast('🎉 Welcome to the Lilac & Latte family!');
    input.value         = '';
    btn.textContent     = '✓ Subscribed!';
    btn.style.background = '#4caf50';
    setTimeout(() => {
      btn.textContent      = 'Subscribe';
      btn.style.background = '';
    }, 3000);
  } else {
    showToast('Please enter a valid email address.');
  }
});
 
// ── SCROLL REVEAL ──────────────────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
 
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));