const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

/* ---------- scroll scenes ---------- */
// Each scene gets p: 0 when its top meets the viewport top, 1 when its bottom meets the viewport bottom.
const scenes = {
  // One site fills the hero, then pulls back until every site is on the wall.
  wall(el) {
    const [intro] = $$('.intro', el), [count] = $$('.count', el), tiles = $$('.tile', el), center = tiles[0];
    return (p, vh, vw) => {
      const phone = vw <= 700, w = vw * (phone ? 0.58 : 0.3), cw = vw * (phone ? 1.12 : 1), gap = phone ? 12 : 20, h = w * 0.625;
      const rise = smooth(clamp(p / 0.3)), pull = smooth(clamp((p - 0.36) / 0.5));
      const full = phone ? 1.2 : Math.max(1, vh / (cw * 0.625)); // covers the screen, or the width of a phone
      const start = phone ? 0.8 : 0.62, end = w / cw;
      const s = p < 0.36 ? mix(start, full, rise) : full * Math.pow(end / full, pull);
      const restY = vh * (phone ? 0.68 : 0.66) + (cw * start * 0.625) / 2 - vh / 2; // peeks from below the intro
      center.style.transform = `translate3d(0,${mix(restY, 0, rise)}px,0) scale(${s})`;
      center.style.borderRadius = `${(p < 0.36 ? mix(18, 0, rise) : mix(0, 14, pull)) / s}px`;
      const cam = s / end; // camera zoom relative to the finished wall
      for (let i = 1; i < tiles.length; i++) {
        const t = tiles[i];
        t.style.opacity = phone ? clamp((p - 0.3) / 0.16) : +(p >= 0.36);
        t.style.transform = `translate3d(${t.dataset.x * (w + gap) * cam}px,${t.dataset.y * (h + gap) * cam}px,0) scale(${cam})`;
      }
      intro.style.opacity = 1 - clamp(p / 0.14);
      intro.style.transform = `translate3d(0,${-p * vh * 0.9}px,0)`;
      intro.style.visibility = p > 0.16 ? 'hidden' : 'visible';
      count.style.opacity = clamp((p - 0.84) / 0.1);
    };
  },
  // The browser scrolls its own page while the panel is pinned, then settles back as the next one covers it.
  feat(el) {
    const [sheet] = $$('.sheet', el), [win] = $$('.browser', el), [long] = $$('.long', el), [ph] = $$('.phone', el), screen = $$('.screen', el)[0];
    const last = !el.nextElementSibling;
    return (p, vh, vw, enter) => {
      const e = smooth(enter);
      win.style.transform = `translate3d(0,${(1 - e) * 90}px,0)`;
      if (ph) ph.style.transform = `translate3d(0,${(1 - e) * 260 - p * (vw <= 700 ? 30 : 70)}px,0)`;
      if (long) long.style.transform = `translate3d(0,${-Math.min(long.offsetHeight - screen.offsetHeight, vh * 1.5) * clamp(p * 1.1)}px,0)`;
      const over = last ? 0 : clamp((p - 0.29) / 0.71);
      sheet.style.transform = `scale(${1 - over * 0.07})`;
    };
  },
  read(el) {
    const w = $$('span', el);
    return (_, vh) => {
      const r = el.getBoundingClientRect(), t = clamp((vh * 0.82 - r.top - r.height * 0.18) / (r.height * 0.62));
      w.forEach((s, i) => s.classList.toggle('on', t >= (i + 1) / w.length));
    };
  },
  lead(el) {
    const [b] = $$('.browser', el);
    return (_, vh) => { const t = smooth(clamp(1 - (el.getBoundingClientRect().top - 60) / (vh * 0.6))); b.style.transform = `perspective(1600px) rotateX(${mix(14, 0, t)}deg) scale(${mix(0.94, 1, t)})`; };
  },
  tour(el) {
    const [long] = $$('.long', el), [screen] = $$('.screen', el), bar = $$('.bar', el)[0];
    return (p) => { long.style.transform = `translate3d(0,${-Math.max(0, long.offsetHeight - screen.offsetHeight + bar.offsetHeight) * p}px,0)`; };
  },
};

if (!calm) {
  const live = $$('[data-scene]').map((el) => ({ el, run: scenes[el.dataset.scene](el), on: true }));
  let queued = false;
  const frame = () => {
    queued = false;
    const vh = innerHeight, vw = document.documentElement.clientWidth;
    for (const s of live) {
      if (!s.on) continue;
      const r = s.el.getBoundingClientRect();
      s.run(clamp(-r.top / Math.max(1, r.height - vh)), vh, vw, clamp(1 - r.top / vh));
    }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  const near = new IntersectionObserver((es) => { for (const e of es) live.find((s) => s.el === e.target).on = e.isIntersecting; ask(); }, { rootMargin: '60% 0px' });
  live.forEach((s) => near.observe(s.el));
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  addEventListener('load', ask);
  frame();
}

/* ---------- reveal ---------- */
const seen = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  seen.unobserve(e.target);
  if (e.target.dataset.demo === 'search') type(e.target);
}), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach((el) => seen.observe(el));

