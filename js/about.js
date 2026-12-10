const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const star = document.getElementById('totop');
const toggle = () => star.classList.toggle('show', scrollY > 700);
addEventListener('scroll', toggle, { passive: true }); toggle();
star.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
