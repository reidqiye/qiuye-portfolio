/* 印刷取景框 · riso viewfinder cursor
   A small printed square trails the mouse; over anything clickable it springs open into
   four printed corners that frame it. Each mark is two "plates" (ink + colour) that land
   mis-registered and then snap into register. Remove this file + cursor.css to undo. */
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEL = '.navb, .pill, .mrow, a[href], button, [data-qf]';
  var NS = 'http://www.w3.org/2000/svg';

  // ---- build ----
  var defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.setAttribute('aria-hidden', 'true');
  defs.style.position = 'absolute';
  defs.innerHTML =
    '<filter id="qfRough" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB">' +
    '<feTurbulence id="qfWob" type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="1" result="w"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="r"/>' +
    '<feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="1" seed="4" result="g"/>' +
    '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -11 9" result="holes"/>' +
    '<feComposite in="r" in2="holes" operator="in"/></filter>';
  document.body.appendChild(defs);
  var wob = defs.querySelector('#qfWob');

  var root = document.createElement('div');
  root.className = 'qf'; root.setAttribute('aria-hidden', 'true');
  document.body.appendChild(root);

  function mark(cls) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'qf-m ' + cls);
    s.innerHTML = '<g filter="url(#qfRough)"><path class="u"/><path class="o"/><path class="k"/><path class="k2"/></g>';
    root.appendChild(s);
    return { el: s, u: s.querySelector('.u'), o: s.querySelector('.o'), k: s.querySelector('.k'), k2: s.querySelector('.k2') };
  }
  var dot = mark('qf-dot');
  dot.k.setAttribute('d', 'M1 1H11V11H1Z'); dot.u.setAttribute('d', 'M1 1H11V11H1Z');
  var C = [0, 1, 2, 3].map(function (i) { var m = mark('qf-c'); m.rot = i * 90; m.x = 0; m.y = 0; return m; });

  // ---- state ----
  var mx = -100, my = -100, dx = -100, dy = -100, seen = false;
  var tgt = null, L = 18, mis = 0, misA = 0, hold = 0, theme = '';
  var quietUntil = 0, release = 0;                         // frames stay hidden through clicks / page moves
  function quiet(ms) { quietUntil = Math.max(quietUntil, performance.now() + ms); root.classList.add('quiet'); }

  function setL(n) {
    if (Math.abs(n - L) < 0.5 && C[0].k.getAttribute('d')) return;
    L = n;
    var g = L > 30 ? 9 : 6, p = 'M0 ' + L + 'V0H' + L, q = 'M' + g + ' ' + (L * .62) + 'V' + g + 'H' + (L * .62);
    C.forEach(function (c) { c.k.setAttribute('d', p); c.o.setAttribute('d', p); c.u.setAttribute('d', p); c.k2.setAttribute('d', q); });
  }
  setL(18);

  function accentFor(el) {
    var card = (el && el.closest('.wc')) || document.querySelector('.wc.ws.on');
    var tks = document.querySelectorAll('#wTickets .tk');
    var tk = card ? tks[+card.dataset.i] : null;
    return tk ? getComputedStyle(tk).getPropertyValue('--ac').trim() : '#DA6F41';
  }
  function applyTheme(el) {
    var dark = !!(el && el.closest('#works'));
    var key = dark ? 'd' + accentFor(el) : 'l';
    if (key === theme) return; theme = key;
    root.style.setProperty('--qf-ink', dark ? '#E9E7DB' : '#272523');
    root.style.setProperty('--qf-col', dark ? accentFor(el) : '#DA6F41');
    root.classList.toggle('qf-dark', dark);
  }

  function pick(el) {
    var t = el && el.closest ? el.closest(SEL) : null;
    if (t && (t.disabled || t.closest('[hidden]') || t.matches('.win'))) t = null;   // the windows are rich enough on their own
    if (!t && tgt && tgt.isConnected) {
      // crossing the gap between neighbours (nav items etc.) shouldn't drop the frame:
      // stay on the last one while the pointer is still inside its group, or for a short grace
      var g = tgt.closest('.nav, .w-pips') || tgt, r = g.getBoundingClientRect(), s = 14;
      if (mx > r.left - s && mx < r.right + s && my > r.top - s && my < r.bottom + s) { release = 0; return applyTheme(el); }
      if (!release) release = performance.now() + 180;
      if (performance.now() < release) return applyTheme(el);
    }
    release = 0;
    if (t !== tgt) {
      tgt = t;
      root.classList.toggle('on', !!t);
      if (t) {
        mis = reduce ? 0 : 2.2; misA = Math.random() * Math.PI * 2; hold = 3;     // land off-register…
        root.classList.toggle('qf-big', t.offsetWidth * t.offsetHeight > 60000);
      }
    }
    applyTheme(el);
  }

  addEventListener('pointermove', function (e) {
    mx = e.clientX; my = e.clientY;
    if (!seen) { seen = true; dx = mx; dy = my; C.forEach(function (c) { c.x = mx; c.y = my; }); root.classList.add('live'); }
    pick(e.target);
  }, { passive: true });
  document.addEventListener('pointerleave', function () { root.classList.remove('live'); seen = false; pick(null); });
  addEventListener('blur', function () { root.classList.remove('live'); seen = false; });
  // things move under a still mouse (carousel glides, page swaps): re-check what's beneath it
  addEventListener('scroll', function () { quiet(420); if (seen) pick(document.elementFromPoint(mx, my)); }, { passive: true });
  addEventListener('pointerdown', function () { quiet(3000); }, true);
  addEventListener('wheel', function () { quiet(420); }, { passive: true });

  var lastBoil = 0, seed = 1;
  function frame(t) {
    requestAnimationFrame(frame);
    if (!seen) return;
    var dt = Math.min(64, t - (frame.t || t)); frame.t = t;
    var k = reduce ? 1 : 1 - Math.pow(1 - 0.15, dt / 16.7);   // eased, lagging glide — no bounce
    dx = mx; dy = my;                                         // the stamp IS the pointer: no lag
    dot.el.style.transform = 'translate(' + (dx - 6) + 'px,' + (dy - 6) + 'px)';
    if (release && t > release && !quietUntil) pick(document.elementFromPoint(mx, my));
    if (quietUntil && t > quietUntil) { quietUntil = 0; root.classList.remove('quiet'); pick(document.elementFromPoint(mx, my)); }
    var tgtNow = quietUntil ? null : tgt;

    var r = tgtNow && tgtNow.isConnected ? tgtNow.getBoundingClientRect() : null;
    if (r && tgtNow.matches('.wc.ws')) {         // every scene gets the same frame: the middle size of the four
      var kk = parseFloat(tgtNow.style.getPropertyValue('--k')) || 1, f = 1.235 / kk;
      var cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2, hw = r.width * f / 2, hh = r.height * f * .8 / 2;   // a little shorter than the scene box
      r = { left: cx - hw, right: cx + hw, top: cy - hh, bottom: cy + hh };
    }
    if (r) {                                     // keep the frame on screen (half-visible side cards)
      var m = 14, W = innerWidth, H = innerHeight;
      r = { left: Math.max(m, r.left), top: Math.max(m, r.top), right: Math.min(W - m, r.right), bottom: Math.min(H - m, r.bottom) };
      r.width = r.right - r.left; r.height = r.bottom - r.top;
      if (r.width < 2 || r.height < 2) r = null;
    }
    var big = r && r.width * r.height > 60000;
    var pad = r ? (big ? 2 : Math.max(6, Math.min(12, Math.min(r.width, r.height) * .2))) : 0;
    if (r) setL(big ? Math.max(30, Math.min(54, Math.min(r.width, r.height) * .14)) : Math.max(12, Math.min(22, Math.min(r.width, r.height) * .45)));
    // no opening/closing from the stamp: the frame fades in where it lands, fades out where it is,
    // and only ever slides (target → target) — pure translation, nothing springs
    if (!r) { if (!frame.off) frame.off = t; }
    var fresh = r && frame.off && t - frame.off > 220;
    if (r) frame.off = 0;
    var showing = !!r;
    if (showing !== frame.showing) { frame.showing = showing; document.documentElement.classList.toggle('qf-nocursor', showing); }   // frame up → arrow hides
    var pts = r ? [[r.left - pad, r.top - pad], [r.right + pad, r.top - pad], [r.right + pad, r.bottom + pad], [r.left - pad, r.bottom + pad]] : null;

    C.forEach(function (c, i) {
      if (pts) {
        if (fresh) { c.x = pts[i][0]; c.y = pts[i][1]; }
        else { c.x += (pts[i][0] - c.x) * k; c.y += (pts[i][1] - c.y) * k; }
      }
      c.el.style.transform = 'translate(' + c.x + 'px,' + c.y + 'px) rotate(' + c.rot + 'deg)';
    });

    // …then the colour plate slides into register
    if (hold > 0) hold--; else mis *= 0.74;
    if (mis < 0.05) mis = 0;
    var ox = Math.cos(misA) * mis, oy = Math.sin(misA) * mis;
    root.style.setProperty('--mx', ox.toFixed(2) + 'px');
    root.style.setProperty('--my', oy.toFixed(2) + 'px');
    C.forEach(function (c) {                    // same shift for every corner, undoing each one's rotation
      var a = -c.rot * Math.PI / 180, cx = Math.cos(a), sy = Math.sin(a);
      c.o.setAttribute('transform', 'translate(' + (ox * cx - oy * sy).toFixed(2) + ' ' + (ox * sy + oy * cx).toFixed(2) + ')');
    });

    // printed line "boils" a little, like a hand-pulled print
    if (!reduce && t - lastBoil > 120) { lastBoil = t; seed = seed % 4 + 1; wob.setAttribute('seed', seed); }
  }
  frame.off = -1e9;
  requestAnimationFrame(frame);
})();