function type(cell) {
  const [box] = $$('.serp', cell), [out] = $$('[data-type]', cell), text = out.dataset.type;
  if (calm) { out.textContent = text; box.classList.add('done'); return; }
  let i = 0;
  const step = () => { out.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(step, 45 + Math.random() * 60); else setTimeout(() => box.classList.add('done'), 300); };
  setTimeout(step, 500);
}

/* ---------- filter ---------- */
const buttons = $$('.seg button');
buttons.forEach((b) => b.addEventListener('click', () => {
  const apply = () => {
    buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
    $$('.grid li').forEach((li) => { li.hidden = b.dataset.f !== 'all' && li.dataset.g !== b.dataset.f; });
  };
  if (document.startViewTransition && !calm) document.startViewTransition(apply); else apply();
}));

/* ---------- add to bag ---------- */
$$('[data-buy]').forEach((b) => {
  let t;
  b.addEventListener('click', () => { b.classList.add('ok'); clearTimeout(t); t = setTimeout(() => b.classList.remove('ok'), 1900); });
});

/* ---------- brand mark: two dotted discs that turn and lean toward the pointer ---------- */
$$('canvas[data-mark]').forEach((c) => {
  const g = c.getContext('2d');
  let w, h, on = false, mx = 0, my = 0, tx = 0, ty = 0;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const disc = (cx, cy, R, turn, dir) => {
    const arms = 64, rings = 22;
    for (let a = 0; a < arms; a++) {
      const th = (a / arms) * Math.PI * 2 + turn * dir;
      const lit = 0.5 + 0.5 * Math.cos(th - (dir > 0 ? -2.2 : 0.9) - mx * 0.8);
      for (let r = 1; r <= rings; r++) {
        const k = r / rings, wave = 1 + 0.02 * Math.sin(turn * 9 + r * 0.5);
        g.globalAlpha = 0.1 + 0.85 * lit * lit;
        g.beginPath();
        g.arc(cx + Math.cos(th) * R * k * wave, cy + Math.sin(th) * R * k * wave, Math.max(0.35, R * 0.0135 * (0.35 + k * 0.65)), 0, 7);
        g.fill();
      }
    }
  };
  const draw = (t) => {
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#f5f5f7';
    const R = Math.min(w * 0.27, h * 0.4), turn = t * 0.00007;
    disc(w / 2 - R * 0.56 + mx * 10, h / 2 + my * 10, R, turn, 1);
    disc(w / 2 + R * 0.56 - mx * 10, h / 2 - my * 10, R, turn, -1);
    if (on && !calm) requestAnimationFrame(draw);
  };
  size(); draw(9000);
  addEventListener('resize', () => { size(); if (!on || calm) draw(9000); });
  addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); tx = clamp((e.clientX - r.left - w / 2) / w, -1, 1); ty = clamp((e.clientY - r.top - h / 2) / h, -1, 1); }, { passive: true });
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was && !calm) requestAnimationFrame(draw); }).observe(c);
});

/* ---------- contact form ---------- */
// The spam check loads as the form comes near, and the button waits for it.
const form = document.querySelector('form[data-botpoison-public-key]');
if (form) {
  const btn = form.querySelector('button'), err = form.querySelector('.err'), label = btn.textContent;
  const fail = () => { err.hidden = false; btn.disabled = false; btn.textContent = label; };
  const load = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    load.disconnect();
    btn.disabled = true;
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/@botpoison/browser@1.2.0/dist/index.js';
    s.integrity = 'sha384-Coq4yXcH6P37EoKbvbmZZj3UpsLwU5Ir/tth7Fgf24Q5JUj2I4hcwqtj3zKi7+PA';
    s.crossOrigin = 'anonymous';
    s.onload = s.onerror = () => { btn.disabled = false; };
    document.head.append(s);
  }, { rootMargin: '800px' });
  load.observe(form);
  form.addEventListener('botpoison-challenge-start', () => { err.hidden = true; btn.disabled = true; btn.textContent = 'Sending'; });
  form.addEventListener('botpoison-challenge-error', fail);
  addEventListener('pageshow', () => { btn.disabled = false; btn.textContent = label; });
}
