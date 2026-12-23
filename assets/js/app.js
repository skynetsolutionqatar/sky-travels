(() => {
  'use strict';

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => SITE.currency + n.toLocaleString(SITE.locale);
  const photo = (key, w) => `https://images.unsplash.com/photo-${PH[key]}?auto=format&fit=crop&w=${w}&q=75`;
  const img = (key, alt, sizes = '(max-width: 680px) 100vw, 33vw', eager = false) =>
    `<img src="${photo(key, 900)}" srcset="${[480, 900, 1400, 2000].map((w) => `${photo(key, w)} ${w}w`).join(', ')}" sizes="${sizes}" alt="${esc(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
  const vid = (id, kind) => kind === 'thumb' ? `https://assets.mixkit.co/videos/${id}/${id}-thumb-360-0.jpg` : `https://assets.mixkit.co/videos/${id}/${id}-720.mp4`;
  const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const niceDate = (iso) => new Date(iso + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const today = isoDate(new Date());
  const inFrame = window.self !== window.top;
  const destById = (id) => DESTINATIONS.find((d) => d.id === id);
  const pkgById = (id) => PACKAGES.find((p) => p.id === id);
  const length = (x) => (x.nights ? `${x.days} days / ${x.nights} night${x.nights > 1 ? 's' : ''}` : 'Day trip');
  const destPrice = (d) => ({ qa: 250, in: 250, int: 650 })[d.region] * d.days;

  const ICONS = {
    arrow: 'M5 12h14M13 6l6 6-6 6', left: 'M19 12H5M11 6l-6 6 6 6', down: 'M6 9l6 6 6-6',
    pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    cal: 'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 7M18 15c3 .5 4 2.5 4 6',
    compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z', wallet: 'M3 7h16a2 2 0 0 1 2 2v10H3zM3 7l13-3v3M16 14h2',
    plane: 'M2 14l8-2 4-8 2 1-2 7 6 1v2l-6 1-1 5-2 1-1-6-8-1z', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
    sliders: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 4v6M10 14v6', tag: 'M3 12V4h8l10 10-8 8zM7.5 8.5h.01',
    chat: 'M4 5h16v11H9l-5 4zM8 10h8', layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', check: 'M5 12l5 5L20 6', cross: 'M6 6l12 12M18 6L6 18',
    menu: 'M4 7h16M4 12h16M4 17h10', phone: 'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
    mail: 'M3 6h18v12H3zM3 7l9 7 9-7', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', play: 'M8 5l11 7-11 7z', pause: 'M8 5h3v14H8zM14 5h3v14h-3z'
  };
  const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
  const logo = () => `<a class="logo" href="#/" aria-label="${SITE.name} home"><span class="mark"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l3.6 13L16 29l-3.6-13z"/><path d="M3 16l13-2.2L29 16l-13 2.2z" opacity=".5"/></svg></span><span>Skytravel<small>Qatar</small></span></a>`;

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3800);
  }

  /* ---------- chrome: nav, drawer, footer ---------- */
  const NAV = [
    ['Home', '#/'],
    ['Destinations', '#/destinations', ['doha', 'inland', 'souq', 'pearl', 'dubai', 'bali', 'switzerland', 'turkey'].map((id) => [destById(id).name, `#/destination/${id}`]), true],
    ['Tour Packages', '#/packages', PACKAGES.map((p) => [p.name, `#/package/${p.id}`]), true],
    ['International Tours', '#/international'],
    ['Qatar Tours', '#/domestic'],
    ['Experiences', '#/experiences', EXPERIENCES.slice(0, 6).map((e) => [e[0], '#/experiences'])],
    ['About Us', '#/about'],
    ['Contact', '#/contact']
  ];

  function buildChrome() {
    $('#header').innerHTML = `<nav class="nav" aria-label="Main">${logo()}
      <ul class="menu">${NAV.map(([label, href, kids, wide]) => `<li><a href="${href}">${label}${kids ? icon('down') : ''}</a>${kids ? `<div class="drop${wide ? ' wide' : ''}">${kids.map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</div>` : ''}</li>`).join('')}</ul>
      <div class="nav-end">
        <select class="lang" aria-label="Language"><option value="en">EN</option><option value="ar">العربية</option></select>
        <button class="signin" data-signin>${icon('user')}Sign In</button>
        <button class="btn pop sm" data-enquire>Book Your Trip</button>
        <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">${icon('menu')}</button>
      </div></nav>`;

    $('#drawer').innerHTML = `<div class="drawer-top">${logo()}<button class="close" style="position:static" data-drawer-close aria-label="Close menu">${icon('cross')}</button></div>
      <nav>${NAV.map(([l, h]) => `<a href="${h}">${l}${icon('arrow')}</a>`).join('')}</nav>
      <button class="btn block" data-enquire>Book Your Trip</button>
      <button class="btn line block" data-signin>Sign In</button>`;

    $('#footer').innerHTML = `<div class="wrap">
      <div class="foot-grid">
        <div>${logo()}<p>${SITE.tagline}<br>Your travel partner in Qatar: local tours, international holidays, honeymoons, family vacations, group tours, hotels, flight assistance and tailor-made journeys.</p>
          <form class="foot-news" data-form="news" novalidate><input type="email" name="email" required placeholder="Your email" aria-label="Email for newsletter"><button class="btn pop sm">Subscribe</button></form></div>
        <div><h4>Quick links</h4><ul>${NAV.slice(0, 1).concat(NAV.slice(3)).map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}<li><a href="#/design-system">Themes &amp; design system</a></li></ul></div>
        <div><h4>Destinations</h4><ul>${['doha', 'inland', 'dubai', 'turkey', 'switzerland', 'bali', 'kerala'].map((i) => `<li><a href="#/destination/${i}">${destById(i).name}</a></li>`).join('')}</ul></div>
        <div><h4>Packages &amp; services</h4><ul>${['family', 'honeymoon', 'luxury', 'group', 'corporate'].map((i) => `<li><a href="#/package/${i}">${pkgById(i).name}</a></li>`).join('')}<li><a href="#/contact">Hotel bookings</a></li><li><a href="#/contact">Flight assistance</a></li></ul></div>
        <div><h4>Contact</h4><ul><li>${esc(SITE.address)}</li><li><a href="tel:${SITE.phone.replace(/\s/g, '')}">${esc(SITE.phone)}</a></li><li><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>${SITE.social.map(([n, u]) => `<li><a href="${u}" data-social>${n}</a></li>`).join('')}</ul></div>
      </div>
      <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${SITE.name}. Demonstration site: prices, offers, reviews and contact details are sample content.</span>
        <nav aria-label="Legal"><a href="#/legal/privacy">Privacy Policy</a><a href="#/legal/terms">Terms &amp; Conditions</a><a href="#/legal/cancellation">Cancellation Policy</a><a href="#/legal/credits">Photo credits</a></nav></div>
    </div>`;

    const fab = $('#fab');
    fab.href = `https://wa.me/${SITE.whatsapp}`;
    fab.innerHTML = icon('chat');
  }

  function setDrawer(open) {
    const d = $('#drawer');
    d.classList.toggle('open', open);
    d.inert = !open;
    $('#scrim').classList.toggle('open', open);
    $('.burger').setAttribute('aria-expanded', open);
    document.body.classList.toggle('locked', open);
    if (open) $('[data-drawer-close]', d).focus();
  }

  /* ---------- shared blocks ---------- */
  const head = (eyebrow, title, text = '', extra = '') => `<div class="head" data-reveal><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>${extra}</div>`;
  const more = (href, label) => `<a class="btn line" href="${href}">${label}${icon('arrow')}</a>`;
  const pageHero = (key, eyebrow, title, text, crumb) => `<section class="page-hero">${img(key, '', '100vw', true)}<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><span>/</span><span>${crumb}</span></nav><span class="eyebrow">${eyebrow}</span><h1>${title}</h1>${text ? `<p>${text}</p>` : ''}</div></section>`;

  const destTile = (d, heading = 'h3') => `<a class="tile" href="#/destination/${d.id}" data-reveal data-region="${d.region}">${img(d.id, `${d.name}, ${d.country}`, '(max-width: 600px) 100vw, 50vw')}
    <div class="tile-body"><span class="country">${d.country}</span><${heading}>${d.name}</${heading}><p>${d.desc}</p><div class="meta"><span>${length(d)}</span><span class="go">Explore Destination ${icon('arrow')}</span></div></div></a>`;

  const pkgCard = (p) => `<article class="card" data-reveal>
    <a class="card-media" href="#/package/${p.id}" tabindex="-1" aria-hidden="true">${img(p.img, '')}<span class="chip glass-box">${length(p)}</span></a>
    <div class="card-body"><span class="tag" style="align-self:flex-start">${p.name}</span><h3>${p.title}</h3><span class="where">${icon('pin')}${p.dest}${p.dest === p.country ? '' : ', ' + p.country}</span>
      <ul class="ticks">${p.highlights.map((h) => `<li>${icon('check')}${h}</li>`).join('')}</ul>
      <div class="price-row"><small>Starting from, per person · sample price</small><span class="price">${money(p.price)}</span></div>
      <div class="card-actions"><a class="btn line sm" href="#/package/${p.id}">View Details</a><button class="btn sm" data-enquire="${p.id}">Enquire Now</button></div></div></article>`;

  const expTiles = () => `<div class="mosaic fives">${EXPERIENCES.map(([n, key, line, to]) => `<a class="tile" data-reveal href="${to ? '#/destination/' + to : '#/contact'}">${img(key, n, '(max-width: 600px) 100vw, 50vw')}<div class="tile-body"><h3>${n}</h3><p>${line}</p></div></a>`).join('')}</div>`;

  const whySection = () => `<section class="section tinted"><div class="wrap">${head('Why choose us', 'Planned with <em>care</em>, supported throughout')}
    <div class="grid g3">${WHY.map(([ic, t, d]) => `<div class="icard" data-reveal><div class="badge">${icon(ic)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`;

  const processSection = () => `<section class="section"><div class="wrap">${head('How it works', 'Four steps to <em>take-off</em>')}
    <ol class="steps" data-steps>${[['Choose Your Destination', 'Browse places and packages, or tell us the feeling you are after.'], ['Customize Your Package', 'We shape hotels, pace and activities, then send an itemised quote.'], ['Confirm Your Booking', 'Approve the plan and pay securely. We handle every reservation.'], ['Enjoy Your Journey', 'Travel with your documents ready and a named contact on call.']]
      .map(([t, d], i) => `<li data-reveal><div class="num">0${i + 1}</div><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div></section>`;

  const gallerySection = (items, filters) => `<section class="section"><div class="wrap">${head('Travel gallery', 'Moments worth <em>travelling for</em>')}
    ${filters ? `<div class="filters" role="group" aria-label="Filter gallery">${['All', ...new Set(GALLERY.map((g) => g[1]))].map((c, i) => `<button class="filter" data-gfilter="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div>` : ''}
    <div class="masonry">${items.map(([key, cat, cap]) => `<button class="shot" data-shot="${key}" data-cat="${cat}" data-cap="${esc(cap)}" data-reveal>${img(key, cap, '(max-width: 600px) 100vw, 25vw')}<span>${cap}</span></button>`).join('')}</div></div></section>`;

  const videoSection = () => `<section class="section dark"><div class="wrap">${head('Video experience', 'Feel the Journey <em>Before You Travel.</em>', 'Short films from coast, summit and desert. Press play, or pick another below.')}
    <div class="player" data-reveal><video muted loop playsinline preload="none" poster="${vid(VIDEOS[0][0], 'thumb')}" src="${vid(VIDEOS[0][0])}"></video>
      <div class="player-ui glass-box"><button data-play aria-label="Play video">${icon('play')}</button><div><h4 data-vtitle>${VIDEOS[0][1]}</h4><small data-vcat>${VIDEOS[0][2]}</small></div><div class="progress" aria-hidden="true"><i></i></div></div></div>
    <div class="thumbs">${VIDEOS.map(([id, t, c], i) => `<button class="thumb" data-video="${id}" data-title="${t}" data-cat="${c}" aria-pressed="${!i}"><img src="${vid(id, 'thumb')}" alt="" loading="lazy"><span>${t}</span></button>`).join('')}</div></div></section>`;

  const testimonialSection = () => `<section class="section tinted"><div class="wrap">${head('Testimonials', 'Stories from the <em>road</em>', 'Sample reviews for demonstration. Replace them with feedback from your own travellers.',
    `<div class="arrows"><button data-slide="-1" aria-label="Previous testimonials">${icon('left')}</button><button data-slide="1" aria-label="Next testimonials">${icon('arrow')}</button></div>`)}
    <div class="rail" tabindex="0" role="region" aria-label="Sample testimonials">${TESTIMONIALS.map(([n, d, p, q, r]) => `<figure class="quote"><span class="stars" role="img" aria-label="${r} out of 5 stars">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</span><blockquote>“${q}”</blockquote><figcaption class="who"><span class="avatar" aria-hidden="true">${n.slice(-1)}</span><span><b>${n}</b><br><span class="muted">${d} · ${p}</span></span><span class="tag" style="margin-left:auto">Sample</span></figcaption></figure>`).join('')}</div></div></section>`;

  const offerSection = () => `<section class="section"><div class="wrap">${head('Special offers', 'Reasons to go <em>now</em>', 'All offers shown are demonstration content.')}
    <div class="offers">${OFFERS.map(([k, t, d, key, p]) => `<article class="offer" data-reveal>${img(key, '')}<div><span class="kind">${k} · Demo</span><h3>${t}</h3><p>${d}</p><button class="link" data-enquire="${p}">Claim this offer ${icon('arrow')}</button></div></article>`).join('')}</div></div></section>`;

  const newsSection = () => `<section class="section" style="padding-top:0"><div class="wrap"><div class="news" data-reveal><h2>Get Inspired for Your Next Journey.</h2><p>Destination ideas, seasonal timing tips and new packages, about once a month.</p>
    <form data-form="news" novalidate><input type="email" name="email" required placeholder="Enter your email address" aria-label="Email address"><button class="btn pop">Subscribe</button></form><span class="note" style="color:rgb(255 255 255 / .6)">Unsubscribe whenever you like.</span></div></div></section>`;

  const intlBand = (stack = true) => `<section class="band"><img src="${photo('switzerland', 2000)}" alt="" loading="lazy" data-parallax><div class="wrap band-split">
    <div data-reveal><span class="eyebrow">International tours</span><h2>The world, <em>thoughtfully arranged</em></h2><p>Alpine railways, island resorts and old-city lanes, with visa guidance, flights and stays coordinated for you.</p>${more('#/packages', 'Explore Packages').replace('btn line', 'btn pop')}</div>
    ${stack ? `<div class="stack">${['switzerland', 'france', 'turkey'].map((i) => destTile(destById(i))).join('')}</div>` : ''}</div></section>`;

  const domBand = (stack = true) => `<section class="band flip domestic"><img src="${photo('inland', 2000)}" alt="" loading="lazy" data-parallax><div class="wrap">
    <div data-reveal><span class="eyebrow">Qatar tours</span><h2>Qatar, from <em>souq to sea</em></h2><p>Dune drives to the Inland Sea, evenings in Souq Waqif, dhow cruises and heritage sites: the best of home, planned locally.</p>${more('#/packages', 'Explore Packages').replace('btn line', 'btn pop')}</div>
    ${stack ? `<div class="stack">${['doha', 'souq', 'inland', 'katara'].map((i) => destTile(destById(i))).join('')}</div>` : ''}</div></section>`;

  /* ---------- search ---------- */
  const trip = { dest: '', from: 'Doha', depart: '', ret: '', adults: 2, children: 0, type: '', budget: '' };
  const BUDGETS = [['', 'Any budget', 0, Infinity], ['a', `Under ${money(1500)}`, 0, 1500], ['b', `${money(1500)} – ${money(4000)}`, 1500, 4000], ['c', `${money(4000)} – ${money(8000)}`, 4000, 8000], ['d', `${money(8000)} and above`, 8000, Infinity]];
  const TYPES = [['', 'Any type'], ...PACKAGES.map((p) => [p.type, p.type === 'Custom' ? 'Customized' : p.type])];
  const LIST_FIELDS = {
    dest: ['Destination', 'pin', () => [['', 'Anywhere'], ...DESTINATIONS.map((d) => [d.name, d.name]), ['Makkah', 'Makkah']]],
    from: ['Departure from', 'plane', () => [['', 'Select city'], ...['Doha', 'Dubai', 'Muscat', 'Kuwait City', 'Riyadh', 'Kochi', 'Kozhikode', 'Mumbai', 'Manila'].map((c) => [c, c])]],
    type: ['Travel type', 'compass', () => TYPES],
    budget: ['Budget per person', 'wallet', () => BUDGETS]
  };
  const travellers = () => `${trip.adults} adult${trip.adults > 1 ? 's' : ''}${trip.children ? `, ${trip.children} child${trip.children > 1 ? 'ren' : ''}` : ''}`;

  function fieldValue(k) {
    if (k === 'depart' || k === 'ret') return trip[k] ? niceDate(trip[k]) : 'Add date';
    if (k === 'adults') return String(trip.adults);
    if (k === 'children') return String(trip.children);
    const hit = LIST_FIELDS[k][2]().find((o) => o[0] === trip[k]);
    return hit ? hit[1] : trip[k];
  }
  const field = (k, label, ic) => `<div class="field" data-field="${k}"><button type="button" class="control" aria-haspopup="true" aria-expanded="false">${icon(ic)}<span><small>${label}</small><b>${esc(fieldValue(k))}</b></span></button><div class="pop-panel" hidden></div></div>`;
  const searchPanel = (cls) => `<form class="search ${cls}" data-search aria-label="Search trips"><div class="search-grid">
    ${field('dest', LIST_FIELDS.dest[0], 'pin')}${field('from', LIST_FIELDS.from[0], 'plane')}${field('depart', 'Travel date', 'cal')}${field('ret', 'Return date', 'cal')}
    ${field('adults', 'Adults', 'user')}${field('children', 'Children', 'users')}${field('type', LIST_FIELDS.type[0], 'compass')}${field('budget', LIST_FIELDS.budget[0], 'wallet')}
    </div><div class="search-foot"><span class="note">Tell us as much or as little as you like.</span><button class="btn pop">${icon('search')}Search Trips</button></div></form>`;

  let calMonth;
  function calendar(k) {
    const min = k === 'ret' && trip.depart ? trip.depart : today;
    const y = calMonth.getFullYear(), m = calMonth.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7;
    const count = new Date(y, m + 1, 0).getDate();
    let cells = '<i></i>'.repeat(lead);
    for (let d = 1; d <= count; d++) {
      const iso = isoDate(new Date(y, m, d));
      const cls = iso === trip.depart || iso === trip.ret ? 'sel' : trip.depart && trip.ret && iso > trip.depart && iso < trip.ret ? 'range' : '';
      cells += `<button type="button" class="${cls}" data-day="${iso}"${iso < min ? ' disabled' : ''} aria-label="${niceDate(iso)}">${d}</button>`;
    }
    return `<div class="cal"><header><button type="button" data-month="-1" aria-label="Previous month"${isoDate(new Date(y, m, 0)) < today ? ' disabled' : ''}>‹</button><span aria-live="polite">${calMonth.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</span><button type="button" data-month="1" aria-label="Next month">›</button></header>
      <div class="cal-grid">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<span>${d}</span>`).join('')}${cells}</div></div>`;
  }

  function panelHTML(k) {
    if (k === 'depart' || k === 'ret') return calendar(k);
    if (k === 'adults' || k === 'children') {
      const min = k === 'adults' ? 1 : 0;
      return `<div class="stepper"><span>${k === 'adults' ? 'Age 12+' : 'Under 12'}</span><div><button type="button" data-step="-1" aria-label="Fewer ${k}"${trip[k] <= min ? ' disabled' : ''}>−</button><output>${trip[k]}</output><button type="button" data-step="1" aria-label="More ${k}"${trip[k] >= 20 ? ' disabled' : ''}>+</button></div></div>`;
    }
    return `<div role="listbox" aria-label="${LIST_FIELDS[k][0]}">${LIST_FIELDS[k][2]().map(([v, l]) => `<button type="button" role="option" class="opt" data-value="${esc(v)}" aria-selected="${trip[k] === v}">${l}</button>`).join('')}</div>`;
  }

  function closeFields(except) {
    $$('.field').forEach((f) => {
      if (f === except) return;
      $('.pop-panel', f).hidden = true;
      $('.control', f).setAttribute('aria-expanded', 'false');
    });
  }
  const syncFields = () => $$('.field').forEach((f) => { $('b', f).textContent = fieldValue(f.dataset.field); });

  function onFieldClick(e, f) {
    const k = f.dataset.field, panel = $('.pop-panel', f), control = $('.control', f);
    const t = e.target.closest('button');
    if (!t) return;
    if (t === control) {
      const open = panel.hidden;
      closeFields(f);
      if (open && (k === 'depart' || k === 'ret')) {
        const base = new Date((trip[k] || trip.depart || today) + 'T00:00');
        calMonth = new Date(base.getFullYear(), base.getMonth(), 1);
      }
      if (open) panel.innerHTML = panelHTML(k);
      panel.hidden = !open;
      control.setAttribute('aria-expanded', open);
      if (open) {
        const box = control.getBoundingClientRect(), need = panel.offsetHeight + 12;
        panel.classList.toggle('up', box.bottom + need > innerHeight && box.top > need);
      }
      if (open) ($('[aria-selected="true"]', panel) || $('button:not(:disabled)', panel))?.focus({ preventScroll: true });
      return;
    }
    let done = false;
    if (t.dataset.value !== undefined) { trip[k] = t.dataset.value; done = true; }
    else if (t.dataset.day) {
      trip[k] = t.dataset.day;
      if (trip.ret && trip.depart && trip.ret < trip.depart) trip[k === 'depart' ? 'ret' : 'depart'] = '';
      done = true;
    } else if (t.dataset.month) { calMonth.setMonth(calMonth.getMonth() + Number(t.dataset.month)); panel.innerHTML = panelHTML(k); }
    else if (t.dataset.step) { trip[k] += Number(t.dataset.step); panel.innerHTML = panelHTML(k); $(`[data-step="${t.dataset.step}"]:not(:disabled)`, panel)?.focus(); }
    syncFields();
    if (done) { closeFields(); control.focus({ preventScroll: true }); }
  }

  /* ---------- pages ---------- */
  const HERO = [['doha', 'Doha'], ['inland', 'Inland Sea'], ['switzerland', 'Swiss Alps'], ['turkey', 'Cappadocia'], ['pearl', 'The Pearl'], ['france', 'Paris']];

  function home() {
    return `<section class="hero">
      <div class="slides">${HERO.map(([k, n], i) => i ? `<img data-src="${photo(k, 2000)}" alt="${n}">` : `<img class="on" src="${photo(k, 2000)}" alt="${n}" fetchpriority="high">`).join('')}</div>
      <a class="float-label a glass-box" href="#/destination/souq">${icon('pin')}Souq Waqif, Doha</a><a class="float-label b glass-box" href="#/destination/pearl">${icon('pin')}The Pearl, Qatar</a>
      <div class="wrap">
        <div class="hero-main"><div>
          <span class="eyebrow rise">${SITE.tagline}</span>
          <h1 class="rise">Your Journey Begins <em>With Us.</em></h1>
          <p class="rise">Discover extraordinary destinations, unforgettable experiences and thoughtfully planned journeys around the world.</p>
          <div class="actions rise"><a class="btn pop" href="#/destinations">Explore Destinations</a><a class="btn glass" href="#/packages">Discover Tour Packages</a></div>
          <div class="dots" role="group" aria-label="Choose hero photograph">${HERO.map(([, n], i) => `<button data-hero="${i}" aria-label="${n}" aria-current="${!i}"></button>`).join('')}</div>
        </div>
        <a class="pop-card glass-box" href="#/package/weekend">${img('camel', 'Camel walk in the Qatar desert', '280px')}<small>Popular trip</small><h4>Inland Sea</h4><div class="row"><span>2 days / 1 night</span><b>${money(pkgById('weekend').price)}</b></div><small>Starting price per person · illustrative sample</small></a></div>
        ${searchPanel('glass-box')}
        <div class="scroll-cue" aria-hidden="true"><span>Scroll<i></i></span></div>
      </div></section>
      <section class="section"><div class="wrap">${head('Destinations', 'Explore the World <em>With Us.</em>', 'From the dunes at home to Alpine passes abroad, start with a place that calls you.', more('#/destinations', `All ${DESTINATIONS.length} destinations`))}
        <div class="mosaic">${['doha', 'inland', 'souq', 'turkey', 'switzerland', 'dubai'].map((i) => destTile(destById(i))).join('')}</div></div></section>
      <section class="section tinted"><div class="wrap">${head('Tour packages', 'Handpicked <em>Travel Packages.</em>', 'Ready-to-book ideas that we happily reshape. Prices are demonstration content.', more('#/packages', 'View all packages'))}
        <div class="grid g3">${['weekend', 'family', 'pilgrimage', 'group', 'honeymoon', 'luxury'].map((i) => pkgCard(pkgById(i))).join('')}</div></div></section>
      ${intlBand()}${domBand()}
      <section class="section"><div class="wrap">${head('Experiences', 'Travel <em>Your Way.</em>', 'Choose by mood rather than map.', more('#/experiences', 'All experiences'))}${expTiles()}</div></section>
      ${whySection()}${videoSection()}${processSection()}${gallerySection(GALLERY.slice(0, 8))}${testimonialSection()}${offerSection()}${newsSection()}`;
  }

  // Rebuilt on filtering so the mosaic pattern restarts cleanly.
  const destGrid = (region) => DESTINATIONS.filter((d) => region === 'all' || d.region === region).map((d) => destTile(d, 'h2')).join('');

  function destinations() {
    return `${pageHero('italy', 'Destinations', 'Explore the World <em>With Us.</em>', 'Qatar, international favourites and the best of India, each with a suggested duration.', 'Destinations')}
      <section class="section"><div class="wrap"><div class="filters" role="group" aria-label="Filter destinations">${[['all', 'All destinations'], ['qa', 'Qatar'], ['int', 'International'], ['in', 'India']].map(([v, l], i) => `<button class="filter" data-region-filter="${v}" aria-pressed="${!i}">${l}</button>`).join('')}</div>
      <div class="mosaic" data-dest-grid>${destGrid('all')}</div></div></section>${processSection()}${newsSection()}`;
  }

  function destination(id) {
    const d = destById(id);
    if (!d) return notFound();
    const own = PACKAGES.filter((p) => p.dest === d.name);
    const peers = DESTINATIONS.filter((x) => x.region === d.region);
    const similar = [1, 2, 3].map((n) => peers[(peers.indexOf(d) + n) % peers.length]);
    return `${pageHero(d.id, d.country, d.name, d.desc, `<a href="#/destinations">Destinations</a> / ${d.name}`)}
      <section class="section"><div class="wrap split"><div data-reveal><span class="eyebrow">Plan your visit</span><h2>${d.nights ? `${d.days} days in` : 'A day at'} <em>${d.name}</em></h2>
        <p class="muted">${d.nights ? `A suggested length of ${d.days} days and ${d.nights} nights` : 'An easy day out from Doha'}, adjusted to your pace. We can arrange flights, hotels, transfers, guided sightseeing and visa guidance.</p>
        <p>Indicative starting price <span class="price">${money(destPrice(d))}</span><br><span class="note">Per person, excluding flights. Illustrative sample content.</span></p>
        <div class="actions"><button class="btn" data-enquire-dest="${d.name}">Request a Travel Quote</button><a class="btn line" href="#/packages">Browse packages</a></div></div>
        <iframe class="map" data-reveal title="Map of ${d.name}" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(d.name + ', ' + d.country)}&z=6&output=embed"></iframe></div></section>
      ${own.length ? `<section class="section tinted"><div class="wrap">${head('Packages', `Ready-made for <em>${d.name}</em>`)}<div class="grid g3">${own.map(pkgCard).join('')}</div></div></section>` : ''}
      <section class="section"><div class="wrap">${head('Keep exploring', 'You may also <em>like</em>')}<div class="grid g3 mosaic-free">${similar.map((x) => destTile(x).replace('class="tile"', 'class="tile" style="aspect-ratio:4/5"')).join('')}</div></div></section>`;
  }

  function packages(_, q) {
    ['dest', 'type', 'budget'].forEach((k) => { trip[k] = q.get(k) || ''; });
    const b = BUDGETS.find((x) => x[0] === trip.budget) || BUDGETS[0];
    const list = PACKAGES.filter((p) => (!trip.dest || p.dest === trip.dest) && (!trip.type || p.type === trip.type) && p.price >= b[2] && p.price < b[3]);
    const filtered = trip.dest || trip.type || trip.budget;
    return `${pageHero('group', 'Tour packages', 'Handpicked <em>Travel Packages.</em>', 'Family, honeymoon, luxury, adventure, group and more. All prices are demonstration content.', 'Tour Packages')}
      <section class="section"><div class="wrap">${searchPanel('plain')}
      <p style="margin:32px 0 20px" role="status"><b>${list.length}</b> package${list.length === 1 ? '' : 's'} ${filtered ? `match your search. <a class="link" href="#/packages">Clear filters</a>` : 'available'}</p>
      ${list.length ? `<div class="grid g3">${list.map(pkgCard).join('')}</div>` : `<div class="empty"><h3>No ready-made package matches yet</h3><p class="muted">We design holidays to order. Send us your idea and we will build it.</p><button class="btn" data-enquire-dest="${esc(trip.dest)}">Request a Travel Quote</button></div>
        <h3 style="margin:48px 0 24px">Popular right now</h3><div class="grid g3">${PACKAGES.slice(0, 3).map(pkgCard).join('')}</div>`}</div></section>${whySection()}`;
  }

  function packageDetail(id) {
    const p = pkgById(id);
    if (!p) return notFound();
    const related = PACKAGES.filter((x) => x.id !== p.id).sort((a, b) => (b.country === p.country) - (a.country === p.country) || Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 3);
    const reviews = TESTIMONIALS.filter((t) => t[2] === p.name).concat(TESTIMONIALS.filter((t) => t[2] !== p.name)).slice(0, 2);
    const list = (items, ic) => `<ul class="ticks">${items.map((x) => `<li>${icon(ic)}${x}</li>`).join('')}</ul>`;
    return `${pageHero(p.img, p.name, p.title, `${p.dest === p.country ? p.dest : `${p.dest}, ${p.country}`} · ${length(p)}`, `<a href="#/packages">Tour Packages</a> / ${p.title}`)}
      <section class="section" style="padding-top:40px"><div class="wrap">
        <div class="detail-gallery">${p.gallery.map((k, i) => `<button data-shot="${k}" data-cap="${p.title}, photo ${i + 1}" aria-label="Open photo ${i + 1}">${img(k, `${p.title} photo ${i + 1}`, i ? '33vw' : '66vw', !i)}</button>`).join('')}</div>
        <div class="detail"><div>
          <div class="facts">${[['Destination', p.dest], ['Country', p.country], ['Duration', p.nights ? `${p.days}D / ${p.nights}N` : 'Day trip'], ['From (sample)', money(p.price)]].map(([k, v]) => `<div class="fact"><small>${k}</small><b>${v}</b></div>`).join('')}</div>
          <section><h2>Overview</h2><p>${p.overview}</p>${list(p.highlights, 'check')}</section>
          <section><h2>Day-by-day itinerary</h2>${p.itinerary.map(([t, d], i) => `<details class="day"${i ? '' : ' open'}><summary><span>Day ${i + 1}</span>${t}</summary><p>${d}</p></details>`).join('')}</section>
          <section><h2>Hotel information</h2><p>${p.hotel || HOTEL_STD}</p></section>
          <section class="grid g2"><div><h3>Included</h3>${list(p.nights ? INCLUDED : INCLUDED.slice(2), 'check')}</div><div><h3>Not included</h3>${list(EXCLUDED, 'cross')}</div></section>
          <section><h2>Transportation</h2><p>${p.transport}</p></section>
          <section><h2>Important travel information</h2>${list([p.country === 'Qatar' ? 'Carry your QID or passport for every traveller.' : 'Passport should be valid for at least 6 months. Visa rules vary by nationality; we will confirm yours.', 'Itineraries may change with weather or local conditions.', 'Hotels and prices are confirmed only in your written quote.'], 'check')}</section>
          <section><h2>Map and locations</h2><iframe class="map" title="Map of ${p.dest}" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(p.dest + ', ' + p.country)}&z=7&output=embed"></iframe></section>
          <section><h2>Customer reviews</h2><p class="note">Sample reviews for demonstration.</p><div class="grid g2">${reviews.map(([n, d, , t, r]) => `<figure class="quote"><span class="stars" role="img" aria-label="${r} out of 5 stars">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</span><blockquote style="font-size:1.05rem">“${t}”</blockquote><figcaption class="who"><span class="avatar" aria-hidden="true">${n.slice(-1)}</span><span><b>${n}</b><br><span class="muted">${d} · Sample</span></span></figcaption></figure>`).join('')}</div></section>
        </div>
        <aside class="booking"><small class="muted">Starting from, per person</small><div class="price">${money(p.price)}</div><p class="note">Illustrative sample price.</p>${enquiryForm({ pkg: p.title }, 'b')}</aside></div></div></section>
      <section class="section tinted"><div class="wrap">${head('Related packages', 'More journeys to <em>consider</em>')}<div class="grid g3">${related.map(pkgCard).join('')}</div></div></section>`;
  }

  const international = () => `${pageHero('turkey', 'International tours', 'Holidays <em>beyond borders</em>', 'Gulf city breaks, Alpine rail journeys and holidays across India, all from Doha.', 'International Tours')}
    ${intlBand(false)}<section class="section"><div class="wrap">${head('Where to', 'International <em>destinations</em>')}<div class="mosaic">${DESTINATIONS.filter((d) => d.region !== 'qa').map((d) => destTile(d)).join('')}</div></div></section>
    <section class="section tinted"><div class="wrap">${head('Packages', 'International <em>packages</em>')}<div class="grid g3">${PACKAGES.filter((p) => p.country !== 'Qatar').map(pkgCard).join('')}</div></div></section>${processSection()}`;

  const domestic = () => `${pageHero('doha', 'Qatar tours', 'Discover <em>Qatar</em>', 'Desert, coast, heritage and city life, planned by people who live here.', 'Qatar Tours')}
    ${domBand(false)}<section class="section"><div class="wrap">${head('Where to', 'Places in <em>Qatar</em>')}<div class="mosaic">${DESTINATIONS.filter((d) => d.region === 'qa').map((d) => destTile(d)).join('')}</div></div></section>
    <section class="section tinted"><div class="wrap">${head('Packages', 'Qatar <em>packages</em>')}<div class="grid g3">${PACKAGES.filter((p) => p.country === 'Qatar').map(pkgCard).join('')}</div></div></section>${processSection()}`;

  const experiences = () => `${pageHero('desert', 'Experiences', 'Travel <em>Your Way.</em>', 'Start with the feeling you want to bring home.', 'Experiences')}
    <section class="section"><div class="wrap">${head('Ten ways to go', 'Choose your <em>mood</em>')}${expTiles()}</div></section>${videoSection()}${gallerySection(GALLERY, true)}${newsSection()}`;

  const about = () => `${pageHero('adventure', 'About us', 'Guides for the <em>journey</em>', 'Skytravel plans holidays that feel personal, from the first question to the flight home.', 'About Us')}
    <section class="section"><div class="wrap split"><div data-reveal><span class="eyebrow">Who we are</span><h2>Discover More. <em>Experience Everything.</em></h2>
      <p>We are a Qatar-based travel agency for local tours, international holidays, honeymoons, family vacations, adventure trips, group tours and corporate travel.</p>
      <p class="muted">Our approach is simple: listen first, suggest honestly, price clearly and stay reachable while you travel. Hotels, flights, transfers and activities sit in one plan with one point of contact.</p>
      <div class="actions"><a class="btn" href="#/contact">Talk to a planner</a><a class="btn line" href="#/packages">See packages</a></div></div>
      <div class="collage" data-reveal>${img('office', 'Travel planning team at work', '40vw')}${img('custom', 'Planning a route on a world map', '30vw')}<div class="glass-box"><b>Trustworthy.<br>Adventurous.<br>Welcoming.</b></div></div></div></section>
    ${whySection()}${processSection()}${testimonialSection()}${newsSection()}`;

  function contact() {
    const rows = [['pin', 'Office', esc(SITE.address)], ['phone', 'Phone', `<a href="tel:${SITE.phone.replace(/\s/g, '')}">${esc(SITE.phone)}</a>`], ['mail', 'Email', `<a href="mailto:${SITE.email}">${esc(SITE.email)}</a>`], ['chat', 'WhatsApp', `<a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">Start a chat</a>`], ['clock', 'Business hours', SITE.hours.map(([d, h]) => `${d}: ${h}`).join('<br>')]];
    return `${pageHero('goa', 'Contact', 'Let’s plan your <em>next trip</em>', 'Share a few details and a travel planner will shape a quote around you.', 'Contact')}
      <section class="section"><div class="wrap contact-grid"><div class="panel" data-reveal><h2 style="font-size:2rem">Travel enquiry</h2>${enquiryForm({}, 'c', true)}</div>
        <div data-reveal><div class="panel"><h3>Reach us</h3><ul class="info">${rows.map(([ic, k, v]) => `<li>${icon(ic)}<span><small>${k}</small>${v}</span></li>`).join('')}</ul><p class="note">Sample contact details. Edit them in assets/js/data.js.</p></div>
        <iframe class="map" style="margin-top:20px" title="Office location map" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=12&output=embed"></iframe></div></div></section>${processSection()}`;
  }

  function designSystem() {
    const swatch = ([id, group, a, ac, b, bc]) => `<article class="swatch" data-theme="${id}" data-reveal>
      <div class="swatch-colors"><span>${a}<br>${ac}</span><span>${b}<br>${bc}</span></div>
      <div class="swatch-body"><div><span class="note">${group}${['luxury', 'ocean', 'corporate'].includes(id) ? ' · Recommended' : ''}</span><h3>Discover <em>more</em></h3><span class="muted" style="font-size:.85rem">Body text in Manrope, headings in Fraunces.</span></div>
      <div class="mini"><div class="l"><b>Light card</b><br>Soft shadow</div><div class="d"><b>Dark card</b><br>Accent text</div></div>
      <div class="demo-row"><button class="btn sm" data-set-theme="${id}">Apply theme</button><span class="btn pop sm" aria-hidden="true">Accent</span></div></div></article>`;
    const concepts = [['luxury', 'Concept A', 'Burgundy + Champagne', 'Close to Qatar’s maroon. Warm, hotel-like and timeless. Best for honeymoons and premium holidays. Recommended.'], ['ocean', 'Concept B', 'Teal + Coral', 'Fresh and leisure-led. Best for beach and family travel.'], ['corporate', 'Concept C', 'Navy + Orange', 'Crisp and dependable. Best for corporate and flight-heavy business.']];
    return `${pageHero('pool', 'Design system', 'One brand, <em>ten moods</em>', 'Compare the three homepage concepts, apply any of the ten themes, and review the components.', 'Design System')}
      <section class="section"><div class="wrap">${head('Homepage concepts', 'Three directions, <em>one structure</em>', 'Each preview is the live homepage with identical content.')}
        <div class="grid g3">${concepts.map(([t, n, c, d]) => `<article class="card concept" data-theme="${t}"><div class="frame"><iframe title="${n} preview" loading="lazy" tabindex="-1" src="${location.pathname}?theme=${t}#/"></iframe></div><div class="card-body"><span class="tag" style="align-self:flex-start">${n}</span><h3>${c}</h3><p class="muted">${d}</p><div class="card-actions"><a class="btn line sm" href="${location.pathname}?theme=${t}#/" target="_blank" rel="noopener">Open full page</a><button class="btn sm" data-set-theme="${t}">Use this</button></div></div></article>`).join('')}</div></div></section>
      <section class="section tinted"><div class="wrap">${head('Colour themes', 'All ten <em>combinations</em>', 'One theme applies to the whole site at a time.')}<div class="grid g4">${THEMES.map(swatch).join('')}</div></div></section>
      <section class="section"><div class="wrap">${head('Components', 'The building <em>blocks</em>')}
        <div class="spec"><b>Typography</b><div><h1 style="font-size:3rem;margin:0">Fraunces display</h1><h3>Section heading</h3><p style="margin:0">Manrope body, 16px / 1.65. Labels in tracked capitals.</p></div></div>
        <div class="spec"><b>Buttons</b><div class="demo-row"><button class="btn">Primary</button><button class="btn pop">Accent</button><button class="btn line">Outline</button><button class="btn sm">Small</button><span class="tag">Tag</span></div></div>
        <div class="spec"><b>Navigation &amp; glass</b><div style="padding:24px;border-radius:var(--r-card);background:url('${photo('bali', 900)}') center/cover"><div class="glass-box" style="padding:16px 20px;border-radius:20px">Frosted glass: 18px blur, translucent border, floating shadow</div></div></div>
        <div class="spec"><b>Form fields &amp; dropdowns</b><div class="form"><div class="f"><label for="ds-i">Input</label><input id="ds-i" placeholder="Your name"></div><div class="f"><label for="ds-s">Dropdown</label><select id="ds-s"><option>Family</option><option>Honeymoon</option></select></div></div></div>
        <div class="spec"><b>Modal window</b><div><button class="btn line" data-enquire>Open enquiry modal</button></div></div>
        <div class="spec"><b>Shadows</b><div class="demo-row">${[['Soft', 'soft'], ['Lift', 'lift'], ['Float', 'float']].map(([n, v]) => `<div class="box" style="border-radius:16px;box-shadow:var(--shadow-${v})">${n}</div>`).join('')}</div></div>
        <div class="spec"><b>Radius</b><div class="demo-row">${[['Tag', 10], ['Button', 12], ['Card', 22], ['Search', 26], ['Media', 30]].map(([n, r]) => `<div class="box" style="border-radius:${r}px">${n}<br>${r}px</div>`).join('')}</div></div>
        <div class="spec"><b>Grid &amp; breakpoints</b><div>12-column mosaic inside a 1280px container. Layouts change at 1320, 1024, 680 and 520px.</div></div>
        <div class="spec"><b>Motion</b><div>Ease <code>cubic-bezier(.22,1,.36,1)</code>. Hover 350ms, reveal 900ms with 90ms stagger, hero crossfade 1.6s. All motion is switched off for visitors who ask for reduced motion.</div></div></div></section>`;
  }

  const LEGAL = {
    privacy: ['Privacy Policy', ['Information we collect: the details you enter in enquiry and newsletter forms.', 'How we use it: to respond to your request, prepare quotes and, if you subscribe, send travel updates.', 'Sharing: only with the hotels, airlines and partners needed to deliver your booking.', 'Your choices: ask us to view, correct or delete your information at any time.']],
    terms: ['Terms & Conditions', ['Quotes are valid for the period stated on them and are subject to availability.', 'A booking is confirmed only after written confirmation and receipt of the deposit.', 'Travellers are responsible for valid identification, visas and health requirements.', 'Itineraries may change due to weather, safety or supplier changes.']],
    cancellation: ['Cancellation Policy', ['30 or more days before departure: deposit is retained.', '15 to 29 days before departure: 50% of the trip cost.', 'Fewer than 15 days before departure: 100% of the trip cost.', 'Airline, cruise and peak-season hotel rules may be stricter and take precedence.']]
  };
  function legal(id) {
    if (id === 'credits') return `${pageHero('wildlife', 'Credits', 'Photo and video <em>credits</em>', '', 'Credits')}<section class="section"><div class="wrap" style="max-width:820px"><p>Photography from <a class="link" href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> by ${CREDITS}.</p><p>Video from <a class="link" href="https://mixkit.co" target="_blank" rel="noopener">Mixkit</a>.</p></div></section>`;
    if (!LEGAL[id]) return notFound();
    const [title, items] = LEGAL[id];
    return `${pageHero('cruise', 'Legal', title, '', title)}<section class="section"><div class="wrap" style="max-width:820px"><p class="tag">Sample text: have it reviewed before launch</p>${items.map((x, i) => `<h3>${i + 1}.</h3><p>${x}</p>`).join('')}</div></section>`;
  }

  const notFound = () => `${pageHero('roadtrip', '404', 'Off the <em>map</em>', 'We could not find that page.', 'Not found')}<section class="section"><div class="wrap"><a class="btn" href="#/">Back to home</a></div></section>`;

  /* ---------- forms ---------- */
  function enquiryForm(pre = {}, uid = 'm', full = false) {
    const f = (name, label, type = 'text', opts = {}) => {
      const id = `${uid}-${name}`;
      const attrs = `id="${id}" name="${name}" ${opts.req ? 'required' : ''} ${opts.auto ? `autocomplete="${opts.auto}"` : ''}`;
      const control = type === 'select' ? `<select ${attrs}>${opts.options.map((o) => `<option${o === opts.value ? ' selected' : ''}>${o}</option>`).join('')}</select>`
        : type === 'textarea' ? `<textarea ${attrs} placeholder="${opts.hint || ''}"></textarea>`
          : `<input type="${type}" ${attrs} value="${esc(opts.value ?? '')}" ${type === 'date' ? `min="${today}"` : ''} ${type === 'number' ? 'min="1" max="200"' : ''}>`;
      return `<div class="f${opts.wide ? ' full' : ''}"><label for="${id}">${label}${opts.req ? ' *' : ''}</label>${control}</div>`;
    };
    const wide = uid === 'b';
    return `<form class="form" data-form="enquiry" novalidate>
      ${pre.pkg ? `<input type="hidden" name="package" value="${esc(pre.pkg)}">` : ''}
      ${f('name', full ? 'Full Name' : 'Name', 'text', { req: true, auto: 'name', wide })}
      ${f('email', 'Email', 'email', { req: true, auto: 'email', wide })}
      ${f('phone', full ? 'Phone Number' : 'Phone', 'tel', { req: true, auto: 'tel', wide })}
      ${full || pre.dest !== undefined ? f('destination', 'Destination', 'text', { value: pre.dest || trip.dest, wide }) : ''}
      ${f('date', 'Travel Date', 'date', { value: trip.depart })}
      ${f('travellers', 'Travellers', 'number', { value: trip.adults + trip.children })}
      ${full ? f('budget', 'Travel Budget', 'select', { options: BUDGETS.map((b) => b[1]), value: BUDGETS.find((b) => b[0] === trip.budget)?.[1] }) + f('type', 'Travel Type', 'select', { options: TYPES.map((t) => t[1]), value: TYPES.find((t) => t[0] === trip.type)?.[1] }) : ''}
      ${f('notes', full ? 'Additional Requirements' : 'Special requirements', 'textarea', { wide: true, hint: 'Meals, accessibility, occasion…' })}
      <div class="full"><button class="btn block">Request a Travel Quote</button></div></form>`;
  }

  function validate(form) {
    let first;
    $$('input:not([type="hidden"]), select, textarea', form).forEach((el) => {
      const v = el.value.trim();
      let msg = '';
      if (el.required && !v) msg = 'This field is required.';
      else if (el.type === 'email' && v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) msg = 'Enter a valid email address.';
      else if (el.type === 'tel' && v && v.replace(/\D/g, '').length < 7) msg = 'Enter a valid phone number.';
      else if (el.type === 'date' && v && v < today) msg = 'Choose today or a later date.';
      else if (el.type === 'number' && v && !el.checkValidity()) msg = 'Enter a number from 1 to 200.';
      const box = el.closest('.f');
      el.setAttribute('aria-invalid', Boolean(msg));
      if (box) {
        $('.err', box)?.remove();
        if (msg) box.insertAdjacentHTML('beforeend', `<span class="err" role="alert">${msg}</span>`);
      } else if (msg) toast(msg);
      if (msg) first ||= el;
    });
    first?.focus();
    return !first;
  }

  async function submit(form) {
    if (!validate(form)) return;
    const kind = form.dataset.form;
    const button = $('button:not([type="button"])', form);
    if (SITE.formEndpoint) {
      button.disabled = true;
      try {
        const res = await fetch(SITE.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, ...Object.fromEntries(new FormData(form)) }) });
        if (!res.ok) throw new Error(res.status);
      } catch {
        toast('Sorry, that did not send. Please try again or contact us directly.');
        return;
      } finally { button.disabled = false; }
    }
    const demo = !SITE.formEndpoint;
    form.reset();
    if (kind === 'news') return toast(demo ? 'Demo mode: your email was not saved or sent.' : 'Thank you for subscribing.');
    if (kind === 'signin') { closeOverlay(); return toast('Demo mode: accounts are not set up yet.'); }
    openModal(`<span class="eyebrow">${demo ? 'Demo mode' : 'Thank you'}</span><h2 style="font-size:2rem">${demo ? 'Your form works' : 'Request received'}</h2>
      <p>${demo ? 'No booking service is connected yet, so nothing was sent or stored. Please contact us directly to make a real enquiry.' : 'A travel planner will be in touch shortly.'}</p><button class="btn" data-close>Done</button>`, 'Enquiry status');
  }

  /* ---------- overlays ---------- */
  let lastFocus;
  function openOverlay(html) {
    if (!$('.overlay')) lastFocus = document.activeElement;
    $('#overlay-root').innerHTML = `<div class="overlay">${html}</div>`;
    document.body.classList.add('locked');
    ['#header', '#main', '#footer', '#fab'].forEach((s) => { $(s).inert = true; });
    $('.overlay input:not([type="hidden"]), .overlay button').focus();
  }
  function openModal(html, label) {
    openOverlay(`<div class="modal" role="dialog" aria-modal="true" aria-label="${label}"><button class="close" data-close aria-label="Close">${icon('cross')}</button>${html}</div>`);
  }
  function closeOverlay() {
    if (!$('.overlay')) return;
    $('#overlay-root').innerHTML = '';
    document.body.classList.remove('locked');
    ['#header', '#main', '#footer', '#fab'].forEach((s) => { $(s).inert = false; });
    lastFocus?.focus?.({ preventScroll: true });
  }
  let shots = [], shotAt = 0;
  function showShot(i) {
    shotAt = (i + shots.length) % shots.length;
    const s = shots[shotAt];
    $('.lightbox img').src = photo(s.dataset.shot, 1600);
    $('.lightbox img').alt = s.dataset.cap;
    $('.lightbox p').textContent = `${s.dataset.cap} · ${shotAt + 1} / ${shots.length}`;
  }
  function openLightbox(el) {
    shots = $$('[data-shot]', $('#main')).filter((s) => !s.hidden);
    openOverlay(`<button class="close" data-close aria-label="Close">${icon('cross')}</button><div class="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"><img src="" alt=""><p></p><button class="nav-btn prev" data-shot-step="-1" aria-label="Previous photo">${icon('left')}</button><button class="nav-btn next" data-shot-step="1" aria-label="Next photo">${icon('arrow')}</button></div>`);
    showShot(shots.indexOf(el));
  }

  /* ---------- router ---------- */
  const ROUTES = { '': home, destinations, destination, packages, package: packageDetail, international, domestic, experiences, about, contact, 'design-system': designSystem, legal };
  let observer, heroTimer;

  function render(first) {
    const [path, query = ''] = location.hash.replace(/^#\/?/, '').split('?');
    const [route, id] = path.split('/');
    const main = $('#main');
    closeOverlay();
    setDrawer(false);
    clearInterval(heroTimer);
    observer?.disconnect();
    main.innerHTML = (Object.hasOwn(ROUTES, route) ? ROUTES[route] : notFound)(id, new URLSearchParams(query));
    main.classList.remove('enter');
    void main.offsetWidth;
    main.classList.add('enter');

    const title = route ? $('h1', main)?.textContent : '';
    document.title = title ? `${title} — ${SITE.name}` : `${SITE.name} — ${SITE.tagline}`;
    $$('.menu > li > a').forEach((a) => {
      const on = a.getAttribute('href') === `#/${route}` || (route === 'package' && a.getAttribute('href') === '#/packages') || (route === 'destination' && a.getAttribute('href') === '#/destinations');
      a.toggleAttribute('aria-current', on);
    });
    if (!first) { window.scrollTo({ top: 0, behavior: 'instant' }); main.focus({ preventScroll: true }); }

    observer = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('in');
      observer.unobserve(el);
      // hand transitions back to the component once it has arrived
      setTimeout(() => el.classList.remove('js-reveal', 'in'), 1500);
    }), { rootMargin: '0px 0px -6% 0px' });
    $$('[data-reveal]', main).forEach((el) => {
      el.style.setProperty('--d', `${([...el.parentElement.children].indexOf(el) % 4) * 0.09}s`);
      el.classList.add('js-reveal');
      observer.observe(el);
    });
    $$('[data-steps]', main).forEach((el) => new IntersectionObserver(([en], o) => { if (en.isIntersecting) { el.classList.add('in'); o.disconnect(); } }).observe(el));

    if ($('.slides', main) && !matchMedia('(prefers-reduced-motion: reduce)').matches) startHero();
    $$('.frame', main).forEach((f) => f.style.setProperty('--s', f.clientWidth / 1280));
    $('video', main)?.addEventListener('timeupdate', (e) => { $('.progress i').style.width = `${(e.target.currentTime / e.target.duration) * 100}%`; });
    ['play', 'pause'].forEach((ev) => $('video', main)?.addEventListener(ev, () => {
      const b = $('[data-play]');
      b.innerHTML = icon(ev === 'play' ? 'pause' : 'play');
      b.setAttribute('aria-label', ev === 'play' ? 'Pause video' : 'Play video');
    }));
    onScroll();
  }

  function showSlide(i) {
    const slides = $$('.slides img');
    const el = slides[i];
    const show = () => {
      slides.forEach((s) => s.classList.toggle('on', s === el));
      $$('[data-hero]').forEach((d, n) => d.setAttribute('aria-current', n === i));
    };
    if (el.dataset.src) { el.onload = show; el.src = el.dataset.src; delete el.dataset.src; } else show();
  }
  function startHero() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      if (document.hidden) return;
      const now = $$('[data-hero]').findIndex((d) => d.getAttribute('aria-current') === 'true');
      showSlide((now + 1) % HERO.length);
    }, 6500);
  }

  let ticking = false;
  function onScroll() {
    $('#header').classList.toggle('solid', scrollY > 40);
    if (ticking || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      $$('[data-parallax]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const progress = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight + r.height); // -0.5 … 0.5
        el.style.transform = `translate3d(0, ${progress * r.height * -0.18}px, 0)`;
      });
    });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    const f = t.closest('.field');
    if (f) return onFieldClick(e, f);
    // A click on a control that re-rendered itself is no longer in the document.
    if (t.isConnected) closeFields();

    const on = (sel) => t.closest(sel);
    let el;
    if (on('[data-skip]')) { e.preventDefault(); $('#main').focus(); }
    else if (on('.burger')) setDrawer(true);
    else if (on('[data-drawer-close]') || t === $('#scrim')) { setDrawer(false); $('.burger').focus(); }
    else if (on('[data-close]') || t.classList.contains('overlay')) closeOverlay();
    else if ((el = on('[data-enquire], [data-enquire-dest]'))) {
      setDrawer(false);
      const p = pkgById(el.dataset.enquire);
      openModal(`<span class="eyebrow">Request a quote</span><h2 style="font-size:2rem">${p ? p.title : 'Plan your trip'}</h2>${enquiryForm(p ? { pkg: p.title } : { dest: el.dataset.enquireDest || '' })}`, 'Travel enquiry');
    } else if (on('[data-signin]')) {
      setDrawer(false);
      openModal(`<span class="eyebrow">Welcome back</span><h2 style="font-size:2rem">Sign in</h2><form class="form" data-form="signin" novalidate><div class="f full"><label for="si-email">Email</label><input id="si-email" name="email" type="email" required autocomplete="email"></div><div class="full"><button class="btn block">Email me a sign-in link</button></div></form><p class="note" style="margin-top:14px">Demo only: accounts are not connected yet.</p>`, 'Sign in');
    } else if ((el = on('[data-shot]'))) openLightbox(el);
    else if ((el = on('[data-shot-step]'))) showShot(shotAt + Number(el.dataset.shotStep));
    else if ((el = on('[data-hero]'))) { showSlide(Number(el.dataset.hero)); if (heroTimer) startHero(); }
    else if ((el = on('[data-slide]'))) { const rail = $('.rail'); rail.scrollBy({ left: Number(el.dataset.slide) * ($('.quote', rail).offsetWidth + 22), behavior: 'smooth' }); }
    else if ((el = on('[data-play]'))) { const v = $('video'); v.paused ? v.play().catch(() => toast('This video could not be played.')) : v.pause(); }
    else if ((el = on('[data-video]'))) {
      const v = $('video');
      v.poster = vid(el.dataset.video, 'thumb');
      v.src = vid(el.dataset.video);
      v.play().catch(() => toast('This video could not be played.'));
      $('[data-vtitle]').textContent = el.dataset.title;
      $('[data-vcat]').textContent = el.dataset.cat;
      $$('[data-video]').forEach((b) => b.setAttribute('aria-pressed', b === el));
    } else if ((el = on('[data-gfilter]'))) {
      $$('[data-gfilter]').forEach((b) => b.setAttribute('aria-pressed', b === el));
      $$('.shot').forEach((s) => { s.hidden = el.dataset.gfilter !== 'All' && s.dataset.cat !== el.dataset.gfilter; s.style.display = s.hidden ? 'none' : ''; });
    } else if ((el = on('[data-region-filter]'))) {
      $$('[data-region-filter]').forEach((b) => b.setAttribute('aria-pressed', b === el));
      $('[data-dest-grid]').innerHTML = destGrid(el.dataset.regionFilter);
    } else if ((el = on('[data-set-theme]'))) {
      const id = el.dataset.setTheme;
      document.documentElement.dataset.theme = id;
      try { localStorage.setItem('st-theme', id); } catch { /* storage unavailable */ }
      history.replaceState(null, '', location.pathname + location.hash);
      toast(`${THEMES.find((x) => x[0] === id)[1]} theme applied`);
    } else if (on('[data-social]') && on('[data-social]').getAttribute('href') === '#') { e.preventDefault(); toast('Add your social profile links in assets/js/data.js.'); }
    else if (on('[data-offer-close]')) $('.offer-pop')?.remove();

    const link = on('a[href^="#/"]');
    if (link) {
      if (link.closest('.offer-pop')) $('.offer-pop').remove();
      setDrawer(false);
      const li = link.closest('.menu li');
      if (li) { li.classList.add('closed'); link.blur(); li.addEventListener('mouseleave', () => li.classList.remove('closed'), { once: true }); setTimeout(() => li.classList.remove('closed'), 900); }
      if (link.getAttribute('href') === location.hash) window.scrollTo({ top: 0 });
    }
  });

  document.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.matches('[data-form]')) return submit(e.target);
    if (e.target.matches('[data-search]')) {
      const q = new URLSearchParams(Object.entries({ dest: trip.dest, type: trip.type, budget: trip.budget }).filter(([, v]) => v));
      const next = `#/packages${q.size ? '?' + q : ''}`;
      if (location.hash === next) render(); else location.hash = next;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const open = $('.control[aria-expanded="true"]');
      if ($('.overlay')) closeOverlay();
      else if (open) { closeFields(); open.focus(); }
      else if ($('#drawer.open')) { setDrawer(false); $('.burger').focus(); }
    }
    if ($('.lightbox') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) showShot(shotAt + (e.key === 'ArrowLeft' ? -1 : 1));
    const opt = e.target.closest?.('.opt');
    if (opt && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      (e.key === 'ArrowDown' ? opt.nextElementSibling : opt.previousElementSibling)?.focus();
    }
  });
  document.addEventListener('change', (e) => {
    if (!e.target.matches('.lang') || e.target.value === 'en') return;
    e.target.value = 'en';
    toast('Translations are not added yet. The site is in English for now.');
  });
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => $$('.frame').forEach((f) => f.style.setProperty('--s', f.clientWidth / 1280)));
  addEventListener('hashchange', () => render());

  /* ---------- start ---------- */
  buildChrome();
  render(true);

  let seen = true;
  try { seen = sessionStorage.getItem('st-offer'); } catch { /* storage unavailable */ }
  if (!inFrame && !seen) {
    setTimeout(() => {
      if (location.hash.length > 2 || $('.overlay')) return;
      document.body.insertAdjacentHTML('beforeend', `<div class="offer-pop" role="complementary"><span class="tag">Demo offer</span><b>Plan 2027 early</b>Sample: up to 10% off when booked 90 days ahead. <a class="link" href="#/package/custom">See package ${icon('arrow')}</a><button data-offer-close aria-label="Dismiss offer">${icon('cross')}</button></div>`);
      try { sessionStorage.setItem('st-offer', '1'); } catch { /* storage unavailable */ }
      // Step out of the way on its own, unless someone is using it.
      const pop = $('.offer-pop');
      const leave = () => (pop.matches(':hover, :focus-within') ? setTimeout(leave, 4000) : pop.remove());
      setTimeout(leave, 10000);
    }, 14000);
  }
})();
