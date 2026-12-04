// 1. Satu-satunya lagu yang akan diputar (nama file lokal atau URL audio)
const MUSIC_SRC = "lagu/Andra and The Backbone - Sempurna (lyrics).mp3";

// 2. Ganti isi surat di bawah ini
const LETTER_TEXT = `Halauuu cantiknyaaa akuuuu 😘💕,

Sebelum masuk ke topik pembicaraan aku mau mengucapkan terimaksih kepada kamu sebesar besarnya karna sudah mau melawan dirikamu dan bertahan di saat kamu sedang Lelah ataupun setres, kamu tidak pernah menyerah, kamu terus berjuangan dengan semaksimal mungkin yang kamu bisa, dan aku bangga sama kamu , akan selalu bangga setiap saat, dan pada umumnya manusia memiliki batas dirinya masing masing maka disaat tubuh kamu ataupun pikiran kamu sudah tidak kuat Menahan itu semua berceritala sama aku, kamu mau nangis pun tidap apa apa sayang akan aku terima apapun itu, karna aku akan berusaha selalu ada untuk kamu, akuu sangat sayangg kamu, “I lovee youuu” , dan aku ingin meminta maaf karna akuu masih banyak kurangnya dan aku berterimakasih karna kamu masih ingin bertahan dengan aku yang sedang berperoses menjadi yang lebih baik lagii, terimaksihhh untukk kamuu banyaakk banyakk.

sekarang Kembali ke leptopp
Jadi aku	 : viandhika putra vauzi 
Peran 		: sebagai calon kamu
Ingin mengajak tuanputriku untuk berjulun julun pada hari minggu yang bertepatan pada tanggal 6 desember yang dimana ialah hari kamu lahir di dunia, hari dimana kamu hidup di dunia, makaa akuu viandhika putra vauzi selaku calon kamu ingin membuat hari dimana kamu lahir ituu terasa sangat Bahagia dan menyenangkan, dan aku pun mendoakan kamu semoga di panjangkan umurnya di lancarkan rezekinya dan di permudah segala urusanya oleh allah, jadii sekian dari aku kurang lebih nya mohon maaf, wasalamualaikum warohmatullahi wabarokatu.`;


// 3. Ganti src dengan nama file fotomu atau URL gambar, dan isi caption-nya
const PHOTOS = [
  {
    src: "images/wisuda 2026-12-02 at 22.20.29.jpeg",
    caption: "Momen wisuda kita👩‍🎓🧑‍🎓"
  },
  {
    src: "images/bazar sekolah2026-12-02 at 22.11.58.jpeg",
    caption: "foto bareng di acara sekolah🥷"
  },
  {
    src: "images/zoo 2026-12-02 at 22.16.43.jpeg",
    caption: "julun julun jauh pertama kita🫢"
  },
   {
    src: "images/esduren 2026-12-02 at 22.12.17.jpeg",
    caption: "esduren sebelum di tinggal pulkam😭"
  },
   {
    src: "images/exceng 2026-12-02 at 22.13.17.jpeg",
    caption: "ngapain ya kita di sana intinya julun julun😂😉"
  },
  {
    src: "images/foto blokkM 2026-12-02 at 22.21.50.jpeg",
    caption: "jujur iseng tapi seru banget🤗"
  },
  {
    src: "images/joging 2026-12-02 at 22.10.12.jpeg",
    caption: "upss fotoo ini kann, ciee cieee😘"
  },
  {
    src: "images/malam sekolah 2026-12-02 at 22.14.28.jpeg",
    caption: "cieee yangg udahh luluss, semoga langgengg yaaaa💕"
  },
  {
    src: "images/nikahan mba 2026-12-04 at 20.57.23.jpeg",
    caption: "ini sii mbaa yang nikahh kaloo kitaa kapannn? tunggu rezekinyaa dehh😋"
  },
];

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");
const envelopeTrigger = document.getElementById("envelopeTrigger");
const envelope = document.getElementById("envelope");
const hintText = document.getElementById("hintText");
const letterSection = document.getElementById("letterSection");
const typedTextEl = document.getElementById("typedText");
const cursorEl = document.getElementById("cursor");
const gallerySection = document.getElementById("gallerySection");
const galleryGrid = document.getElementById("galleryGrid");

