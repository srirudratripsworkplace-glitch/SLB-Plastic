const products = [
  { id: 1, name: 'Snack Buddy', size: 300, type: 'The little one', use: 'Snacks, chutneys & sweet treats', description: 'A compact 300 ml option for the small extras that complete a meal. Use it for chutneys, dips, dessert portions, or a snack to go. Its smaller capacity can also help food businesses portion sides consistently.', detail: 'Compact & handy', accent: '#f0dfc9', image: 'https://cdn8444.cdn4s10.io.vn/media/san-pham/hop-nhua-pp/g300/tat05469-copy.webp' },
  { id: 2, name: 'Meal Mate', size: 500, type: 'The all rounder', use: 'Rice bowls, salads & sides', description: 'The 500 ml everyday size suits individual portions, rice bowls, salads, and generous sides. A versatile pick for takeaway counters and meal-prep menus that need a tidy, dependable portion.', detail: 'Made for lunch', accent: '#f1ddca', image: 'https://www.binlin.com.sg/cdn/shop/products/image_35fe22bf-9f77-4ea4-8690-e7ef2482cb7c_530x%402x.jpg?v=1587534096' },
  { id: 3, name: 'Family Favourite', size: 750, type: 'Room to share', use: 'Curries, gravies & mains', description: 'With 750 ml of capacity, this size gives mains and family portions a little more room. Consider it for curries, gravies, meal prep, and dishes that deserve a generous serving.', detail: 'A generous fit', accent: '#e8e8db', image: 'https://donewellplastic.com/cdn/shop/products/rountcontainerwithbubbletoplid_480x.jpg?v=1650890525' },
  { id: 4, name: 'The Big Carry', size: 1000, type: 'The big one', use: 'Biryani, noodles & family meals', description: 'A full litre of capacity for generous meals and sharing portions. This larger format is suited to biryani, noodles, family meals, and catering orders where extra space matters.', detail: 'Room for more', accent: '#f3e7ce', image: 'https://ilrorwxhoonjjo5p.ldycdn.com/cloud/lqBplKojjpSRnkrlonlqjq/96PP1C-460-460.jpg' },
  { id: 5, name: 'Sauce Sidekick', size: 300, type: 'The little one', use: 'Dips, desserts & small portions', description: 'A handy 300 ml size for accompaniments and individual treats. Add it to takeaway orders for dips, condiments, dessert portions, or any small serving that should travel separately.', detail: 'Small, useful things', accent: '#f1dfce', image: 'https://es.fullstarxm.com/uploadfile/202004/01/596c3de11e23059338dc92c13535ac46_medium.jpg' },
  { id: 6, name: 'Lunch Box Classic', size: 500, type: 'The all rounder', use: 'Lunches & everyday portions', description: 'A useful 500 ml format for regular lunch service and everyday portions. Its balanced capacity works across a changing menu, from a single serving to a side kept ready for collection.', detail: 'Everyday favourite', accent: '#ebe8de', image: 'https://www.uykiet.com/data/upload/combo-1-1710569997-.png' },
  { id: 7, name: 'Curry Keeper', size: 750, type: 'Room to share', use: 'Curries, dals & family sides', description: 'Give curries, dals, and family sides the room they need with a 750 ml container. A practical middle size for kitchen prep, takeaway service, and catering menus.', detail: 'Ready for the menu', accent: '#f0e4cc', image: 'https://down-ph.img.susercontent.com/file/sg-11134201-23010-m05mlzt0lkmvf2' },
  { id: 8, name: 'Biryani Box', size: 1000, type: 'The big one', use: 'Biryani & hearty meals', description: 'A roomy one-litre option for signature biryani, hearty meals, and portions made for sharing. Choose this size when your menu calls for a fuller serving and a little more space.', detail: 'Made for big meals', accent: '#eee0d0', image: 'https://www.restaurantware.com/cdn/shop/files/RWP1159C-3-LR.jpg?v=1727934051&width=600' },
  { id: 9, name: 'Sweet Treat Tub', size: 500, type: 'The all rounder', use: 'Desserts, sweets & snacks', description: 'A 500 ml container for bakery treats, mithai, desserts, and snack portions. The versatile size is easy to include in a cafe counter or takeaway menu for a little something sweet.', detail: 'A sweet little fit', accent: '#efe4d8', image: 'https://www.coffeeoncue.com.au/cdn/shop/files/workplace-takeaway-salad-bowls.jpg?v=1756104765&width=900' },
  { id: 10, name: 'Gather & Go', size: 1000, type: 'The big one', use: 'Catering, combos & sharing', description: 'For combo meals and catering portions that need room to travel. The 1000 ml capacity gives food businesses a straightforward option for a hearty serving or a meal made for sharing.', detail: 'For the whole table', accent: '#f0e6d4', image: 'https://s.alicdn.com/@sc04/kf/Hdf509589f57f460eb3ba12f7e51c4546q/750ml-1000ml-Disposable-Plastic-Food-Container-PP-Lunch-Box-with-Lid-for-Takeaway-and-Food-Delivery.jpg' }
];

