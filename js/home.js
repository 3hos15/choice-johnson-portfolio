const track = document.getElementById('track');
const strip = document.getElementById('strip');
const count = document.getElementById('count');

const PHOTOS = [
  'images/analogfive.jpg',
  'images/analogone.jpg',
  'images/analogtwo.jpg',
  'images/analogthree.jpg',
  'images/analogfour.jpg',
  'images/analogseven.jpg',
  'images/analogeight.jpg',
  'images/analognine.jpg',
  'images/analogten.jpg',
  'images/analogeleven.jpg',
  'images/analogtwelve.jpg',
];

const n = PHOTOS.length;
const slides = PHOTOS.map(src => {
  const d = document.createElement('div');
  d.className = 'ph slide';
  d.style.backgroundImage = `url('${src}'), linear-gradient(160deg, #2a2a2a, #777)`;
  strip.appendChild(d);
  return d;
});
track.style.height = (n * 110) + 'vh';

function update() {
  const slideW = slides[0].getBoundingClientRect().width;
  const max = track.offsetHeight - innerHeight;
  const p = Math.min(Math.max(-track.getBoundingClientRect().top / max, 0), 1) * (n - 1);
  strip.style.transform = `translate3d(${(-p * slideW).toFixed(1)}px,0,0)`;
  slides.forEach((s, i) => { s.style.backgroundPosition = `${50 + (p - i) * 12}% 50%`; });
  caps.forEach((el, i) => { el.style.opacity = Math.max(0, 1 - Math.abs(p - i) * 2.4).toFixed(2); });
  count.textContent = String(Math.min(Math.round(p) + 1, n)).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
}
addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
addEventListener('resize', update);

const PROJECTS = [
  { title: 'Meesterproef', text: 'Final project of my Web Design & Development minor: a digital learning platform for Stichting Mensenkenners, built with a team in HTML, CSS and JavaScript with Astro and Supabase.', img: '', link: 'subjects.html#meesterproef' },
  { title: 'Hackathon', text: 'A website for SRON - Nebula Xplorer, built in 4 days with team The VOID. We took first place.', img: '', link: 'subjects.html#hackathon' },
  { title: 'API', text: 'The Sky Above: an API-based website made with Astro that shows where the sun and moon are above you, or above any city you search for.', img: '', link: 'subjects.html#api' },
];
const grays = ['#2a2a2a,#777', '#555,#161616', '#1a1a1a,#8a8a8a'];
const bgFor = (p, i) => `${p.img ? `url('${p.img}'),` : ''}linear-gradient(160deg,${grays[i % 3]})`;
const list = document.getElementById('cards');
list.className = 'plist';
list.innerHTML = PROJECTS.map((p, i) => `
<a class="prow" href="${p.link}" data-i="${i}">
  <span class="pnum">${String(i + 1).padStart(2, '0')}</span>
  <span><span class="ptitle">${p.title}</span><span class="ptext" style="display:block">${p.text}</span></span>
  <span class="parrow" aria-hidden="true">&rarr;</span>
</a>`).join('');


const CAPTIONS = [
  '',
  ['Study', 'CMD student at HvA Amsterdam'],
  ['Focus', 'Frontend development & UX design.'],
  ['Minor', 'Web Design & Development.'],
  ['Experience', 'Former internships at large corporations.'],
  ['Based in', 'Amsterdam, the Netherlands.'],
  ['Off the clock', 'I shoot analogue film. Every photo here is mine.'],
  ['Off the clock', 'Speciality coffee, behind the bar.'],
  '', '',
  ['Next', 'Scroll on for the work.'],
];
const capBox = document.getElementById('captions');
const caps = PHOTOS.map((_, i) => {
  const c = CAPTIONS[i], el = document.createElement('div');
  el.className = 'cap';
  if (c && c.length) el.innerHTML = `<small>${c[0]}</small><span>${c[1]}</span>`;
  capBox.appendChild(el);
  return el;
});

const vgrid = document.getElementById('vgrid');
vgrid.innerHTML = PHOTOS.slice(1, 5).map(src =>
  `<a class="vitem" href="visual.html#photos"><div class="vimg" style="background-image:url('${src}'),linear-gradient(160deg,#2a2a2a,#777)"></div></a>`
).join('') + `<a class="vfilm" href="visual.html#film"><b>Orchid</b><span>Short film &rarr;</span></a>`;
update(); 