let typingTimer = null;
let openTimer = null;
let hintTimer = null;
let rainRunning = true;

if (bgMusic) {
  bgMusic.src = MUSIC_SRC;
  bgMusic.loop = true;
  bgMusic.volume = 0.5;
}

function syncMusicUI() {
  if (!bgMusic || !musicBtn || !musicIcon || !musicLabel) return;
  const isPlaying = !bgMusic.paused;
  musicBtn.classList.toggle("playing", isPlaying);
  musicBtn.setAttribute("aria-pressed", String(isPlaying));
  musicIcon.textContent = isPlaying ? "❚❚" : "♪";
  musicLabel.textContent = isPlaying ? "Sedang Diputar" : "Putar Musik";
}

async function playSingleSongFromStart() {
  if (!MUSIC_SRC || !bgMusic) return;
  bgMusic.src = MUSIC_SRC;
  bgMusic.loop = true;
  bgMusic.currentTime = 0;

  try {
    await bgMusic.play();
  } catch (err) {
    // Jika browser memblokir, tombol musik tetap bisa diklik manual
  }
  syncMusicUI();
}

function stopMusicOnExit() {
  if (!bgMusic) return;
  bgMusic.pause();
  bgMusic.currentTime = 0;
  syncMusicUI();
}

async function toggleMusic() {
  if (!MUSIC_SRC || !bgMusic) return;
  try {
    if (bgMusic.paused) {
      await bgMusic.play();
    } else {
      bgMusic.pause();
    }
  } catch (err) {
    if (musicLabel) musicLabel.textContent = "Cek File Audio";
  }
  syncMusicUI();
}

function renderGallery() {
  if (!galleryGrid) return;
  galleryGrid.innerHTML = PHOTOS.map(
    (photo) => `
      <figure class="photo-card">
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
        <figcaption class="photo-caption">${photo.caption}</figcaption>
      </figure>
    `
  ).join("");
}

function clearTimers() {
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
  if (openTimer) {
    clearTimeout(openTimer);
    openTimer = null;
  }
  if (hintTimer) {
    clearTimeout(hintTimer);
    hintTimer = null;
  }
}

function typeHintText(text, speed = 55, onDone = null) {
  if (!hintText) return;
  clearTimeout(hintTimer);
  hintText.textContent = "";

  const chars = Array.from(text);
  let i = 0;

  function step() {
    if (i < chars.length) {
      hintText.textContent += chars[i];
      i++;
      hintTimer = setTimeout(step, speed);
    } else if (typeof onDone === "function") {
      onDone();
    }
  }

  step();
}

function typeWriter(text, index = 0) {
  if (!typedTextEl || !cursorEl || !gallerySection) return;
  if (index < text.length) {
    typedTextEl.textContent += text.charAt(index);
    const char = text.charAt(index);
    const delay = char === "\n" ? 180 : 38;
    typingTimer = setTimeout(() => typeWriter(text, index + 1), delay);
  } else {
    cursorEl.style.display = "none";
    gallerySection.classList.add("visible");
  }
}

function hentikanEfekAir() {
  rainRunning = false;
  document.body.classList.add("surat-terbuka");
  document.querySelectorAll("canvas.rain-canvas").forEach((c) => {
    c.style.display = "none";
  });
}

function ubahBackgroundSlideKedua() {
  const img2 = document.querySelector(".kaca img.bg-slide-2");
  if (img2 && typeof window.BG_FOTO_KEDUA === "string" && window.BG_FOTO_KEDUA) {
    img2.src = window.BG_FOTO_KEDUA;
  }
  document.body.classList.add("surat-terbuka");
}

function resetBackgroundSlideAwal() {
  document.body.classList.remove("surat-terbuka");
}

