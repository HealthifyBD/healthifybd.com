// Simple site JS: products, cart, language toggle, contact form (simulated)
const products = [
  {id: 'consult', title_en: '20-min Consultation', title_bn: '২০-মিন পরামর্শ', price: 500, desc_en: 'Teleconsultation with practitioner', desc_bn: 'প্র্যাকটিশনারের সঙ্গে টেলিকনসাল্টেশন'},
  {id: 'ebook', title_en: 'Health eBook', title_bn: 'স্বাস্থ্য ইবুক', price: 200, desc_en: 'Downloadable guide (PDF)', desc_bn: 'ডাউনলোডযোগ্য গাইড (PDF)'},
  {id: 'kit', title_en: 'Wellness Kit', title_bn: 'ওয়েলনেস কিট', price: 800, desc_en: 'Masks + sanitizer + leaflets', desc_bn: 'মাস্ক, স্যানিটাইজার এবং লিফলেট'}
];

let cart = [];

// Render products
function renderProducts(){
  const el = document.getElementById('products');
  el.innerHTML = '';
  products.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `<h4 data-id="${p.id}">${p.title_en}</h4>
      <p>${p.desc_en}</p>
      <div><strong>৳${p.price}</strong></div>
      <button class="btn-add" data-product-id="${p.id}">Add to cart</button>`;
    el.appendChild(div);
  });
  // attach handlers
  document.querySelectorAll('.btn-add').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const id = e.currentTarget.dataset.productId;
      addToCart(id);
    });
  });
}

// Add to cart
function addToCart(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  const existing = cart.find(c=>c.id===id);
  if(existing) existing.qty += 1; else cart.push({id:p.id, title:p.title_en, price:p.price, qty:1});
  renderCart();
}

