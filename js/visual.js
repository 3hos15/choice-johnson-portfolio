const slides = [...document.querySelectorAll('.slide')];
const strip = document.getElementById('strip');
const total = slides.length;


const goTo = i => {
  i = Math.max(0, Math.min(total - 1, i));
  strip.scrollTo({ left: slides[i].offsetLeft - parseFloat(getComputedStyle(strip).paddingLeft), behavior: 'smooth' });
};
strip.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); goTo(nearest() + 1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(nearest() - 1); }
});

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCount = document.getElementById('lb-count');
let open = 0;
function show(i) {
  open = (i + total) % total;
  const s = slides[open], img = s.querySelector('img');
  lbImg.src = img ? img.src : '';
  lbImg.alt = s.dataset.alt || '';
  lbCount.textContent = (open + 1) + ' / ' + total + (s.dataset.cap ? '  ' + s.dataset.cap : '');
}
slides.forEach((s, i) => s.addEventListener('click', () => { show(i); lb.showModal(); }));
document.getElementById('lb-close').addEventListener('click', () => lb.close());
document.getElementById('lb-prev').addEventListener('click', () => show(open - 1));
document.getElementById('lb-next').addEventListener('click', () => show(open + 1));
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb')) lb.close(); });
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(open + 1);
  if (e.key === 'ArrowLeft') show(open - 1);
});
lb.addEventListener('close', () => goTo(open));

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const star = document.getElementById('totop');
const toggle = () => star.classList.toggle('show', scrollY > 700);
addEventListener('scroll', toggle, { passive: true }); toggle();
star.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