function hilangkanAmplopMemudar() {
  const env = document.getElementById("envelope");
  const trigger = document.getElementById("envelopeTrigger");

  [env, trigger].forEach((node) => {
    if (!node) return;
    if (typeof node.getAnimations === "function") {
      node.getAnimations().forEach((anim) => anim.cancel());
    }
    node.classList.add("amplop-menghilang");
    setTimeout(() => {
      node.classList.add("amplop-tersembunyi");
    }, 900);
  });
}

function pudarkanTeksSambutanSetelahKetik() {
  if (!hintText) return;
  hintText.classList.add("teks-sambutan-fade");
  setTimeout(() => {
    hintText.classList.add("memudar");
  }, 400);
  setTimeout(() => {
    hintText.style.display = "none";
  }, 1700);
}

async function openLetter() {
  if (!envelope || !typedTextEl || !cursorEl || !gallerySection || !letterSection) return;
  if (envelope.dataset.animasi) return;

  clearTimers();
  typedTextEl.textContent = "";
  cursorEl.style.display = "inline-block";
  gallerySection.classList.remove("visible");
  letterSection.classList.remove("visible");

  envelope.dataset.animasi = "1";
  const lagu = playSingleSongFromStart();

  await animasiBurung(envelope);
  delete envelope.dataset.animasi;

  hentikanEfekAir();
  ubahBackgroundSlideKedua();
  envelope.classList.add("open");
  hilangkanAmplopMemudar();

  typeHintText("kamu sudah membuka suratnya sayang 💌");
  setTimeout(() => {
    typeHintText("selamat membaca sayang 😘💕", 55, () => {
      pudarkanTeksSambutanSetelahKetik();
    });
  }, 4000);

  renderGallery();

  openTimer = setTimeout(() => {
    letterSection.classList.add("visible");
    typeWriter(LETTER_TEXT);
  }, 550);

  await lagu;
}

function resetEnvelopeState() {
  clearTimers();
  stopMusicOnExit();
  rainRunning = true;
  resetBackgroundSlideAwal();
  document.querySelectorAll("canvas.rain-canvas").forEach((c) => {
    c.style.display = "";
  });

  if (envelope) {
    envelope.classList.remove("open", "amplop-menghilang", "amplop-tersembunyi");
  }
  if (envelopeTrigger) {
    envelopeTrigger.classList.remove("amplop-menghilang", "amplop-tersembunyi");
  }
  if (hintText) {
    hintText.style.display = "";
    hintText.classList.remove("teks-sambutan-fade", "memudar");
  }
  if (letterSection) letterSection.classList.remove("visible");
  if (gallerySection) gallerySection.classList.remove("visible");
  if (typedTextEl) typedTextEl.textContent = "";
  if (cursorEl) cursorEl.style.display = "inline-block";

  typeHintText("Klik amplop untuk membuka surat");
}

if (musicBtn && bgMusic) {
  musicBtn.addEventListener("click", toggleMusic);
  bgMusic.addEventListener("play", syncMusicUI);
  bgMusic.addEventListener("pause", syncMusicUI);
}

if (envelopeTrigger) {
  envelopeTrigger.addEventListener("click", openLetter);
  envelopeTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLetter();
    }
  });
}

window.addEventListener("pagehide", resetEnvelopeState);
window.addEventListener("beforeunload", stopMusicOnExit);
syncMusicUI();

typeHintText("hayauuu cintaku, ini surat untuk kamu dali akuu 💕, coba kamu klik amplopnya 😋");

