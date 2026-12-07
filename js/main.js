/* AV Serviços | Refrigeração — interações (JavaScript puro, sem dependências) */
(function () {
  'use strict';

  var WA_NUMBER = '5545920008948';
  var doc = document.documentElement;
  var header = document.querySelector('.site-header');

  /* Header: estado ao rolar + barra de progresso */
  var progress = document.querySelector('.scroll-progress');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progress) {
      var h = doc.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menu mobile */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');
  function setNav(open) {
    doc.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setNav(!doc.classList.contains('nav-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && doc.classList.contains('nav-open')) { setNav(false); toggle.focus(); }
    });
    window.matchMedia('(min-width:861px)').addEventListener('change', function () { setNav(false); });
  }

  /* Reveal ao rolar */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Contadores (apenas números reais do escopo do site) */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, end = parseInt(el.getAttribute('data-count'), 10), suffix = el.getAttribute('data-suffix') || '';
        co.unobserve(el);
        if (reduce) { el.textContent = end + suffix; return; }
        var start = null, dur = 1300;
        (function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  }

  /* Tabs (tipos de manutenção) */
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var activate = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) { panel.classList.toggle('is-active', on); panel.hidden = !on; }
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (e) {
        var k = e.key, n = null;
        if (k === 'ArrowDown' || k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowUp' || k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); activate(n, true); }
      });
    });
  }

  /* Mapa: só carrega o iframe do Google após o clique (privacidade e desempenho) */
  var mapBtn = document.getElementById('loadMap');
  if (mapBtn) {
    mapBtn.addEventListener('click', function () {
      var box = mapBtn.closest('.map');
      var src = box.getAttribute('data-src');
      var f = document.createElement('iframe');
      f.src = src;
      f.title = 'Mapa com a localização da AV Serviços | Refrigeração em Cascavel-PR';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('allowfullscreen', '');
      box.innerHTML = '';
      box.appendChild(f);
    });
  }

  /* Formulário -> WhatsApp (sem backend: nada é armazenado no site) */
  var form = document.getElementById('contactForm');
  if (form) {
    var status = document.getElementById('formStatus');
    var fields = {
      nome: { el: form.elements.nome, test: function (v) { return v.trim().length >= 3; } },
      telefone: { el: form.elements.telefone, test: function (v) { var d = v.replace(/\D/g, ''); return d.length >= 10 && d.length <= 13; } },
      segmento: { el: form.elements.segmento, test: function (v) { return v !== ''; } },
      mensagem: { el: form.elements.mensagem, test: function (v) { return v.trim().length >= 10; } }
    };
    function mark(key, ok) {
      var wrap = fields[key].el.closest('.field');
      wrap.classList.toggle('has-error', !ok);
      fields[key].el.setAttribute('aria-invalid', String(!ok));
    }
    Object.keys(fields).forEach(function (k) {
      fields[k].el.addEventListener('blur', function () { mark(k, fields[k].test(fields[k].el.value)); });
      fields[k].el.addEventListener('input', function () {
        if (fields[k].el.closest('.field').classList.contains('has-error')) mark(k, fields[k].test(fields[k].el.value));
      });
    });
    var tel = fields.telefone.el;
    tel.addEventListener('input', function () {
      var d = tel.value.replace(/\D/g, '').slice(0, 11), out = d;
      if (d.length > 2) out = '(' + d.slice(0, 2) + ') ' + d.slice(2);
      if (d.length > 7) out = '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
      tel.value = out;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      Object.keys(fields).forEach(function (k) {
        var ok = fields[k].test(fields[k].el.value);
        mark(k, ok);
        if (!ok && !firstBad) firstBad = fields[k].el;
      });
      if (firstBad) { status.textContent = 'Revise os campos destacados para continuar.'; firstBad.focus(); return; }
      var f = form.elements;
      var msg = 'Olá! Gostaria de um orçamento com a AV Serviços | Refrigeração.\n\n' +
        'Nome: ' + f.nome.value.trim() + '\n' +
        'Telefone: ' + f.telefone.value.trim() + '\n' +
        'Segmento: ' + f.segmento.value + '\n' +
        'Serviço: ' + (f.servico.value || 'Não informado') + '\n' +
        'Mensagem: ' + f.mensagem.value.trim();
      status.textContent = 'Abrindo o WhatsApp com a sua mensagem…';
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }

  /* Ano no rodapé */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
