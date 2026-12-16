/* ==========================================================================
   MY SWEETIE — Monochrome SVG Icons, Talent Data & UI Renderers
   Zero emojis / emoticons: uses clean 1.5px stroke monochrome SVG icons.
   ========================================================================== */

(function (global) {
  function getPrefix() {
    const p = window.location.pathname.replace(/\\/g, "/").toLowerCase();
    return p.includes("/pages/") ? "../" : "./";
  }

  function assetUrl(rel) {
    return getPrefix() + rel.replace(/^\.\//, "");
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRp(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  // Monochrome Line-Art SVG Icon Library (1.5px stroke)
  function icon(name, cls = "icon") {
    const paths = {
      logo: '<path d="M12 20.5s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10.5c0 5.4-7 10-7 10z"/><circle cx="12" cy="10.5" r="1.5"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
      arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
      shield: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z"/><path d="m9.5 12 1.8 1.8 3.5-3.6"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      star: '<polygon points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3"/>',
      mapPin: '<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
      calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
      check: '<path d="m5 12 4.5 4.5L19 7"/>',
      wallet: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 12h6"/><circle cx="16.5" cy="12" r="1"/>',
      user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      sparkles: '<path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m6 6 2.5 2.5"/><path d="m15.5 15.5 2.5 2.5"/><path d="m18 6-2.5 2.5"/><path d="m8.5 15.5-2.5 2.5"/>',
      bookOpen: '<path d="M2 5a2 2 0 0 1 2-2h6v17H4a2 2 0 0 1-2-2V5z"/><path d="M22 5a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 0 2-2V5z"/>',
      menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
    };
    const inner = paths[name] || paths.check;
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  // Exact 6 Talent Profiles with Paraphrased Descriptions
  const TALENTS = [
    {
      id: "soffie",
      nama: "Soffie",
      umur: 21,
      zodiak: "Cancer",
      hobi: ["Gaming", "Travelling", "Melukis"],
      foto: "assets/images/talent/soffiee.jpeg",
      focusPos: "center 32%",
      tarif: 85000,
      rating: "4.9",
      kota: "Jakarta Selatan",
      tagline: "Creative Gamer & Art-Date Companion",
      bio: "Pribadi yang hangat, imajinatif, dan penuh empati khas Cancer. Di waktu luang, Soffie menikmati sesi bermain game santai, mengunjungi destinasi baru saat travelling, serta menuangkan ide lewat melukis. Teman yang pas untuk arcade date, galeri seni, maupun ngopi sore dengan obrolan yang mengalir."
    },
    {
      id: "viana",
      nama: "Viana",
      umur: 20,
      zodiak: "Taurus",
      hobi: ["Memasak", "Berkebun"],
      foto: "assets/images/talent/vianaa.jpeg",
      focusPos: "center 52%",
      tarif: 75000,
      rating: "4.8",
      kota: "Bandung / Jakarta",
      tagline: "Calm & Cozy Healing Companion",
      bio: "Tenang, sabar, dan membawa suasana nyaman seperti karakter Taurus. Viana memiliki ketertarikan besar pada dunia memasak hidangan rumahan serta merawat tanaman hias. Ideal untuk menemani kunjungan taman kota, kelas memasak, atau perbincangan hangat yang menenangkan pikiran."
    },
    {
      id: "catherine",
      nama: "Catherine",
      umur: 24,
      zodiak: "Aries",
      hobi: ["Traveling", "Membaca", "Menulis"],
      foto: "assets/images/talent/catherinee.jpeg",
      focusPos: "62% 45%",
      tarif: 120000,
      rating: "4.9",
      kota: "Jakarta Pusat",
      tagline: "Smart Storyteller & Event Partner",
      bio: "Dewasa, komunikatif, dan percaya diri dengan pembawaan elegan khas Aries. Catherine gemar menjelajahi tempat baru, tenggelam dalam buku pilihan, dan merangkai cerita lewat menulis. Sangat tepat menjadi partner acara formal, kondangan, makan malam, atau diskusi santai di kafe buku."
    },
    {
      id: "livia",
      nama: "Livia",
      umur: 24,
      zodiak: "Libra",
      hobi: ["Debat", "Kuliner", "Hiking", "Renang"],
      foto: "assets/images/talent/liviaa.jpeg",
      focusPos: "center 48%",
      tarif: 110000,
      rating: "5.0",
      kota: "Jakarta Barat",
      tagline: "Witty Thinker & Active Foodie",
      bio: "Cerdas, seimbang, dan penuh rasa ingin tahu seperti ciri khas Libra. Livia menyukai diskusi tajam maupun debat ringan seputar film dan gagasan menarik, lalu melanjutkannya dengan eksplorasi kuliner atau aktivitas fisik seperti hiking dan renang. Percakapan bersamanya selalu hidup dan berkesan."
    },
    {
      id: "arana",
      nama: "Arana",
      umur: 20,
      zodiak: "Pisces",
      hobi: ["Traveling", "Kuliner", "Hiking"],
      foto: "assets/images/talent/arana-portrait.jpeg",
      focusPos: "center 38%",
      tarif: 80000,
      rating: "4.8",
      kota: "Bogor / Jakarta",
      tagline: "Cheerful Explorer & Culinary Buddy",
      bio: "Ceria, ramah, dan berjiwa petualang dengan kepekaan khas Pisces. Arana selalu bersemangat mencoba ragam kuliner lokal, menelusuri rute alam ringan saat hiking, dan menikmati perjalanan baru. Pilihan tepat bagi kamu yang menginginkan suasana akhir pekan yang aktif dan menyenangkan."
    },
    {
      id: "ciara",
      nama: "Ciara",
      umur: 21,
      zodiak: "Gemini",
      hobi: ["Memasak", "Renang", "Kuliner"],
      foto: "assets/images/talent/ciaraa.jpg.jpeg",
      focusPos: "46% 32%",
      tarif: 90000,
      rating: "4.9",
      kota: "Tangerang / Jakarta",
      tagline: "Warm Conversationalist & Food Enthusiast",
      bio: "Adaptif, ramah, dan mudah mencairkan suasana seperti energi positif Gemini. Ciara senang bereksperimen dengan resep masakan, menjaga kebugaran lewat renang, serta mencicipi tempat kuliner unik. Membantu setiap pertemuan terasa akrab, ringan, dan bebas dari rasa canggung."
    }
  ];

  function renderHeader(activeKey) {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const p = getPrefix();
    mount.innerHTML = `
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a href="${p}index.html" class="brand-mark">
            <span class="brand-icon-box">${icon("logo", "icon")}</span>
            <span>My Sweetie</span>
          </a>

          <button type="button" class="nav-toggle" aria-label="Menu" onclick="document.getElementById('site-header').classList.toggle('menu-open')">
            ${icon("menu", "icon")}
          </button>

          <nav class="nav-center">
            <a href="${p}index.html" class="nav-item ${activeKey === 'home' ? 'active' : ''}">Home</a>
            <a href="${p}pages/about.html" class="nav-item ${activeKey === 'about' ? 'active' : ''}">About</a>
            <a href="${p}pages/talent.html" class="nav-item ${activeKey === 'talent' ? 'active' : ''}">Talent</a>
            <a href="${p}pages/join-us.html" class="nav-item ${activeKey === 'join-us' ? 'active' : ''}">Join Us</a>
          </nav>

          <div class="nav-right">
            <a href="${p}pages/member.html" class="btn ${activeKey === 'member' ? 'btn-primary' : 'btn-outline'} btn-sm">
              ${icon("user", "icon icon-sm")}
              <span>Member</span>
            </a>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const p = getPrefix();
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div>
              <a href="${p}index.html" class="brand-mark" style="margin-bottom:12px;">
                <span class="brand-icon-box">${icon("logo", "icon")}</span>
                <span>My Sweetie</span>
              </a>
              <p style="font-size:0.9rem; color:var(--text-muted); max-width:340px; margin-top:10px;">
                Platform layanan pendamping sosial profesional di ruang publik. Terkurasi, transparan, dan mengutamakan etika serta privasi.
              </p>
            </div>
            <div>
              <h4 style="font-size:0.86rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-muted); margin-bottom:12px;">Halaman Utama</h4>
              <div class="footer-nav">
                <a href="${p}index.html">Home</a>
                <a href="${p}pages/about.html">About Us</a>
                <a href="${p}pages/talent.html">Talent Showcase</a>
                <a href="${p}pages/join-us.html">Join Us</a>
                <a href="${p}pages/member.html">Member</a>
              </div>
            </div>
            <div>
              <h4 style="font-size:0.86rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-muted); margin-bottom:12px;">Informasi</h4>
              <div class="footer-nav">
                <span>Jakarta &amp; Sekitarnya, Indonesia</span>
                <span>halo@mysweetie.id</span>
                <span>Senin - Minggu, 09.00 - 21.00 WIB</span>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; 2026 My Sweetie Indonesia. Seluruh hak cipta dilindungi.</span>
            <span>Standar Etika &amp; Privasi Ruang Publik</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderTalentCard(t) {
    const p = getPrefix();
    const detailHref = `${p}pages/talent-detail.html?id=${encodeURIComponent(t.id)}`;
    const hobbies = (t.hobi || []).map(h => `<span class="hobby-pill">${esc(h)}</span>`).join("");

    return `
      <article class="talent-card">
        <a href="${detailHref}" onclick="localStorage.setItem('ms_minimal_talent','${esc(t.id)}')" class="talent-thumb">
          <img src="${assetUrl(t.foto)}" alt="Foto ${esc(t.nama)}" style="object-position:${esc(t.focusPos)};">
        </a>
        <div class="talent-title-row">
          <h3>${esc(t.nama)}</h3>
          <span class="talent-age-tag">${t.umur} Tahun</span>
        </div>
        <div class="talent-meta-row">
          <span class="meta-inline">${icon("sparkles", "icon icon-sm")} ${esc(t.zodiak)}</span>
          <span class="meta-inline">${icon("mapPin", "icon icon-sm")} ${esc(t.kota)}</span>
          <span class="meta-inline">${icon("star", "icon icon-sm")} ${esc(t.rating)}</span>
        </div>
        <p class="talent-bio">${esc(t.bio)}</p>
        <div class="hobby-list">${hobbies}</div>
        <div class="talent-footer">
          <div class="talent-rate">${formatRp(t.tarif)} <span>/ jam</span></div>
          <a href="${detailHref}" onclick="localStorage.setItem('ms_minimal_talent','${esc(t.id)}')" class="link-arrow">
            <span>Lihat Profil</span>
            ${icon("arrowRight", "icon icon-sm")}
          </a>
        </div>
      </article>
    `;
  }

  global.MySweetie = {
    TALENTS,
    icon,
    esc,
    assetUrl,
    formatRp,
    renderHeader,
    renderFooter,
    renderTalentCard
  };
})(window);