// Bingkai, foto latar (slide 1 & slide 2 blur), dan efek tetesan air
(() => {
  const CFG = {
    foto: "images/foto blokkM 2026-12-02 at 22.21.50.jpeg",
    fotoKedua: "images/exceng 2026-12-02 at 22.13.17.jpeg", // ganti dengan path foto kedua kamu
    embun: 60,
    mengalir: 6,
    jeda: 0.5,
    kecepatan: 1,
    putih: 0.05
  };

  window.BG_FOTO_KEDUA = CFG.fotoKedua;

  const bingkai = document.createElement("div");
  bingkai.className = "bingkai";
  bingkai.innerHTML = `
    <div class="mat">
      <div class="kaca">
        <img class="bg-slide bg-slide-1" alt="Foto latar pertama" />
        <img class="bg-slide bg-slide-2" alt="Foto latar kedua" />
      </div>
    </div>
  `;
  document.body.prepend(bingkai);
  const kaca = bingkai.querySelector(".kaca");

  const img1 = kaca.querySelector(".bg-slide-1");
  const img2 = kaca.querySelector(".bg-slide-2");
  img1.src = CFG.foto;
  img2.src = CFG.fotoKedua;

  const canvas = document.createElement("canvas");
  canvas.className = "rain-canvas";
  kaca.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const img = new Image();
  img.src = CFG.foto;

  const acak = (a, b) => a + Math.random() * (b - a);
  let W, H, diam = [], jalan = [], jejak = [], waktu = 0, last = performance.now();
  const titik = (x, y, r, umur = Infinity) => ({ x, y, r, umur });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = kaca.clientWidth;
    H = kaca.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    diam = Array.from({ length: CFG.embun }, () =>
      titik(acak(0, W), acak(0, H), acak(1, 3.5))
    );
    jalan = [];
    jejak = [];
  }

  function bentuk(x, y, rx, ry) {
    ctx.beginPath();
    ctx.moveTo(x, y - ry);
    ctx.bezierCurveTo(x + rx * 0.6, y - ry, x + rx, y - ry * 0.3, x + rx, y + ry * 0.2);
    ctx.bezierCurveTo(x + rx, y + ry * 1.27, x - rx, y + ry * 1.27, x - rx, y + ry * 0.2);
    ctx.bezierCurveTo(x - rx, y - ry * 0.3, x - rx * 0.6, y - ry, x, y - ry);
    ctx.closePath();
  }

  function gambar(x, y, r, panjang = 1) {
    const rx = r, ry = r * panjang;

    ctx.save();
    ctx.shadowColor = "rgba(40,15,10,0.45)";
    ctx.shadowBlur = r * 0.8;
    ctx.shadowOffsetY = r * 0.45;
    ctx.fillStyle = "rgba(120,90,80,0.2)";
    bentuk(x, y, rx, ry);
    ctx.fill();
    ctx.restore();

    ctx.save();
    bentuk(x, y, rx, ry);
    ctx.clip();

    if (r > 3 && img.naturalWidth) {
      const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const ox = (W - img.naturalWidth * s) / 2;
      const oy = (H - img.naturalHeight * s) / 2;
      const luas = r * 7;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI);
      ctx.drawImage(
        img,
        (x - luas / 2 - ox) / s,
        (y - luas / 2 - oy) / s,
        luas / s,
        luas / s,
        -rx * 1.2,
        -ry * 1.2,
        rx * 2.4,
        ry * 2.4
      );
      ctx.restore();
      ctx.fillStyle = `rgba(255,255,255,${CFG.putih})`;
      ctx.fillRect(x - rx, y - ry, rx * 2, ry * 2);
    }

    const g = ctx.createRadialGradient(x, y + ry * 0.3, r * 0.2, x, y, Math.max(rx, ry) * 1.05);
    g.addColorStop(0, "rgba(255,255,255,0.15)");
    g.addColorStop(0.65, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(45,20,15,0.55)");
    ctx.fillStyle = g;
    ctx.fillRect(x - rx, y - ry, rx * 2, ry * 2);
    ctx.restore();

    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.ellipse(x - rx * 0.35, y - ry * 0.35, rx * 0.2, ry * 0.13, -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = Math.max(0.6, r * 0.1);
    ctx.beginPath();
    ctx.arc(x, y + ry * 0.15, rx * 0.72, 0.2 * Math.PI, 0.7 * Math.PI);
    ctx.stroke();
  }

  function frame(now) {
    if (!rainRunning) return;

    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, W, H);

    waktu += dt;
    if (waktu > CFG.jeda && jalan.length < CFG.mengalir) {
      waktu = 0;
      jalan.push({
        x: acak(0, W),
        y: acak(-20, H * 0.5),
        r: acak(6, 11),
        v: 0,
        target: 0,
        tunggu: 0,
        sisa: 0
      });
    }

    for (const d of jalan) {
      d.tunggu -= dt;
      if (d.tunggu <= 0) {
        d.target = Math.random() < 0.3 ? 0 : acak(40, 220) * CFG.kecepatan;
        d.tunggu = acak(0.2, 1.1);
      }
      d.v += (d.target - d.v) * Math.min(1, dt * 4);
      const lamaX = d.x, lamaY = d.y;
      d.y += d.v * dt;
      d.x += acak(-18, 18) * dt * (d.v / 60);

      if (d.v > 5) jejak.push({ x1: lamaX, y1: lamaY, x2: d.x, y2: d.y, l: d.r * 0.7, umur: 2.5 });

      d.sisa += d.y - lamaY;
      if (d.sisa > d.r * 2.5) {
        d.sisa = 0;
        jejak.push({ ...titik(d.x + acak(-2, 2), d.y - d.r * 1.6, acak(1, d.r * 0.3), acak(2, 5)) });
        d.r *= 0.985;
      }

      for (const e of diam) {
        if (Math.hypot(e.x - d.x, e.y - d.y) < d.r + e.r) {
          d.r = Math.min(13, d.r + e.r * 0.08);
          e.x = acak(0, W);
          e.y = acak(0, H);
        }
      }
    }
    jalan = jalan.filter((d) => d.y < H + 30 && d.r > 4);

    ctx.lineCap = "butt";
    for (const j of jejak) {
      j.umur -= dt;
      if (j.umur <= 0 || j.l === undefined) continue;
      ctx.strokeStyle = `rgba(255,255,255,${0.22 * Math.min(1, j.umur / 2.5)})`;
      ctx.lineWidth = j.l;
      ctx.beginPath();
      ctx.moveTo(j.x1, j.y1);
      ctx.lineTo(j.x2, j.y2);
      ctx.stroke();
    }
    jejak = jejak.filter((j) => j.umur > 0);

    for (const e of diam) gambar(e.x, e.y, e.r);
    for (const j of jejak) {
      if (j.l !== undefined) continue;
      ctx.globalAlpha = Math.min(1, j.umur);
      gambar(j.x, j.y, j.r);
    }
    ctx.globalAlpha = 1;
    for (const d of jalan) gambar(d.x, d.y, d.r, 1.15 + Math.min(d.v / 500, 0.35));

    requestAnimationFrame(frame);
  }

  new ResizeObserver(resize).observe(kaca);
  resize();
  requestAnimationFrame(frame);
})();

