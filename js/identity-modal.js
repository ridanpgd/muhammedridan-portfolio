// 3. Brand Identity Modal Data & Controls
const brandIdentities = {
  fabby: {
    sector: 'Cake & Bakery Brand Identity',
    title: 'Fabby.co',
    tagline: '"Made to Make You Smile" • "Baked with Heart"',
    mockupImg: 'assets/images/branding/img1.png',
    mockupAlt: 'Fabby.co Round Cake Boxes, Gift Bags & Baker Apron',
    desc: 'Fabby.co is a cake and bakery brand built around the warmth of homemade goodness and the joy of sweet moments. The visual identity combines elegant, playful typography with subtle baking-inspired elements, creating a distinctive and memorable brand personality. The carefully selected colour palette of Cream, Brownie, and Honey Gold reflects warmth, freshness, indulgence, and premium quality across logo, packaging, and brand applications.',
    colors: [
      { hex: '#F5EFE6', name: 'Cream' },
      { hex: '#4A2C2A', name: 'Brownie' },
      { hex: '#D49B35', name: 'Honey Gold' }
    ],
    deliverables: ['Primary & Secondary Wordmark', 'Cylindrical Cake Box Packaging', 'Luxury Carry Bags', 'Branded Baker Apron']
  },
  shifa: {
    sector: 'Medical Center • Jeddah, Saudi Arabia',
    title: 'Shifa Al-Madain',
    tagline: 'Healthcare & Professional Care Visual System',
    mockupImg: 'assets/images/branding/img2.png',
    mockupAlt: 'Shifa Al-Madain 3D Wall Sign, Medical Scrubs & Stationery',
    desc: 'SHIFA AL-MADAIN is a medical center brand based in Jeddah, Saudi Arabia, designed to communicate trust, care, and professional healthcare services. The logo features a distinctive abstract symbol representing growth, connection, and the human element of healthcare. Healing Green and Trust Blue reflect freshness and reliability, paired with elegant serif typography and primary, secondary, and wordmark variations.',
    colors: [
      { hex: '#22A06B', name: 'Healing Green' },
      { hex: '#1D63B8', name: 'Trust Blue' }
    ],
    deliverables: ['Abstract Growth Symbol', 'Primary, Secondary & Wordmark Lockups', '3D Clinic Signage & Lightbox', 'Medical Scrubs & Stationery']
  },
  traditionals: {
    sector: 'Premium Clothing Brand Identity',
    title: 'Traditionals',
    tagline: '"Opulence at its Finest"',
    mockupImg: 'assets/images/branding/img1.png',
    mockupAlt: 'Traditionals "T" Monogram Boutique Sign, Hang Tags & Carry Bag',
    desc: 'TRADITIONALS is a premium clothing brand that celebrates timeless elegance, sophistication, and the richness of traditional fashion. The brand identity is built around a distinctive letter "T" monogram, creatively integrated with shirt-inspired collar and button elements to represent refined clothing. Black and luxurious gold create a bold yet elegant visual presence where tradition meets contemporary luxury.',
    colors: [
      { hex: '#111113', name: 'Obsidian Black' },
      { hex: '#C9A24B', name: 'Luxurious Gold' }
    ],
    deliverables: ['Shirt-Integrated "T" Monogram', 'Embossed Garment Hang Tags', 'Gold-Foil Retail Carry Bags', '3D Boutique Wall Branding']
  }
};

const identityModal = document.getElementById('identityModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');

function openIdentityModal(brandKey) {
  const data = brandIdentities[brandKey];
  if (!data || !identityModal) return;

  document.getElementById('modalSector').textContent = data.sector;
  document.getElementById('modalBrandTitle').textContent = data.title;
  document.getElementById('modalTagline').textContent = data.tagline;
  const modalImg = document.getElementById('modalMockupImg');
  if (modalImg) {
    const assetPrefix = window.location.pathname.includes('/pages/') ? '../' : '';
    modalImg.src = assetPrefix + data.mockupImg;
    modalImg.alt = data.mockupAlt;
  }
  document.getElementById('modalDesc').textContent = data.desc;

  const swatchesEl = document.getElementById('modalSwatches');
  swatchesEl.innerHTML = data.colors
    .map((c) => `<span class="skill-tag" style="display:inline-flex;align-items:center;gap:8px;"><span class="swatch" style="width:14px;height:14px;background:${c.hex};"></span>${c.name}</span>`)
    .join('');

  const delivEl = document.getElementById('modalDeliverables');
  delivEl.innerHTML = data.deliverables
    .map((item) => `<span class="skill-tag highlight">${item}</span>`)
    .join('');

  identityModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeIdentityModal() {
  if (!identityModal) return;
  identityModal.classList.remove('open');
  document.body.style.overflow = '';
}

if (identityModal && modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeIdentityModal);
  identityModal.addEventListener('click', (e) => {
    if (e.target === identityModal) closeIdentityModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && identityModal.classList.contains('open')) {
      closeIdentityModal();
    }
  });
}
