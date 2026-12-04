


// Menjaga tulisan tetap di dalam garis putih pada layar HP. Laptop tidak diubah.
(() => {
  const hp = matchMedia('(max-width: 800px)');
  let el = null;
  const props = [
    'box-sizing', 'width', 'min-width', 'max-width', 'font-size',
    'line-height', 'white-space', 'text-align', 'padding-left',
    'padding-right', 'translate'
  ];

  function cari() {
    if (!document.body) return null;
    const cocok = [...document.body.querySelectorAll('*:not(script):not(style)')]
      .filter((node) => /surat[\s\S]*klik/i.test(node.textContent));
    return cocok.find((node) => !cocok.some((o) => o !== node && node.contains(o)));
  }

  function atur() {
    if (el) props.forEach((p) => el.style.removeProperty(p));
    if (!hp.matches || !document.body) return;

    el = cari();
    if (!el) return;

    const kaca = document.querySelector('.kaca');
    const k = kaca
      ? kaca.getBoundingClientRect()
      : { left: 36, width: innerWidth - 72 };
    const lebar = Math.max(0, k.width - 12);
    const set = (p, v) => el.style.setProperty(p, String(v), 'important');

    set('box-sizing', 'border-box');
    set('width', lebar + 'px');
    set('min-width', '0');
    set('max-width', lebar + 'px');
    set('font-size', Math.max(15, Math.min(24, lebar * 0.058)) + 'px');
    set('line-height', '1.6');
    set('white-space', 'normal');
    set('text-align', 'center');
    set('padding-left', '0');
    set('padding-right', '0');

    if (getComputedStyle(el).display === 'inline') {
      el.style.setProperty('display', 'block', 'important');
    }

    const r = el.getBoundingClientRect();
    set('translate', `${k.left + k.width / 2 - (r.left + r.width / 2)}px 0`);
  }

  function mulai() {
    if (!document.body) return;
    addEventListener('resize', atur);
    addEventListener('load', atur);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(atur);
    }
    new MutationObserver(atur).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
    atur();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mulai, { once: true });
  } else {
    mulai();
  }
})();