// Render cart
function renderCart(){
  const list = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  list.innerHTML = '';
  let total = 0;
  cart.forEach(item=>{
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.title} x ${item.qty}</span><span>৳${item.price * item.qty}</span>`;
    list.appendChild(li);
    total += item.price * item.qty;
  });
  totalEl.textContent = '৳' + total;
}

// Checkout (simulated)
document.getElementById('checkoutBtn').addEventListener('click', ()=>{
  if(cart.length===0){ alert('Cart is empty'); return; }
  // Simulate checkout: show order summary and "clear" cart
  const summary = cart.map(i=>`${i.title} x ${i.qty} = ৳${i.price*i.qty}`).join('\n');
  const total = cart.reduce((s,i)=>s + i.price*i.qty, 0);
  alert('Order summary:\n' + summary + '\nTotal: ৳' + total + '\n\n(This is a demo. Integrate a payment gateway to accept payments.)');
  cart = [];
  renderCart();
});

// Contact form handling (simulated)
document.getElementById('contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('message').value.trim();
  if(!name || !email || !msg){ alert('Please fill all fields'); return; }
  alert('Thank you, ' + name + '. Your message has been received. (Demo site)');
  e.target.reset();
});

// Mobile menu toggle
document.getElementById('menuToggle').addEventListener('click', ()=>{
  const nav = document.getElementById('mainNav');
  if(getComputedStyle(nav).display === 'none') nav.style.display = 'flex';
  else nav.style.display = 'none';
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Initialize
renderProducts();
renderCart();

// Simple language toggle (EN <-> BN)
const textMap = {
  en: {
    nav_home: 'Home', nav_about: 'About', nav_services: 'Services', nav_shop: 'Shop', nav_blog: 'Blog', nav_contact: 'Contact',
    hero_title: 'Stay informed. Stay healthy.', hero_sub: 'Trusted health awareness articles, quick tips, and paid services (consultation, guides).', hero_cta: 'Learn More',
    about_title: 'About HealthAware', about_text: 'HealthAware is a simple site built to spread reliable health awareness and provide a small business module for paid services and digital goods.',
    services_title: 'Services', svc_consult: 'Online Consultation', svc_consult_desc: 'Book 20-minute teleconsultations with certified practitioners.', svc_ebook: 'Health eBook', svc_ebook_desc: 'Download concise guides on common illnesses and prevention.', svc_kit: 'Wellness Kit', svc_kit_desc: 'A physical kit with masks and sanitizer.',
    add_to_cart: 'Add to cart',
    shop_title: 'Shop / Business Module', cart_title: 'Cart', total: 'Total:', checkout: 'Checkout',
    blog_title: 'Blog', contact_title: 'Contact', contact_text: 'Want to collaborate or buy services? Email us or send a message below.',
    label_name: 'Name', label_email: 'Email', label_message: 'Message', send_message: 'Send', footer_note: 'This is a demo site. Replace content with real resources before publishing.'
  },
  bn: {
    nav_home: 'হোম', nav_about: 'আমাদের সম্পর্কে', nav_services: 'সেবা', nav_shop: 'শপ', nav_blog: 'ব্লগ', nav_contact: 'যোগাযোগ',
    hero_title: 'তথ্য জানুন। সুস্থ থাকুন।', hero_sub: 'বিশ্বস্ত স্বাস্থ্য সচেতনতা নিবন্ধ, দ্রুত টিপস এবং পেইড সার্ভিস।', hero_cta: 'আরও জানুন',
    about_title: 'HealthAware সম্পর্কে', about_text: 'HealthAware হলো একটি সহজ সাইট যা স্বাস্থ্য সচেতনতা ছড়ায় এবং সেবা ও ডিজিটাল পণ্যের ব্যবসায়িক মডিউল প্রদান করে।',
    services_title: 'সেবা', svc_consult: 'অনলাইন পরামর্শ', svc_consult_desc: 'সার্টিফাইড প্র্যাকটিশনারের সঙ্গে ২০-মিন পরামর্শ বুক করুন।', svc_ebook: 'স্বাস্থ্য ইবুক', svc_ebook_desc: 'সাধারণ অসুখ ও প্রতিরোধ সম্পর্কে সংক্ষিপ্ত গাইড।', svc_kit: 'ওয়েলনেস কিট', svc_kit_desc: 'মাস্ক, স্যানিটাইজার ও লিফলেটসহ কিট।',
    add_to_cart: 'কার্টে যোগ করুন',
    shop_title: 'শপ / বিজনেস মডিউল', cart_title: 'কার্ট', total: 'মোট:', checkout: 'চেকআউট',
    blog_title: 'ব্লগ', contact_title: 'যোগাযোগ', contact_text: 'কোলাবোরেট বা সার্ভিস কিনতে ইচ্ছুক? ইমেইল করুন বা নিচে মেসেজ পাঠান।',
    label_name: 'নাম', label_email: 'ইমেইল', label_message: 'বার্তা', send_message: 'পাঠান', footer_note: 'এটি একটি ডেমো সাইট। প্রকাশ করার আগে কনটেন্ট ও রিসোর্স বদলান।'
  }
};

let currentLang = 'en';
document.getElementById('langToggle').addEventListener('click', ()=>{
  currentLang = currentLang === 'en' ? 'bn' : 'en';
  document.getElementById('langToggle').textContent = currentLang === 'en' ? 'বাংলা' : 'EN';
  // apply translations
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(textMap[currentLang] && textMap[currentLang][key]) el.textContent = textMap[currentLang][key];
  });
  // also update product titles & descriptions
  document.querySelectorAll('#products .product').forEach(node=>{
    const h = node.querySelector('h4');
    const id = h.getAttribute('data-id');
    const p = products.find(x=>x.id===id);
    if(currentLang==='bn'){
      h.textContent = p.title_bn;
      node.querySelector('p').textContent = p.desc_bn;
    } else {
      h.textContent = p.title_en;
      node.querySelector('p').textContent = p.desc_en;
    }
  });
});

// Initial translation application
document.querySelectorAll('[data-i18n]').forEach(el=>{
  const key = el.getAttribute('data-i18n');
  if(textMap[currentLang] && textMap[currentLang][key]) el.textContent = textMap[currentLang][key];
});