const grid = document.getElementById('productGrid');
const modal = document.getElementById('productModal');
const modalContent = document.getElementById('modalContent');
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const productImage = (product, className = '') => `<img class="${className}" src="${product.image}" alt="Illustrative ${product.size} ml food container" loading="lazy" onerror="this.onerror=null;this.src='https://www.binlin.com.sg/cdn/shop/products/image_35fe22bf-9f77-4ea4-8690-e7ef2482cb7c_530x%402x.jpg?v=1587534096'"/>`;
const relatedMarkup = current => {
  const related = products.filter(product => product.id !== current.id)
    .sort((a, b) => Number(b.size === current.size) - Number(a.size === current.size))
    .slice(0, 4);
  return `<section class="related-section" aria-labelledby="relatedTitle"><div class="related-heading"><div><span class="form-kicker">KEEP EXPLORING</span><h3 id="relatedTitle">More good fits.</h3></div><span class="related-heading-note">A few other picks for your menu</span></div><div class="related-grid">${related.map(item => `<button class="related-card" type="button" data-related-id="${item.id}" aria-label="View ${escapeHtml(item.name)}, ${item.size} ml"><span class="related-photo">${productImage(item, 'related-image')}<span class="related-arrow">↗</span></span><span class="related-info"><b>${escapeHtml(item.name)}</b><small>${item.size} ml · Food-grade PP</small></span></button>`).join('')}</div></section>`;
};

function renderProducts(filter = 'all') {
  const list = filter === 'all' ? products : products.filter(product => String(product.size) === filter);
  grid.innerHTML = list.map(product => `
    <article class="product-card" tabindex="0" role="button" aria-label="View ${escapeHtml(product.name)}, ${product.size} ml" data-id="${product.id}">
      <div class="product-visual"><span class="product-badge">${product.size} ML</span>${productImage(product, 'product-photo')}<span class="quick-view" aria-hidden="true">↗</span></div>
      <div class="product-info"><span class="product-type">${escapeHtml(product.type)}</span><div class="product-title-row"><h3>${escapeHtml(product.name)}</h3><span>${product.size} ml</span></div><p>${escapeHtml(product.use)}</p></div>
    </article>`).join('');
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => openProduct(Number(card.dataset.id)));
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProduct(Number(card.dataset.id)); } });
  });
}

