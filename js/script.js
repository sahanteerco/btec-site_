// Loader
window.addEventListener('load',()=>{setTimeout(()=>document.getElementById('loader').classList.add('hidden'),700)});

// Mobile menu
const menuToggle=document.getElementById('menuToggle');const navLinks=document.getElementById('navLinks');
if(menuToggle&&navLinks){menuToggle.addEventListener('click',()=>{navLinks.classList.toggle('active');const i=menuToggle.querySelector('i');i.classList.toggle('fa-bars');i.classList.toggle('fa-times');});}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const href=a.getAttribute('href');if(href.length>1){e.preventDefault();const t=document.querySelector(href);if(t){t.scrollIntoView({behavior:'smooth',block:'start'});navLinks&&navLinks.classList.remove('active');const i=menuToggle.querySelector('i');i.classList.add('fa-bars');i.classList.remove('fa-times');}}});});

// Reveal on scroll
const observer=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting)en.target.classList.add('active');});},{threshold:.1,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));

// Counters
const counters=document.querySelectorAll('.stat-number');const speed=200;
function countUp(){counters.forEach(c=>{const t=+c.getAttribute('data-target');const cur=+c.innerText.replace('%','')||0;const inc=t/speed;if(cur<t){c.innerText=Math.ceil(cur+inc);setTimeout(countUp,10);}else{c.innerText=t+(c.getAttribute('data-target')==='98'?'%':'');}});}
const statsSection=document.querySelector('.stats');if(statsSection){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){countUp();o.unobserve(statsSection);}},{threshold:.5});o.observe(statsSection);}

// WhatsApp helpers
function openWhatsApp(m='مرحباً، أود الاستفسار عن خدمات BTEC'){window.open(`https://wa.me/962795459833?text=${encodeURIComponent(m)}`,'_blank');}
function buyDossier(name){openWhatsApp(`مرحباً، أريد شراء نسخة من الدوسية: ${name}\nأرسلوا لي تفاصيل الاستلام والدفع.`);}

// Contact form -> WhatsApp
const contactForm=document.getElementById('contactForm');
if(contactForm){contactForm.addEventListener('submit',function(e){e.preventDefault();const d=Object.fromEntries(new FormData(this));const m=`مرحبا، أنا ${d.name}
البريد: ${d.email}
الهاتف: ${d.phone}
التخصص: ${d.specialization}
الرسالة: ${d.message}`;openWhatsApp(m);this.reset();alert('تم إرسال رسالتك بنجاح! سيتم التواصل معك قريباً.');});});

// Booking form -> WhatsApp
const bookingForm=document.getElementById('bookingForm');
if(bookingForm){bookingForm.addEventListener('submit',function(e){e.preventDefault();const d=Object.fromEntries(new FormData(this));alert('شكراً لك لتقديم طلبك! سيتم تحويلك إلى واتساب لإتمام التفاصيل.');const m=`طلب حجز حل مهمة/تقرير
الصف: ${d.grade}
التخصص: ${d.major}
المادة/الوحدة: ${d.subject}
المدرسة: ${d.school}
ملاحظات إضافية: ${d.notes||"لا يوجد"}`;openWhatsApp(m);});});

// Active nav highlight
window.addEventListener('scroll',()=>{let cur='';document.querySelectorAll('section').forEach(s=>{const top=s.offsetTop;if(scrollY>=top-200)cur=s.id;});document.querySelectorAll('.nav-links a').forEach(l=>{l.classList.remove('active');if(l.getAttribute('href').slice(1)===cur)l.classList.add('active');});});

// Subtle parallax
window.addEventListener('scroll',()=>{const hero=document.querySelector('.hero');if(hero){hero.style.backgroundPosition=`center ${window.pageYOffset*.2}px`;}});

console.log('%c BTEC Excellence v2 ','background:#4A3C8C;color:#fff;padding:8px;border-radius:5px');
