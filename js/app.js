/* =====================================================================
   CATÁLOGO OPS! — LÓGICA DA PÁGINA
   Monta o menu, os cards de categoria e as seções a partir de
   window.CATALOGO (js/produtos.js). Não é preciso mexer aqui para
   adicionar produtos ou categorias.
   ===================================================================== */

(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CAT = window.CATALOGO || [];
  const EMP = window.EMPRESA || {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ícones das categorias (traço, 24px) ---------- */
  const ICONS = {
    acai: '<path d="M6 9h12l-1.2 10.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8Z"/><path d="M5 9h14"/><path d="M8.5 9c0-2.5 1.6-4 3.5-4s3.5 1.5 3.5 4"/><circle cx="12" cy="4" r="1"/>',
    polpas: '<path d="M12 21c4 0 7-3 7-7.2C19 9.5 15 5.6 12 3 9 5.6 5 9.5 5 13.8 5 18 8 21 12 21Z"/><path d="M9.5 14.5a3 3 0 0 0 2.5 2.5"/>',
    embalagens: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
    queijos: '<path d="M3 17 14 5l7 7v5Z"/><path d="M3 17h18"/><circle cx="10" cy="14" r="1.3"/><circle cx="15.5" cy="13" r="1"/>',
    bebidas: '<path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3Z"/><path d="M8 12h8"/>',
    sorvete: '<path d="M7 10a5 5 0 0 1 10 0"/><path d="M6 10h12l-6 11Z"/><path d="m9 13 4 4M12 11.5l3 3"/>',
    padrao: '<rect x="4" y="4" width="16" height="16" rx="3"/>'
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.padrao}</svg>`;

  const ativos = CAT.filter(c => c.status === 'ativo');
  const contar = (c) => c.grupos.reduce((n, g) => n + g.produtos.length, 0);
  const esc = (s) => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

  /* ---------- contatos ---------- */
  const waURL = `https://wa.me/${EMP.whatsapp}?text=${encodeURIComponent('Olá! Vi o catálogo da Ops! e gostaria de mais informações.')}`;
  $$('[data-wa]').forEach(a => { a.href = waURL; a.target = '_blank'; a.rel = 'noopener'; });
  $('#ctPhone').textContent = EMP.telefone || '';
  $('#ctAddress').textContent = EMP.endereco || '';
  $('#ctCity').textContent = EMP.cidade || '';
  $('#mapLink').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Quintino Bocaiúva 03, Centro, Carangola MG');
  $('#year').textContent = new Date().getFullYear();

  /* ---------- números do hero ---------- */
  $('#factProdutos').textContent = ativos.reduce((n, c) => n + contar(c), 0);
  $('#factCategorias').textContent = CAT.length;

  /* ---------- menu (desktop e mobile) ---------- */
  const navItems = CAT.map(c => ({ href: '#' + c.id, label: c.nome, soon: c.status !== 'ativo' }));
  navItems.push({ href: '#contato', label: 'Contato' });
  $('#navList').innerHTML = navItems.map(i =>
    `<li><a href="${i.href}" class="nav__link">${esc(i.label)}${i.soon ? '<span class="soon-dot" title="Em breve"></span>' : ''}</a></li>`).join('');
  $('#mobileList').innerHTML = navItems.map((i, n) =>
    `<li style="--i:${n}"><a href="${i.href}"><span>${esc(i.label)}</span>${i.soon ? '<em>Em breve</em>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'}</a></li>`).join('');

  /* ---------- cards de categoria ---------- */
  // até 3 produtos diferentes de cada categoria, para a vitrine do card
  const vitrine = (c) => {
    const vistos = new Set(); const out = [];
    c.grupos.forEach(g => g.produtos.forEach(p => {
      const k = p.imagem || p.ilustracao;
      if (k && !vistos.has(k) && out.length < 3) { vistos.add(k); out.push(p); }
    }));
    return out.map((p, j) => `<span class="cat-card__pic" style="--j:${j}">${p.imagem
      ? `<img src="${esc(p.imagem)}" alt="" loading="lazy" decoding="async">`
      : window.ILUSTRACAO(p.ilustracao, 1)}</span>`).join('');
  };
  const emBreve = CAT.filter(c => c.status !== 'ativo');
  $('#catsGrid').innerHTML = ativos.map((c, i) => {
    const n = contar(c);
    const soon = false;
    const thumbs = c.grupos.slice(0, 5).map(g => `<span>${esc(g.rotulo)}</span>`).join('');
    return `
      <a class="cat-card" href="#${c.id}" data-reveal style="--d:${i * 70}ms">
        <span class="cat-card__pics" aria-hidden="true">${vitrine(c)}</span>
        <span class="cat-card__icon">${icon(c.icone)}</span>
        <span class="cat-card__body">
          <strong>${esc(c.nome)}</strong>
          <span>${esc(c.resumo || '')}</span>
        </span>
        <span class="cat-card__chips">${thumbs}</span>
        <span class="cat-card__foot">
          <em>${soon ? 'Em breve' : n + ' produtos'}</em>
          <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </a>`;
  }).join('') + (emBreve.length ? `
      <div class="cats__soon" data-reveal style="--d:${ativos.length * 70}ms">
        <span class="cats__soon-label">Em breve</span>
        ${emBreve.map(c => `<a class="soon-pill" href="#${c.id}">${icon(c.icone)}<span>${esc(c.nome)}</span></a>`).join('')}
        <a class="cats__soon-wa" data-wa href="#">Perguntar no WhatsApp</a>
      </div>` : '');
  $$('#catsGrid [data-wa]').forEach(a => { a.href = waURL; a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- barra de categorias do catálogo ---------- */
  /* cápsula: cada aba leva a miniatura do primeiro produto com foto; uma pílula desliza até a aba ativa */
  const thumbOf = (c) => {
    for (const g of c.grupos) for (const p of g.produtos) if (p.imagem && p.estilo !== 'foto') return p.imagem;
    return null;
  };
  $('#catbarTabs').innerHTML = '<span class="tabs-pill" aria-hidden="true"></span>' + CAT.map(c => {
    const t = thumbOf(c);
    const pic = t ? `<span class="tab__thumb"><img src="${esc(t)}" alt="" loading="lazy" decoding="async"></span>`
                  : `<span class="tab__thumb is-icon">${icon(c.icone)}</span>`;
    return `<a role="listitem" class="tab ${c.status !== 'ativo' ? 'is-soon' : ''}" href="#${c.id}" data-tab="${c.id}">${pic}<span>${esc(c.nome)}</span></a>`;
  }).join('');
  const pill = $('#catbarTabs .tabs-pill');
  const movePill = (instant) => {
    const act = $('.tab.is-active');
    if (!act) { pill.style.opacity = 0; return; }
    if (instant) pill.style.transition = 'none';
    pill.style.width = act.offsetWidth + 'px';
    pill.style.transform = `translateX(${act.offsetLeft}px)`;
    pill.style.opacity = 1;
    if (instant) { pill.offsetWidth; pill.style.transition = ''; }
  };
  window.addEventListener('resize', () => movePill(true));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => movePill(true));

  /* ---------- título do topo: palavras entram uma a uma, depois um brilho passa ---------- */
  const title = $('#heroTitle');
  if (title) {
    const txt = title.textContent.trim();
    title.setAttribute('aria-label', txt);
    title.innerHTML = txt.split(/\s+/).map((w, i) =>
      `<span class="w" aria-hidden="true" style="--i:${i}"><span>${esc(w)}</span></span>`).join(' ');
    const shine = () => { title.classList.remove('is-shine'); title.offsetWidth; title.classList.add('is-shine'); };
    if (!reduce) {
      setTimeout(shine, 1300);
      title.addEventListener('pointerenter', shine);
    }
  }

  /* ---------- seções e cards de produto ---------- */
  const media = (p, cat) => {
    if (p.imagem) {
      return `<img src="${esc(p.imagem)}" alt="${esc(p.nome + ' ' + p.volume)}" loading="lazy" decoding="async">`;
    }
    const tipo = p.ilustracao || 'acai';
    const tag = cat.id === 'embalagens' ? '' : '<span class="media__soon">Foto em breve</span>';
    return `<div class="media__art">${window.ILUSTRACAO(tipo, p.escala)}</div>${tag}`;
  };

  const PROD = {};   // chave → produto, usado pelo carrinho
  const card = (p, cat, idx) => {
    const busca = norm([p.nome, p.volume, p.marca, p.descricao, cat.nome].join(' '));
    const key = `${cat.id}|${p.nome}|${p.volume}|${p.marca || ''}`;
    PROD[key] = { nome: p.nome, volume: p.volume, marca: p.marca || '', imagem: p.imagem, cat: cat.nome };
    return `
      <article class="card" data-search="${esc(busca)}" data-key="${esc(key)}" data-reveal style="--d:${(idx % 6) * 60}ms">
        <div class="card__media ${p.imagem ? 'has-photo' : 'is-art'}${p.estilo === 'foto' ? ' is-framed' : ''}${p.estilo === 'branco' ? ' is-white' : ''}">
          ${media(p, cat)}
          <span class="card__size">${esc(p.volume.length > 8 ? '' : p.volume)}</span>
        </div>
        <div class="card__body">
          ${p.marca ? `<p class="card__brand">${esc(p.marca)}</p>` : ''}
          <h4 class="card__title">${esc(p.nome)}</h4>
          <p class="card__meta">${esc(p.volume)}</p>
          ${p.descricao ? `<p class="card__desc">${esc(p.descricao)}</p>` : ''}
          <div class="card__cart" data-cart-slot></div>
        </div>
      </article>`;
  };

  $('#sections').innerHTML = CAT.map((c, ci) => {
    const soon = c.status !== 'ativo';
    const head = `
      <header class="cat-head">
        <div class="cat-head__title">
          <span class="cat-head__icon">${icon(c.icone)}</span>
          <div>
            <p class="kicker">${String(ci + 1).padStart(2, '0')} · Categoria</p>
            <h2>${esc(c.nome)}</h2>
          </div>
        </div>
        <p class="cat-head__text">${esc(c.resumo || '')}${c.aviso ? ` <span class="note">${esc(c.aviso)}</span>` : ''}</p>
      </header>`;

    if (soon) {
      return `
        <section class="cat-section cat-section--soon" id="${c.id}" data-cat="${c.id}">
          <div class="wrap">
            ${head}
            <div class="soon-panel" data-reveal>
              <span class="soon-panel__icon">${icon(c.icone)}</span>
              <div>
                <strong>${esc(c.nome)} chegam em breve</strong>
                <p>Esta categoria está sendo preparada. Enquanto isso, pergunte pelo WhatsApp.</p>
              </div>
              <a class="btn btn--ghost" href="${waURL}" target="_blank" rel="noopener">Perguntar no WhatsApp</a>
            </div>
          </div>
        </section>`;
    }

    const prox = ativos[(ativos.indexOf(c) + 1) % ativos.length];
    const next = prox && prox !== c ? `
          <a class="cat-next" href="#${prox.id}">
            <span>Próxima categoria</span>
            <strong>${esc(prox.nome)}</strong>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </a>` : '';
    const chips = c.grupos.map(g => `<a class="chip" href="#${g.id}">${esc(g.rotulo)}<span>${g.produtos.length}</span></a>`).join('');
    const grupos = c.grupos.map(g => `
      <div class="group" id="${g.id}" data-group>
        <div class="group__head">
          <h3>${esc(g.titulo)}</h3>
          <span class="group__count">${g.produtos.length} ${g.produtos.length === 1 ? 'item' : 'itens'}</span>
        </div>
        <div class="grid">${g.produtos.map((p, i) => card(p, c, i)).join('')}</div>
      </div>`).join('');

    return `
      <section class="cat-section" id="${c.id}" data-cat="${c.id}">
        <div class="wrap">
          ${head}
          <nav class="chips" aria-label="Tamanhos de ${esc(c.nome)}">${chips}</nav>
          ${grupos}
          ${next}
        </div>
      </section>`;
  }).join('');

  /* ---------- uma categoria por vez ---------- */
  const secOf = (el) => el && el.closest('.cat-section');
  const doHash = secOf(document.getElementById(decodeURIComponent(location.hash.slice(1)) || '_'));
  let atual = doHash ? doHash.dataset.cat : (ativos[0] || CAT[0] || {}).id;
  function mostrar(id) {
    atual = id;
    $$('.cat-section').forEach(s => s.classList.toggle('is-off', s.dataset.cat !== id));
    $$('.tab').forEach(t => {
      const on = t.dataset.tab === id;
      t.classList.toggle('is-active', on);
      if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    movePill();
  }
  mostrar(atual);
  movePill(true);

  /* ---------- animação de entrada (uma vez) ---------- */
  const revealAll = () => $$('[data-reveal]').forEach(el => el.classList.add('is-in'));
  if (reduce || !('IntersectionObserver' in window)) {
    revealAll();
  } else {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-reveal]').forEach(el => io.observe(el));
  }
  requestAnimationFrame(() => document.documentElement.classList.add('is-loaded'));

  /* ---------- busca ---------- */
  const search = $('#search');
  const heroSearch = $('#heroSearch');
  const status = $('#searchStatus');
  const empty = $('#emptyState');
  const cards = $$('.card');

  function runSearch(q) {
    const t = norm(q);
    const terms = t.split(' ').filter(Boolean);
    let total = 0;
    cards.forEach(c => {
      const ok = !terms.length || terms.every(w => c.dataset.search.includes(w));
      c.hidden = !ok;
      if (ok) { total++; c.classList.add('is-in'); }
    });
    $$('[data-group]').forEach(g => { g.hidden = !$$('.card', g).some(c => !c.hidden); });
    $$('.cat-section').forEach(s => {
      const hasGroups = $$('[data-group]', s).length > 0;
      s.hidden = terms.length > 0 && (!hasGroups || $$('[data-group]', s).every(g => g.hidden));
      const ch = $('.chips', s); if (ch) ch.hidden = terms.length > 0;
    });
    document.body.classList.toggle('is-searching', terms.length > 0);
    status.hidden = !terms.length || total === 0;
    status.innerHTML = terms.length ? `<strong>${total}</strong> ${total === 1 ? 'produto encontrado' : 'produtos encontrados'} para “${esc(q.trim())}”` : '';
    empty.hidden = !(terms.length && total === 0);
  }

  let tmr;
  search.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => runSearch(search.value), 90); heroSearch.value = search.value; });
  heroSearch.addEventListener('input', () => { search.value = heroSearch.value; runSearch(heroSearch.value); });
  heroSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); goCatalog(true); }
  });
  $('.hero-search .btn').addEventListener('click', (e) => { e.preventDefault(); goCatalog(!!heroSearch.value); });

  function goCatalog(focus) {
    const top = $('#catalogo').getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    if (focus) setTimeout(() => search.focus({ preventScroll: true }), reduce ? 0 : 500);
  }

  $('#clearSearch').addEventListener('click', () => { search.value = heroSearch.value = ''; runSearch(''); search.focus(); });
  $('#openSearch').addEventListener('click', () => { goCatalog(true); });

  /* ---------- modo noturno: o novo tema se espalha em círculo a partir do botão ---------- */
  const themeBtn = $('#themeBtn');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const syncTheme = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Voltar ao modo claro' : 'Ativar modo noturno');
    if (themeMeta) themeMeta.content = dark ? '#0A1120' : '#E11D2E';
  };
  const setTheme = (dark) => {
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('ops-tema', dark ? 'escuro' : 'claro'); } catch (e) {}
    syncTheme();
  };
  syncTheme();
  themeBtn.addEventListener('click', () => {
    if (themeBtn.dataset.busy) return;
    const dark = document.documentElement.dataset.theme !== 'dark';
    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const de = `circle(0px at ${x}px ${y}px)`, ate = `circle(${raio}px at ${x}px ${y}px)`;
    const DUR = 800, EASE = 'cubic-bezier(.65,0,.35,1)';
    themeBtn.dataset.busy = '1';
    const fim = () => { delete themeBtn.dataset.busy; };

    // navegadores modernos: a página nova aparece dentro do círculo que cresce
    if (document.startViewTransition) {
      const t = document.startViewTransition(() => setTheme(dark));
      t.ready.then(() => {
        document.documentElement.animate({ clipPath: [de, ate] },
          { duration: DUR, easing: EASE, pseudoElement: '::view-transition-new(root)' });
      }).catch(() => {});
      t.finished.finally(fim);
      return;
    }

    // plano B: um círculo com a cor do novo tema cobre a tela e depois some
    const onda = document.createElement('div');
    onda.setAttribute('aria-hidden', 'true');
    onda.style.cssText = `position:fixed;inset:0;z-index:9999;pointer-events:none;background:${dark ? '#0A1120' : '#FFFFFF'};clip-path:${de}`;
    document.body.appendChild(onda);
    onda.animate({ clipPath: [de, ate] }, { duration: DUR, easing: EASE, fill: 'forwards' }).finished.then(() => {
      setTheme(dark);
      return onda.animate({ opacity: [1, 0] }, { duration: 300, fill: 'forwards' }).finished;
    }).finally(() => { onda.remove(); fim(); });
  });

  document.addEventListener('keydown', (e) => {
    const typing = /input|textarea/i.test(document.activeElement.tagName);
    if (e.key === '/' && !typing) { e.preventDefault(); goCatalog(true); }
    if (e.key === 'Escape' && document.activeElement === search && search.value) { search.value = heroSearch.value = ''; runSearch(''); }
  });

  /* ---------- rolagem suave com compensação do cabeçalho ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    if (search.value) { search.value = heroSearch.value = ''; runSearch(''); }
    closeMenu();
    const sec = secOf(el);
    if (sec) mostrar(sec.dataset.cat);
    // categoria inteira: rola até o topo do catálogo (abas visíveis); grupo: até o próprio grupo
    const alvo = sec === el ? $('#catalogo') : el;
    const offset = alvo.closest('#catalogo') && alvo.id !== 'catalogo' ? 132 : 72;
    const top = id === 'inicio' ? 0 : alvo.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + id);
  });

  /* ---------- menu mobile ---------- */
  const menuBtn = $('#menuBtn');
  const menu = $('#mobileMenu');
  function openMenu() {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Fechar menu');
    document.body.classList.add('menu-open');
  }
  function closeMenu() {
    if (menu.hidden) return;
    menu.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
    document.body.classList.remove('menu-open');
    setTimeout(() => { menu.hidden = true; }, reduce ? 0 : 220);
  }
  menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 1160) closeMenu(); });

  /* ---------- cabeçalho, barra fixa, voltar ao topo, aba ativa ---------- */
  const topbar = $('.topbar');
  const catbar = $('#catbar');
  const toTop = $('#toTop');
  const navLinks = $$('.nav__link');

  function onScroll() {
    const y = window.scrollY;
    topbar.classList.toggle('is-scrolled', y > 8);
    toTop.classList.toggle('is-visible', y > 900);
    const cb = catbar.getBoundingClientRect().top;
    catbar.classList.toggle('is-stuck', cb <= 72.5);

    const noCatalogo = $('#catalogo').getBoundingClientRect().top < 200;
    const contact = $('#contato').getBoundingClientRect().top < 300;
    const current = noCatalogo && !contact && !document.body.classList.contains('is-searching') ? atual : null;
    navLinks.forEach(l => {
      const h = l.getAttribute('href').slice(1);
      l.classList.toggle('is-active', contact ? h === 'contato' : h === current);
    });
    const act = $('.tab.is-active');
    if (act && window.innerWidth < 760) {
      const wrap = $('#catbarTabs');
      const x = act.offsetLeft - 16;
      if (Math.abs(wrap.scrollLeft - x) > 40) wrap.scrollTo({ left: x, behavior: 'smooth' });
    }
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- 3D: inclinação dos cards e palco do hero ---------- */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tilt = (sel, max) => {
      document.addEventListener('pointermove', (e) => {
        const el = e.target.closest && e.target.closest(sel);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.classList.add('is-tilting');
        el.style.setProperty('--ry', ((x - .5) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--rx', ((.5 - y) * 2 * max).toFixed(2) + 'deg');
        el.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      }, { passive: true });
      document.addEventListener('pointerout', (e) => {
        const el = e.target.closest && e.target.closest(sel);
        if (!el || el.contains(e.relatedTarget)) return;
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
      });
    };
    tilt('.card', 7);
    tilt('.cat-card', 5);

    const stage = $('.stage'), hero = $('.hero');
    if (stage && hero) {
      hero.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        stage.classList.add('is-3d');
        stage.style.setProperty('--sy', (x * 22).toFixed(2) + 'deg');
        stage.style.setProperty('--sx', (-y * 16).toFixed(2) + 'deg');
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        stage.classList.remove('is-3d');
        stage.style.setProperty('--sx', '0deg'); stage.style.setProperty('--sy', '0deg');
      });
    }
  }

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* =================================================================
     CARRINHO — lista de produtos para pedir preços pelo WhatsApp.
     Não há preços no site: o botão final abre o WhatsApp com a lista.
     ================================================================= */
  const CART_KEY = 'ops-carrinho-v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]').filter(i => PROD[i.key] && i.qtd > 0); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} };
  const qtdDe = (key) => (cart.find(i => i.key === key) || {}).qtd || 0;
  const totalItens = () => cart.reduce((n, i) => n + i.qtd, 0);

  const ICON_CART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20.5 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>';
  const ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true" class="wa-ico"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/><path d="M8.8 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.5 2.4.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4 0 .5-.2 1.4-1.1 1.8-.8.4-1.8.3-3.3-.4a9.6 9.6 0 0 1-3.8-3.7c-.8-1.4-.6-2.6-.3-3.3Z" fill="currentColor" stroke="none"/></svg>';

  const stepper = (key, q, small) => `
    <div class="qty${small ? ' qty--sm' : ''}" data-key="${esc(key)}">
      <button type="button" data-act="menos" aria-label="Diminuir quantidade">${q === 1 && !small ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>'}</button>
      <output aria-live="polite">${q}</output>
      <button type="button" data-act="mais" aria-label="Aumentar quantidade"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
    </div>`;

  const slotHTML = (key) => {
    const q = qtdDe(key);
    return q
      ? `<div class="card__cart-on">${stepper(key, q)}<span class="card__cart-tag">no carrinho</span></div>`
      : `<button type="button" class="card__add" data-act="add" data-key="${esc(key)}">${ICON_CART}<span>Adicionar<span class="xs-hide"> ao carrinho</span></span></button>`;
  };
  const renderSlot = (key) => {
    $$('.card').forEach(c => { if (c.dataset.key === key) $('[data-cart-slot]', c).innerHTML = slotHTML(key); });
  };
  $$('.card').forEach(c => { $('[data-cart-slot]', c).innerHTML = slotHTML(c.dataset.key); });

  /* botão do carrinho no topo + barra flutuante */
  const cta = $('#ctaHeader');
  const cartBtn = document.createElement('button');
  cartBtn.type = 'button'; cartBtn.className = 'icon-btn cart-btn'; cartBtn.id = 'cartBtn';
  cartBtn.setAttribute('aria-controls', 'cartPanel');
  cartBtn.innerHTML = ICON_CART + '<span class="cart-btn__n" hidden></span>';
  cta.parentNode.insertBefore(cartBtn, cta);

  const bar = document.createElement('button');
  bar.type = 'button'; bar.className = 'cart-bar'; bar.setAttribute('aria-controls', 'cartPanel');
  document.body.appendChild(bar);

  /* painel lateral */
  const shade = document.createElement('div');
  shade.className = 'cart-shade'; shade.hidden = true;
  const panel = document.createElement('aside');
  panel.className = 'cart'; panel.id = 'cartPanel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-labelledby', 'cartTitle');
  panel.innerHTML = `
    <header class="cart__head">
      <div>
        <h2 id="cartTitle">Seu carrinho</h2>
        <p>Escolha os produtos e peça os preços pelo WhatsApp.</p>
      </div>
      <button type="button" class="icon-btn" data-act="fechar" aria-label="Fechar carrinho"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </header>
    <div class="cart__body"><ul class="cart__list" id="cartList"></ul>
      <div class="cart__empty" id="cartEmpty">
        <span class="cart__empty-ico">${ICON_CART}</span>
        <strong>Seu carrinho está vazio</strong>
        <p>Toque em “Adicionar ao carrinho” nos produtos que você quer orçar.</p>
        <button type="button" class="btn btn--ghost btn--sm" data-act="fechar">Ver produtos</button>
      </div>
    </div>
    <footer class="cart__foot" id="cartFoot">
      <label class="cart__field"><span>Seu nome ou estabelecimento <em>(opcional)</em></span>
        <input id="cartNome" type="text" autocomplete="organization" maxlength="80" placeholder="Ex.: Açaiteria do João"></label>
      <button type="button" class="btn btn--wa btn--block" data-act="enviar">${ICON_WA}<span>Pedir preços no WhatsApp</span></button>
      <button type="button" class="cart__clear" data-act="limpar">Esvaziar carrinho</button>
    </footer>`;
  document.body.append(shade, panel);

  const nomeIn = $('#cartNome', panel);
  try { nomeIn.value = localStorage.getItem(CART_KEY + '-nome') || ''; } catch (e) {}
  nomeIn.addEventListener('input', () => { try { localStorage.setItem(CART_KEY + '-nome', nomeIn.value); } catch (e) {} });

  const renderCart = () => {
    const n = totalItens();
    const badge = $('.cart-btn__n', cartBtn);
    badge.hidden = !n; badge.textContent = n > 99 ? '99+' : n;
    cartBtn.setAttribute('aria-label', n ? `Abrir carrinho, ${n} ${n === 1 ? 'item' : 'itens'}` : 'Abrir carrinho');
    bar.innerHTML = `${ICON_CART}<span><strong>${n} ${n === 1 ? 'item' : 'itens'}</strong><span class="xs-hide"> no carrinho</span></span><em>Pedir preços</em>`;
    bar.classList.toggle('is-visible', n > 0);
    document.body.classList.toggle('has-cart', n > 0);
    $('#cartList', panel).innerHTML = cart.map(i => {
      const p = PROD[i.key];
      return `<li class="cart-item">
        <span class="cart-item__pic">${p.imagem ? `<img src="${esc(p.imagem)}" alt="" loading="lazy">` : ICON_CART}</span>
        <div class="cart-item__txt">
          ${p.marca ? `<small>${esc(p.marca)}</small>` : ''}
          <strong>${esc(p.nome)}</strong>
          <span>${esc(p.volume)}</span>
        </div>
        ${stepper(i.key, i.qtd, true)}
        <button type="button" class="cart-item__rm" data-act="remover" data-key="${esc(i.key)}" aria-label="Remover ${esc(p.nome)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      </li>`;
    }).join('');
    $('#cartEmpty', panel).hidden = n > 0;
    $('#cartFoot', panel).hidden = n === 0;
    $('.cart__head p', panel).textContent = n
      ? `${cart.length} ${cart.length === 1 ? 'produto' : 'produtos'} · ${n} ${n === 1 ? 'unidade' : 'unidades'}. Os preços chegam pelo WhatsApp.`
      : 'Escolha os produtos e peça os preços pelo WhatsApp.';
  };

  const mudar = (key, delta) => {
    let it = cart.find(i => i.key === key);
    if (!it && delta > 0) { it = { key, qtd: 0 }; cart.push(it); }
    if (!it) return;
    it.qtd = Math.min(999, it.qtd + delta);
    if (it.qtd <= 0) cart = cart.filter(i => i !== it);
    save(); renderSlot(key); renderCart();
  };
  const pulse = () => {
    if (reduce) return;
    [cartBtn, bar].forEach(el => { el.classList.remove('is-pulse'); el.offsetWidth; el.classList.add('is-pulse'); });
  };

  /* cliques nos cards */
  $('#sections').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const key = b.dataset.key || (b.closest('.qty') || {}).dataset?.key;
    if (!key) return;
    if (b.dataset.act === 'add') {
      mudar(key, 1); pulse();
      const novo = $$('.card').find(c => c.dataset.key === key);
      const mais = novo && $('[data-act="mais"]', novo);
      if (mais) mais.focus({ preventScroll: true });
    } else if (b.dataset.act === 'mais') mudar(key, 1);
    else if (b.dataset.act === 'menos') {
      mudar(key, -1);
      if (!qtdDe(key)) { const c = $$('.card').find(c => c.dataset.key === key); const a = c && $('.card__add', c); if (a) a.focus({ preventScroll: true }); }
    }
  });

  /* abrir / fechar */
  let ultimoFoco = null;
  const abrir = () => {
    ultimoFoco = document.activeElement;
    shade.hidden = false; panel.hidden = false;
    requestAnimationFrame(() => { shade.classList.add('is-open'); panel.classList.add('is-open'); });
    document.body.classList.add('cart-open');
    cartBtn.setAttribute('aria-expanded', 'true');
    setTimeout(() => $('[data-act="fechar"]', panel).focus(), reduce ? 0 : 80);
  };
  const fechar = () => {
    shade.classList.remove('is-open'); panel.classList.remove('is-open');
    document.body.classList.remove('cart-open');
    cartBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => { shade.hidden = true; panel.hidden = true; }, reduce ? 0 : 320);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true });
  };
  cartBtn.addEventListener('click', abrir);
  bar.addEventListener('click', abrir);
  shade.addEventListener('click', fechar);
  document.addEventListener('keydown', (e) => {
    if (panel.hidden) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'Tab') {
      const f = $$('button, input, a[href]', panel).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  const mensagem = () => {
    const linhas = cart.map(i => {
      const p = PROD[i.key];
      return `• ${i.qtd}x ${p.nome} — ${p.volume}${p.marca ? ` (${p.marca})` : ''}`;
    });
    const nome = nomeIn.value.trim();
    return ['Olá, Ops! Distribuidora! Montei um carrinho no catálogo e gostaria de saber os preços destes produtos:', '', ...linhas, '',
      nome ? `Nome/estabelecimento: ${nome}` : '', 'Obrigado!'].filter((l, idx, arr) => !(l === '' && arr[idx - 1] === '')).join('\n');
  };

  panel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    const key = b.dataset.key || (b.closest('.qty') || {}).dataset?.key;
    if (act === 'fechar') fechar();
    else if (act === 'mais') mudar(key, 1);
    else if (act === 'menos') mudar(key, -1);
    else if (act === 'remover') { const it = cart.find(i => i.key === key); if (it) mudar(key, -it.qtd); }
    else if (act === 'limpar') {
      const keys = cart.map(i => i.key); cart = []; save(); keys.forEach(renderSlot); renderCart();
    } else if (act === 'enviar') {
      if (!cart.length) return;
      window.open(`https://wa.me/${EMP.whatsapp}?text=${encodeURIComponent(mensagem())}`, '_blank', 'noopener');
    }
    if (!panel.hidden && !cart.length && act !== 'fechar') { const v = $('#cartEmpty [data-act="fechar"]', panel); if (v) v.focus(); }
  });

  renderCart();
})();
