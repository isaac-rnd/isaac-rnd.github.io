// The page, including every project link and case study, works without scripts.
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));

const menu = one('#menu');
const nav = one('#nav');
if (menu && nav) {
  const setOpen = open => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  };
  menu.hidden = false;
  nav.classList.add('collapsible');
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!nav.contains(e.target) && !menu.contains(e.target)) setOpen(false);
  });
  matchMedia('(max-width: 820px)').addEventListener('change', () => setOpen(false));
}

const email = one('#email');
const copy = one('#copy');
if (copy && email && navigator.clipboard?.writeText) {
  copy.hidden = false;
  let timer;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      one('#feedback').textContent = 'Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      one('#feedback').textContent = 'Email selected. Use Copy to copy it.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => one('#feedback').textContent = '', 3200);
  });
}

const filters = one('#filters');
if (filters) {
  const projects = all('[data-areas]');
  const buttons = all('[data-filter]');
  function filter(area) {
    let count = 0;
    one('.project-grid').classList.toggle('filtered', area !== 'all');
    for (const card of projects) {
      card.hidden = area !== 'all' && !card.dataset.areas.split(' ').includes(area);
      if (!card.hidden) count++;
    }
    for (const btn of buttons) btn.setAttribute('aria-pressed', String(btn.dataset.filter === area));
    one('#count').textContent = count + ' projects shown';
  }
  for (const btn of buttons) btn.addEventListener('click', () => filter(btn.dataset.filter));
  filters.hidden = false;
  // Reset a filter if a deep link points to a project it hid.
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.hidden && target.hasAttribute('data-areas')) {
      filter('all');
      target.scrollIntoView();
    }
  });
}

const gallery = one('#gallery');
if (gallery) {
  const scenes = all('.scene');
  const steps = all('button[data-slide]');
  const rotation = one('#rotation');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const delay = 5000;
  let paused = motion.matches;
  let visible = true;
  let timer;
  let current = 0;

  function schedule() {
    clearTimeout(timer);
    const playing = !paused && visible && !document.hidden;
    rotation.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    rotation.title = rotation.getAttribute('aria-label');
    rotation.classList.toggle('paused', paused);
    one('.scene-name').setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing) timer = setTimeout(() => show(current + 1), delay);
  }

  function show(n) {
    current = (n + scenes.length) % scenes.length;
    scenes.forEach((scene, i) => {
      scene.setAttribute('aria-hidden', String(i !== current));
      steps[i].setAttribute('aria-pressed', String(i === current));
    });
    one('#scene-title').textContent = scenes[current].dataset.label;
    one('#scene-number').textContent = String(current + 1).padStart(2,'0');
    const canvas = scenes[current].querySelector('canvas');
    if (canvas && !canvas.dataset.ready) {
      drawScene(canvas, current);
      canvas.dataset.ready = 'true';
    }
    schedule();
  }
  // Without JavaScript the static first scene stays visible.
  scenes.forEach((scene,i) => {
    scene.setAttribute('aria-hidden', String(i !== 0));
    scene.hidden = false;
  });
  rotation.addEventListener('click', () => {
    paused = !paused;
    schedule();
  });
  // Hold the chosen illustration for keyboard users until they restart it.
  gallery.addEventListener('focusin', e => {
    if (e.target.matches(':focus-visible') && !gallery.contains(e.relatedTarget)) {
      paused = true;
      schedule();
    }
  });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) paused = true;
    schedule();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(gallery);
  }
  one('#back').addEventListener('click', () => show(current - 1));
  one('#next').addEventListener('click', () => show(current + 1));
  steps.forEach((step, i) => step.addEventListener('click', () => show(i)));
  gallery.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(current + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  one('#controls').hidden = false;
  schedule();
}

const reveal = one('#reveal');
if (reveal) {
  const frame = reveal.closest('.wipe');
  const update = () => {
    frame.style.setProperty('--split', reveal.value + '%');
    reveal.setAttribute('aria-valuetext', reveal.value + '% model output visible');
  };
  reveal.addEventListener('input', update);
  update();
  frame.classList.add('interactive');
  reveal.hidden = false;
  one('#demo-guide').hidden = false;
}

// Two deterministic point-cloud illustrations, drawn on demand. No vehicle data.
function drawScene(canvas, index) {
  const c = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const {sin, cos, PI} = Math;
  let seed = 245;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const dot = (x, y, size, a, ink) => {
    c.globalAlpha = a;
    c.fillStyle = ink;
    c.fillRect(x, y, size, size);
  };
  c.globalCompositeOperation = 'lighter';
  c.translate(w / 2, h / 2);
  if (index === 1) {
    // A projected graph. Connections are local in 3D space.
    let nodes = [];
    const t = PI * (3 - Math.sqrt(5));
    for (let i = 0; i < 490; i++) {
      const y = 1 - 2 * i / 490, a = t * i;
      const r = Math.sqrt(1 - y * y);
      const s = (0.79 + rand() * .21) * 413;
      const x = cos(a) * r * s, z = sin(a) * r * s;
      nodes.push([x, y*s, z]);
    }
    nodes.sort((a,b) => a[2] - b[2]);
    for (let i = 0; i < nodes.length; i++) {
      const [x,y,z] = nodes[i];
      const size = (z + 500) / 900;
      for (let j = i + 1; j < nodes.length; j++) {
        const [u,v,k] = nodes[j];
        const distance = Math.hypot(x-u,y-v,z-k);
        if (distance > 145) continue;
        c.beginPath(); c.moveTo(x,y); c.lineTo(u,v);
        c.globalAlpha = .05 + .72 * size * (1 - distance/150);
        c.strokeStyle = '#99e3ff'; c.lineWidth = 1.45; c.stroke();
        for (let d = 0; d < 25; d++) {
          const f = rand(), j = 18 * rand()**4;
          dot(x + f * (u-x) + j*(rand()-.5), y + f * (v-y) + j*(rand()-.5), 1.9, .27*size, '#aeeaff');
        }
      }
      const glow = c.createRadialGradient(x,y,0,x,y,24);
      glow.addColorStop(0,'#63b8ff');glow.addColorStop(1,'#277eff00');
      dot(x-24,y-24,48,size*.73,glow);
      dot(x-2,y-2,2+size*6,.8,'#dbfbff');
    }
    for (let i = 0; i < 17000; i++) {
      const a = rand()*PI*2, r = 410 + rand()**4*200;
      const x = r*cos(a), y = r*.32*sin(a);
      dot(1.12*x, y-.33*x, rand()*2.6, .25,'#6dcfff');
    }
  } else {
    // Intersecting wave packets illustrate a stream in motion.
    for (let j = 0; j < 170; j++) {
      for (let i = 0; i < 320; i++) {
        const x = (i/320-.5)*w, d = j/170;
        const y = 260*(d-.52) + 175*sin(3*d + x*.006) +
          125*cos(x*.010-4*d) + 45*sin(x*.013+d*8);
        const a = Math.pow(cos(x*PI/w),.7);
        const s = 1 + d*2.45;
        dot(x,y+rand()*3,s,(.32+.4*rand())*a,j%28 < 2 ? '#fcffd8' : '#c4ff45');
        if (rand()<.14) dot(x,y+rand()**2*170-90,s*.9,.34*a,'#cff786');
      }
    }
  }
}
