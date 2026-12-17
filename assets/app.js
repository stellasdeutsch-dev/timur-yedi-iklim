/* Блоки из шаблона kw-01 (hero, audience, program, faq, format, author, gallery, tariffs, cta, footer)
   плюс новые: problem, reviews и нижняя панель покупки.
   Тексты в content.js, размеры картинок в media.js. */
(function () {
  var S = window.SITE, MEDIA = window.MEDIA;
  var root = document.getElementById('app');

  /* ---------- helpers ---------- */
  var utm = location.search.slice(1).split('&').filter(function (p) { return /^utm_[a-z]+=/.test(p); }).join('&');
  function href(h) {
    var L = S.links, map = { BOOK: L.book, TG: L.telegram, INST1: L.inst1, INST2: L.inst2 };
    if (h === 'BUY') return L.buy + (utm ? (L.buy.indexOf('?') < 0 ? '?' : '&') + utm : '');
    return map[h] || h;
  }
  function attrs(h) { var u = href(h); return ' href="' + u.replace(/&/g, '&amp;') + '"' + (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''); }
  function img(o, cls, eager) {
    if (!o) return '';
    var s = MEDIA[o.m] || [0, 0];
    return '<img class="' + (cls || '') + '" src="media/' + o.m + '.webp" width="' + s[0] + '" height="' + s[1] +
      '" alt="' + (o.alt || '') + '"' + (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
  }
  function icon(name, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function sec(id, bg, cls, inner) { return '<section id="' + id + '" class="sec ' + cls + ' bg-' + (bg || 'white') + '">' + inner + '</section>'; }
  function h2(t, extra) { return '<h2 class="h2 rv">' + t + (extra || '') + '</h2>'; }
  function btn(b, cls) {
    return '<div class="btn-wrap rv ' + (cls || '') + '">' +
      (b.tag ? '<span class="tag tag-tilt">' + b.tag + '</span>' : '') +
      '<a class="btn"' + attrs(b.href) + '>' + icon(b.icon || 'book', 'btn-ic') + '<span>' + b.text + '</span></a></div>';
  }
  function deco(key, cls) { return img(S.deco[key], 'deco ' + cls); }
  function price(p, cls) { return '<div class="price rv ' + cls + '"><b>' + p.big + '</b><span>' + p.small + '</span></div>'; }
  function logo() { return '<span class="logo"><span>' + S.brand.a + '</span>' + icon(S.brand.icon, 'logo-ic') + '<span>' + S.brand.b + '</span></span>'; }

  /* ---------- blocks ---------- */
  var R = {};

  R.hero = function (b) {
    return '<header id="top" class="sec hero bg-white">' +
      img(b.bg, 'hero-bg', true) +
      deco('pencil', 'd-hero-top float') +
      '<div class="hero-strip"><div class="logo-tab">' + logo() + '</div></div>' +
      '<div class="hero-top">' + btn(b.top) + '</div>' +
      (b.book ? '<p class="hero-book rv">' + icon(b.book.icon, 'hero-book-ic') + '<span><b>' + b.book.title + '</b><small>' + b.book.by + '</small></span></p>' : '') +
      '<h1 class="h1 rv">' + b.title + '</h1>' +
      '<p class="sub hero-sub rv">' + b.sub + '</p>' +
      '<div class="hero-stage">' +
        img(b.left, 'hero-flank fl', true) + img(b.right, 'hero-flank fr', true) +
        img(b.person, 'hero-person is-phone', true) +
        '<div class="hero-ctas">' + btn(b.button) +
          '<a class="btn2 rv"' + attrs(b.button2.href) + '><span>' + b.button2.text + '</span>' + icon('arrow') + '</a></div>' +
      '</div>' +
      deco('pencil', 'd-hero-bl') + deco('paperball', 'd-hero-br') +
    '</header>';
  };

  R.problem = function (b) {
    return sec('problem', b.bg, 'pain', '<div class="paws" aria-hidden="true"></div><div class="wrap">' + h2(b.title) + '<p class="sub rv">' + b.subtitle + '</p>' +
      '<div class="pain-grid' + (b.photo ? '' : ' solo') + '">' + img(b.photo, 'pain-photo rv') + '<ul class="pain-list">' +
      b.items.map(function (it) {
        return '<li class="pain-item rv">' + (it.img ? '<button class="zoom pain-meme" type="button" aria-label="Открыть мем крупно">' + img(it.img, 'pain-meme-img') + '</button>' : '') + '<p class="bubble">' + (it.e ? '<span class="pain-e" aria-hidden="true">' + it.e + '</span>' : '') + '<span class="pain-q">“' + it.q + '”</span></p><p class="pain-a">' + icon('arrow') + '<span>' + it.a + '</span></p></li>';
      }).join('') + '</ul></div></div>');
  };

  R.format = function (b, key) {
    return sec(key, b.bg, 'fmt', '<div class="wrap">' + h2(b.title) + '<div class="fmt-grid ' + (b.cls || '') + '">' +
      b.items.map(function (it, i) {
        return '<article class="fmt-item rv' + (i % 2 ? ' down' : '') + '"><div class="fmt-pic"><span class="num">0' + (i + 1) + '</span>' + img(it.img, 'fmt-img') + '</div>' +
          '<h3>' + it.title + '</h3><p>' + it.text + '</p></article>';
      }).join('') + '</div>' + (b.button ? '<div class="mid-cta">' + btn(b.button) + '</div>' : '') + '</div>');
  };

  R.audience = function (b) {
    return sec('audience', b.bg, 'aud', '<div class="wrap">' + h2(b.title) +
      '<div class="aud-grid">' + b.items.map(function (it, i) {
        return '<article class="aud-item rv' + (i % 2 ? ' up' : '') + '">' +
          '<div class="aud-pic"><span class="num">0' + (i + 1) + '</span><span class="circle' + (it.icon ? ' has-ic' : '') + '">' + (it.icon ? icon(it.icon, 'aud-ic') : img(it.img, 'aud-img')) + '</span></div>' +
          '<h3>' + it.title + '</h3><p>' + it.text + '</p>' +
          '<h4>Результат</h4><p class="res">' + it.result + '</p></article>';
      }).join('') + '</div></div>');
  };

  R.program = function (b) {
    return sec('program', b.bg, 'prog', '<div class="wrap">' +
      h2(b.title, '<span class="tag tag-under">' + b.tag + '</span>') +
      '<p class="sub rv">' + b.subtitle + '</p>' +
      '<div class="prog-tab rv"><b class="big">' + b.tab.big + '</b><span><b>' + b.tab.top + '</b><small>' + b.tab.small + '</small></span></div>' +
      (b.side || []).map(function (sd) { return img(sd.img, 'prog-side ' + sd.pos); }).join('') +
      '<div class="mods"><span class="mods-line rv" aria-hidden="true"></span>' + b.items.map(function (m, i) {
        return '<article class="mod rv"><span class="mod-tag">' + b.label + ' ' + (i + 1) + '</span>' +
          '<div class="mod-l"><h3><span class="mod-ic">' + icon(m.icon) + '</span><span>' + m.title + '</span></h3><ul>' + m.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
          '<div class="mod-r"><div class="res-box"><h4>' + b.resultTitle + '</h4><p>' + m.result + '</p></div></div></article>';
      }).join('') + '</div></div>');
  };

  R.gallery = function (b) {
    return sec('inside', b.bg, 'gal', '<div class="paws" aria-hidden="true"></div><div class="wrap">' + h2(b.title) + '<p class="sub rv">' + b.subtitle + '</p>' +
      '<div class="gal-grid">' + b.items.map(function (it, i) {
        var media, sz = MEDIA[it.video || it.m];
        if (it.video) {
          var s = MEDIA[it.video];
          media = '<button class="vid" type="button" data-src="media/' + it.video + '.mp4" aria-label="Смотреть: ' + it.title + '"><img class="gal-img" src="media/' + it.video + '.jpg" width="' + s[0] + '" height="' + s[1] + '" alt="' + it.alt + '" loading="lazy" decoding="async"><span class="play">' + icon('play') + '</span></button>';
        } else {
          media = '<button class="zoom" type="button" aria-label="Открыть крупно: ' + it.title + '">' + img(it, 'gal-img') + '</button>';
        }
        return '<figure class="card rv' + (it.big ? ' big' : '') + (it.tall ? ' tall' : '') + (it.cut ? ' cut' : '') + '"><span class="ribbon">' + it.tag + '</span>' +
          '<div class="card-media" style="--ar:' + sz[0] + '/' + sz[1] + '">' + media + '</div><figcaption><b>' + it.title + '</b><small>' + it.sub + '</small></figcaption></figure>';
      }).join('') + '</div></div>');
  };

  R.reviews = function (b) {
    return sec('reviews', b.bg, 'rev', '<div class="wrap">' + h2(b.title) + '<p class="sub rv">' + b.subtitle + '</p>' +
      '<blockquote class="rev-quote rv"><p>“' + b.quote + '”</p><cite>' + b.quoteBy + '</cite></blockquote>' +
      '<div class="rev-cols">' + b.items.map(function (it, i) {
        return '<button type="button" class="zoom rev-item' + (i >= b.visible ? ' extra' : '') + '" aria-label="Открыть отзыв крупно">' + img(it) + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="more-btn">' + b.more + '</button></div>');
  };

  R.why = function (b, key) {
    return sec(key, b.bg, 'why', '<div class="wrap">' + h2(b.title) + '<p class="why-lead rv">' + b.lead + '</p>' +
      '<ul class="why-points">' + b.points.map(function (p) {
        return '<li class="why-point rv"><span class="ic-circle">' + icon(p.icon) + '</span><p>' + p.text + '</p></li>';
      }).join('') + '</ul>' +
      '<div class="word rv" aria-label="' + b.word.parts.join(' + ') + ' = ' + b.word.result + '">' +
      b.word.parts.map(function (p, i) { return (i ? '<span class="word-plus" aria-hidden="true">+</span>' : '') + '<span class="word-chip" style="--i:' + i + '">' + p + '</span>'; }).join('') +
      '<span class="word-end"><span class="word-eq" aria-hidden="true">=</span><span class="word-res">' + b.word.result + '</span></span></div>' +
      '<p class="why-end rv">' + b.end + '</p></div>');
  };

  R.platform = function (b, key) {
    return sec(key, b.bg, 'plat', '<div class="wrap">' + h2(b.title) + '<p class="sub rv">' + b.subtitle + '</p>' +
      '<div class="plat-grid">' + b.items.map(function (it) {
        return '<figure class="plat-item rv' + (it.big ? ' big' : '') + '"><button class="zoom" type="button" aria-label="Открыть крупно: ' + it.title + '">' + img(it, 'plat-img') + '</button>' +
          '<figcaption><b>' + it.title + '</b><small>' + it.sub + '</small></figcaption></figure>';
      }).join('') + '</div><p class="plat-note rv">' + b.note + '</p>' + (b.button ? '<div class="mid-cta">' + btn(b.button) + '</div>' : '') + '</div>');
  };

  R.timeline = function (b, key) {
    return sec(key, b.bg, 'tl', '<div class="wrap">' + h2(b.title) + '<p class="sub rv">' + b.subtitle + '</p>' +
      '<ol class="tl-list">' + b.items.map(function (it, i) {
        return '<li class="tl-item rv"><span class="tl-ic">' + icon(it.icon) + '</span><h3>' + it.when + '</h3><p>' + it.text + '</p></li>';
      }).join('') + '</ol>' + (b.button ? '<div class="mid-cta">' + btn(b.button) + '</div>' : '') + '</div>');
  };

  R.author = function (a) {
    return sec('about', a.bg, 'auth', '<div class="wrap auth-grid">' +
      '<div class="auth-l">' + h2(a.title) + '<p class="auth-lead rv">' + a.lead + '</p>' +
        a.items.map(function (it) { return '<div class="auth-row rv"><span class="ic-circle">' + icon(it.icon) + '</span><p>' + it.text + '</p></div>'; }).join('') +
        '<h3 class="facts-h rv">' + a.factsTitle + '</h3><ul class="facts rv">' + a.facts.map(function (f, i) { return '<li class="has-ic">' + icon(a.factIcons[i], 'fact-ic') + f + '</li>'; }).join('') + '</ul>' +
        price(a.price, '') +
        '<div class="links rv">' + a.links.map(function (l) {
          return '<a class="lnk lnk-' + l.icon + '"' + attrs(l.href) + '>' + icon(l.icon, 'lnk-ic') + '<span>' + l.text + '</span></a>';
        }).join('') + '</div></div>' +
      '<div class="auth-r rv">' + deco('pencil', 'd-auth-1') + deco('eraser', 'd-auth-3') +
        '<div class="devices">' + img(a.img, 'dev-mac') + img(a.img2, 'dev-phone') + '</div>' +
        '<div class="plates"><div class="plate"><b>' + a.name + '</b></div><div class="plate2">' + a.badge + '</div><span class="tag plate3">' + a.badge2 + '</span></div>' +
      '</div></div>');
  };

  R.tariffs = function (t) {
    var road = '<div class="road rv" aria-label="Уровни по порядку: ' + t.road.join(', ') + '"><span class="road-line" aria-hidden="true"></span>' +
      t.road.map(function (l) { return '<span class="road-dot"><i aria-hidden="true"></i><b>' + l + '</b></span>'; }).join('') + '</div>';
    return sec('levels', t.bg, 'tar', '<div class="wrap">' + h2(t.title) + '<p class="sub rv">' + t.subtitle + '</p>' + road + price(t.price, 'price-lg') + '<div class="tar-grid">' +
      t.items.map(function (c) {
        return '<article class="tcard rv' + (c.dark ? ' dark' : '') + '"><span class="tag tag-top">' + c.tag + '</span>' +
          '<span class="tcard-ic">' + icon(c.icon) + '</span><h3>' + c.name + '</h3><p class="tdesc">' + c.desc + '</p>' +
          '<ul>' + c.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
          '<div class="tres"><span class="outline" aria-hidden="true">' + t.resultWord + '</span><p>' + c.result + '</p></div>' +
          '<a class="btn btn-block"' + attrs('BUY') + '>' + icon('cart', 'btn-ic') + '<span>' + t.button + '</span></a>' +
          '<span class="below">' + t.below + icon('arrow') + '</span></article>';
      }).join('') + '</div>' +
      '<h3 class="pay-h rv">' + t.payTitle + '</h3><div class="pay-grid">' + t.pay.map(function (p) {
        return '<article class="pay rv">' + icon(p.icon, 'pay-ic') + '<h4>' + p.title + '</h4><p>' + p.text + '</p></article>';
      }).join('') + '</div>' +
      '<div class="links pay-links rv">' + t.alt.map(function (l) { return '<a class="lnk"' + attrs(l.href) + '>' + icon(l.icon, 'lnk-ic') + '<span>' + l.text + '</span></a>'; }).join('') + '</div></div>');
  };

  R.faq = function (b) {
    return sec('faq', b.bg, 'faq', '<div class="wrap">' + h2(b.title) + (b.img ? img(b.img, 'faq-pic rv') : '') + '<div class="faq-list">' +
      b.items.map(function (f, i) {
        return '<details class="faq-item rv"' + (i === 0 ? ' open' : '') + '><summary><span class="faq-q">' + icon(f.icon, 'faq-ic') + '<span>' + f.q + '</span></span><i class="pm" aria-hidden="true"></i></summary>' +
          '<div class="faq-a"><p>' + f.a + '</p></div></details>';
      }).join('') + '</div></div>');
  };

  R.cta = function (c) {
    return sec('buy', c.bg, 'cta', '<div class="paws" aria-hidden="true"></div><div class="wrap cta-grid">' +
      '<div class="cta-l"><h2 class="cta-h rv">' + c.title + '</h2><p class="cta-p rv">' + c.text + '</p>' +
        '<ul class="cta-chips">' + c.chips.map(function (ch) { return '<li class="chip rv">' + icon(ch.icon, 'chip-ic') + '<span>' + ch.text + '</span></li>'; }).join('') + '</ul>' +
        btn(c.button) + '</div>' +
      '<div class="cta-r rv"><span class="cta-circle"></span>' + img(c.photo, 'cta-photo' + (c.photo && c.photo.card ? ' is-card' : '') + (c.photo && c.photo.device ? ' is-device' : '')) + deco('pencil', 'd-cta') + '</div></div>');
  };

  R.footer = function (b) {
    return '<footer class="foot"><div class="wrap">' + logo() + '<span>' + b.text + '</span>' +
      (b.sub ? '<span class="foot-sub">' + b.sub + '</span>' : '') +
      (b.links ? '<nav class="foot-links" aria-label="Контакты">' + b.links.map(function (l) { return '<a' + attrs(l.href) + '>' + l.text + '</a>'; }).join('') + '</nav>' : '') +
    '</div></footer>';
  };

  /* ---------- render ---------- */
  root.innerHTML = S.pages.map(function (key) { var b = S.blocks[key]; return R[b.type](b, key); }).join('') +
    '<dialog class="lb" aria-label="Картинка крупно"><button type="button" class="lb-x" aria-label="Закрыть">' + icon('close') + '</button><img alt=""></dialog>';

  /* ---------- behaviour ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = 'IntersectionObserver' in window;
  function all(q) { return [].slice.call(document.querySelectorAll(q)); }

  // появление при прокрутке
  if (!reduce && io) {
    document.documentElement.classList.add('anim');
    var rio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    all('.rv').forEach(function (el) { rio.observe(el); });
  }
  all('.aud-grid, .plat-grid, .why-points, .tl-list, .fmt-grid, .gal-grid, .tar-grid, .faq-list, .cta-chips, .mods, .pain-list, .pay-grid').forEach(function (g) {
    var k = 0;
    [].forEach.call(g.children, function (c) { if (c.classList.contains('rv') && !c.classList.contains('mods-line')) { c.style.setProperty('--d', (k % 4) * 80 + 'ms'); k++; } });
  });

  // счётчики
  if (!reduce && io) {
    var nums = all('.facts b, .price b').filter(function (b) { return /^\d+\+?( €)?$/.test(b.textContent.trim()); });
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; cio.unobserve(e.target);
        var b = e.target, m = b.textContent.trim().match(/^(\d+)(.*)$/), to = +m[1], tail = m[2], t0 = null;
        b.style.minWidth = b.offsetWidth + 'px'; b.classList.add('count');
        requestAnimationFrame(function step(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + tail; if (k < 1) requestAnimationFrame(step); });
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    nums.forEach(function (b) { cio.observe(b); });
  }

  // вопросы: плавно, открыт один
  var items = all('.faq-item');
  function close(d) {
    var a = d.querySelector('.faq-a');
    a.style.height = a.scrollHeight + 'px'; void a.offsetHeight; a.style.height = '0px';
    d.classList.remove('is-open');
    setTimeout(function () { if (!d.classList.contains('is-open')) { d.open = false; a.style.height = ''; } }, 300);
  }
  items.forEach(function (d) {
    var s = d.querySelector('summary'), a = d.querySelector('.faq-a');
    if (d.open) d.classList.add('is-open');
    s.addEventListener('click', function (e) {
      if (reduce) return;
      e.preventDefault();
      if (d.classList.contains('is-open')) return close(d);
      items.forEach(function (o) { if (o !== d && o.classList.contains('is-open')) close(o); });
      d.open = true; d.classList.add('is-open'); a.style.height = '0px'; void a.offsetHeight; a.style.height = a.scrollHeight + 'px';
      setTimeout(function () { if (d.classList.contains('is-open')) a.style.height = ''; }, 300);
    });
  });

  // видео: без звука, играет, пока видно; по нажатию пауза
  function start(b) {
    var im = b.querySelector('img'), v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.poster = im.src; v.src = b.getAttribute('data-src'); v.width = im.width; v.height = im.height; v.className = 'gal-img';
    v.setAttribute('aria-label', im.alt);
    im.replaceWith(v); b.classList.add('on');
    return v;
  }
  var vids = all('.vid');
  vids.forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.querySelector('video') || start(b);
      if (v.paused || !b.dataset.seen) { b.dataset.seen = '1'; delete b.dataset.stop; v.play().catch(function () {}); b.classList.add('on'); }
      else { b.dataset.stop = '1'; v.pause(); b.classList.remove('on'); }
    });
  });
  if (!reduce && io) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var b = e.target, v = b.querySelector('video');
        if (b.dataset.stop) return;
        if (e.isIntersecting) { v = v || start(b); b.dataset.seen = '1'; b.classList.add('on'); v.play().catch(function () { b.classList.remove('on'); }); }
        else if (v) v.pause();
      });
    }, { threshold: .5 });
    vids.forEach(function (b) { vio.observe(b); });
  }

  // картинки и отзывы крупно
  var lb = document.querySelector('.lb'), lbImg = lb.querySelector('img');
  all('.zoom').forEach(function (b) {
    b.addEventListener('click', function () {
      var im = b.querySelector('img'); lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt; lb.showModal();
    });
  });
  lb.addEventListener('click', function (e) { if (e.target !== lbImg) lb.close(); });

  // ещё отзывы
  var more = document.querySelector('.more-btn');
  if (more) more.addEventListener('click', function () { document.querySelector('.rev-cols').classList.add('open'); more.hidden = true; });

  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
})();