function openProduct(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;
  modalContent.innerHTML = `<div class="detail-page"><div class="detail-visual-col"><div class="modal-visual" style="background:${product.accent}">${productImage(product, 'modal-photo')}<span class="detail-image-badge">${product.size} ML · PP</span></div><p class="detail-photo-note">Illustrative product photography</p><a class="detail-back-link" href="#products" data-close>← Back to all containers</a></div><div class="detail-info-col"><div class="modal-eyebrow">${escapeHtml(product.type)} <span>·</span> FOOD-GRADE PP</div><h2 id="modalTitle">${escapeHtml(product.name)}</h2><div class="modal-size">${product.size} ml capacity</div><p class="modal-desc">${escapeHtml(product.description)}</p><div class="modal-specs"><div><span>CAPACITY</span><b>${product.size} ml</b></div><div><span>MATERIAL</span><b>Food-grade PP</b></div><div><span>SUPPLY</span><b>Bulk & wholesale</b></div><div><span>SUITS</span><b>${escapeHtml(product.detail)}</b></div></div><section class="enquiry-card"><div class="enquiry-heading"><div><span class="form-kicker">BULK ORDER ENQUIRY</span><h3>Let’s find the right fit.</h3></div><span class="form-spark">✳</span></div><p class="form-intro">Share your details and we’ll help with availability, order quantities, and pricing.</p><form class="enquiry-form" id="enquiryForm"><div class="form-row"><label>Full name<input name="customerName" type="text" autocomplete="name" placeholder="Your name" required/></label><label>WhatsApp number<input name="customerPhone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+91 98765 43210" pattern="[+0-9()\\s-]{10,18}" title="Enter a valid phone number" required/></label></div><div class="form-row quantity-row"><label>How many do you need?<input name="quantity" type="number" min="1" step="1" placeholder="e.g. 500" required/></label><label>Order unit<select name="unit"><option value="pieces">Pieces</option><option value="cartons">Cartons</option></select></label></div><label>Delivery address<textarea name="address" autocomplete="street-address" rows="3" placeholder="Street, area, city, PIN code" required></textarea></label><label class="optional-label">Anything else we should know? <span>OPTIONAL</span><textarea name="notes" rows="2" placeholder="Share a delivery note or question"></textarea></label><button class="button button-dark modal-order" type="submit"><span class="whatsapp-mark">◉</span> Continue on WhatsApp <span>↗</span></button><p class="modal-footnote">Your enquiry opens in WhatsApp with these details ready to send.</p></form></section></div></div>`;
  modalContent.insertAdjacentHTML('beforeend', relatedMarkup(product));
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  modal.querySelector('.modal-panel').scrollTop = 0;
  modal.querySelector('.modal-close').focus();
  modalContent.querySelector('.detail-back-link').addEventListener('click', event => {
    event.preventDefault();
    closeProduct();
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
  });
  modalContent.querySelectorAll('[data-related-id]').forEach(card => card.addEventListener('click', () => openProduct(Number(card.dataset.relatedId))));
  modalContent.querySelector('#enquiryForm').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const message = [
      'Hi SLB Plastics, I’d like to enquire about a bulk order.',
      `Product: ${product.name} (${product.size} ml)`,
      `Quantity: ${data.get('quantity')} ${data.get('unit')}`,
      `Name: ${data.get('customerName')}`,
      `My WhatsApp number: ${data.get('customerPhone')}`,
      `Delivery address: ${data.get('address')}`,
      data.get('notes') ? `Additional note: ${data.get('notes')}` : ''
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/919176171222?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

function closeProduct() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
}

document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter-chip.active')?.classList.remove('active');
  button.classList.add('active');
  renderProducts(button.dataset.filter);
}));
modal.querySelectorAll('[data-close]').forEach(element => element.addEventListener('click', closeProduct));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeProduct(); });
document.getElementById('year').textContent = new Date().getFullYear();
renderProducts();
const sequence = document.querySelector('.letter-sequence');
for (const [index, letter] of [...'SLB PLASTICS'].entries()) {
  const span = document.createElement('span');
  span.textContent = letter;
  span.style.animationDelay = `${0.72 + index * 0.12}s`;
  if (letter === ' ') span.classList.add('letter-space');
  sequence.append(span);
}
window.setTimeout(() => document.getElementById('splash').classList.add('done'), 2900);
window.setTimeout(() => document.getElementById('splash').remove(), 3550);