async function animasiBurung(envelope) {
  const r = envelope.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const ukuran = Math.min(r.width * 0.9, 300);
  const tunggu = (a) => a.finished;

  const lapis = document.createElement("div");
  lapis.style.cssText = "position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden";
  document.body.appendChild(lapis);

  const burung = document.createElement("div");
  burung.style.cssText = `position:absolute;left:${cx - ukuran / 2}px;top:${cy - ukuran / 2}px;width:${ukuran}px;height:${ukuran}px;opacity:0`;
  const sayap = "M85 100 C60 55 30 40 5 45 C20 58 18 68 30 72 C24 80 34 88 46 88 C46 100 64 112 88 118Z";
  burung.innerHTML = `<svg viewBox="0 0 200 200" width="100%" height="100%" style="overflow:visible;filter:drop-shadow(0 10px 12px rgba(80,0,20,.35))">
    <g class="kiri" style="transform-origin:88px 108px"><path d="${sayap}" fill="#e8526c"/></g>
    <g transform="translate(200 0) scale(-1 1)"><g class="kanan" style="transform-origin:88px 108px"><path d="${sayap}" fill="#e8526c"/></g></g>
    <path d="M85 140 L70 178 L100 162 L130 178 L115 140Z" fill="#c0123c"/>
    <ellipse cx="100" cy="118" rx="32" ry="38" fill="#f9687f"/>
    <ellipse cx="100" cy="130" rx="20" ry="23" fill="#ffd3da"/>
    <circle cx="100" cy="78" r="26" fill="#f9687f"/>
    <circle cx="90" cy="73" r="5" fill="#2b1015"/><circle cx="110" cy="73" r="5" fill="#2b1015"/>
    <circle cx="92" cy="71" r="1.8" fill="#fff"/><circle cx="112" cy="71" r="1.8" fill="#fff"/>
    <path d="M92 83 L108 83 L100 96Z" fill="#ffb02e"/>
  </svg>`;
  lapis.appendChild(burung);

  const lipat = envelope.animate([
    { transform: "scale(1) rotate(0)", opacity: 1 },
    { transform: "scale(.85) rotate(-5deg)", offset: 0.25 },
    { transform: "scale(.7) rotate(5deg)", offset: 0.5 },
    { transform: "scale(.25) rotate(0)", opacity: 0 }
  ], { duration: 1600, easing: "ease-in-out", fill: "forwards" });

  await tunggu(burung.animate([
    { transform: "scale(.2)", opacity: 0, filter: "brightness(3)" },
    { transform: "scale(.6)", opacity: 0.5, filter: "brightness(2)", offset: 0.6 },
    { transform: "scale(1)", opacity: 1, filter: "brightness(1)" }
  ], { duration: 1800, delay: 500, fill: "both" }));

  const kepak = [...burung.querySelectorAll(".kiri, .kanan")].map((s) =>
    s.animate(
      [{ transform: "rotate(28deg)" }, { transform: "rotate(-38deg) scaleY(.7)" }],
      { duration: 170, iterations: Infinity, direction: "alternate", easing: "ease-in-out" }
    )
  );

  const dx = innerWidth / 2 - cx, dy = innerHeight / 2 - cy;
  const besar = Math.min(innerWidth, innerHeight) * 1.1 / ukuran;
  const pose = (x, y, s, rot = 0) => `translate(${x}px,${y}px) scale(${s}) rotate(${rot}deg)`;

  await tunggu(burung.animate([
    { transform: pose(0, 0, 1) },
    { transform: pose(-innerWidth * 0.22, -60, 0.7, -15), offset: 0.3 },
    { transform: pose(innerWidth * 0.18, -90, 0.45, 15), offset: 0.6 },
    { transform: pose(dx, dy, besar) }
  ], { duration: 2200, easing: "cubic-bezier(.55,0,.9,.5)", fill: "forwards" }));

  kepak.forEach((a) => a.pause());
  const px = innerWidth / 2, py = innerHeight / 2;

  for (let i = 0; i < 22; i++) {
    const bulu = document.createElement("i");
    bulu.style.cssText = `position:absolute;left:${px}px;top:${py}px;width:10px;height:24px;border-radius:50%;background:${i % 2 ? "#f9687f" : "#ffd3da"}`;
    lapis.appendChild(bulu);
    const a = Math.random() * Math.PI * 2, j = 100 + Math.random() * 250;
    bulu.animate([
      { transform: "none", opacity: 1 },
      { transform: pose(Math.cos(a) * j, Math.sin(a) * j, 1, 200), opacity: 1, offset: 0.4 },
      { transform: pose(Math.cos(a) * j, Math.sin(a) * j + 220, 1, 400), opacity: 0 }
    ], { duration: 1500, fill: "forwards", easing: "ease-out" });
  }

  await tunggu(burung.animate([
    { transform: pose(dx, dy, besar) },
    { transform: `translate(${dx}px,${dy}px) scale(${besar * 1.18},${besar * 0.82})`, offset: 0.12 },
    { transform: pose(dx, dy, besar), offset: 0.45, opacity: 1 },
    { transform: pose(dx, dy + innerHeight, besar, 25), opacity: 0 }
  ], { duration: 1500, easing: "ease-in", fill: "forwards" }));

  await tunggu(lapis.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
  lapis.remove();
  lipat.cancel();
  hilangkanAmplopMemudar();
}

