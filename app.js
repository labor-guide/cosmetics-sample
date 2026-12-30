/* ==========================================================================
   윤슬 YOUNSEUL — app.js
   · 16개 언어 전환 (기본 한국어, 아랍어는 문단별 dir="rtl")
   · 제품 라인 탭 · 모바일 메뉴 · 헤더 스크롤 · 등장 모션 · 진행 바
   · 복제 방지: 우클릭/드래그/텍스트 선택/복사·저장 단축키 차단
   ========================================================================== */
(function () {
  'use strict';

  var SUPPORTED = ['ko', 'en', 'ja', 'zh', 'es', 'vi', 'th', 'id', 'tl', 'ar', 'de', 'fr', 'pt', 'ru', 'hi', 'tr'];
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-CN', es: 'es', vi: 'vi', th: 'th', id: 'id', tl: 'tl', ar: 'ar', de: 'de', fr: 'fr', pt: 'pt', ru: 'ru', hi: 'hi', tr: 'tr' };
  var LANG_NAME = {
    ko: '한국어', en: 'English', ja: '日本語', zh: '中文', es: 'Español',
    vi: 'Tiếng Việt', th: 'ไทย', id: 'Bahasa Indonesia', tl: 'Tagalog', ar: 'العربية',
    de: 'Deutsch', fr: 'Français', pt: 'Português', ru: 'Русский', hi: 'हिन्दी', tr: 'Türkçe'
  };

  var current = 'ko';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function t(key) {
    var dict = (window.I18N && window.I18N[current]) || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var ko = (window.I18N && window.I18N.ko) || {};
    return Object.prototype.hasOwnProperty.call(ko, key) ? ko[key] : key;
  }

  function setRtl(el, isRtl) {
    if (isRtl) el.setAttribute('dir', 'rtl'); else el.removeAttribute('dir');
  }

  /* ---------------- language ---------------- */
  function applyLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1 || !window.I18N || !window.I18N[lang]) lang = 'ko';
    current = lang;

    var html = document.documentElement;
    html.setAttribute('lang', HTML_LANG[lang]);
    html.setAttribute('data-lang', lang);
    if (lang === 'ar') html.setAttribute('dir', 'ltr'); else html.removeAttribute('dir');

    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', t('meta.title'));
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute('content', t('meta.desc'));

    var isRtl = (lang === 'ar');
    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
      setRtl(el, isRtl);
    });
    $$('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    $$('img[data-cap]').forEach(function (img) {
      img.setAttribute('alt', t(img.getAttribute('data-cap')));
    });
    $$('[data-lang]').forEach(function (btn) {
      if (btn.tagName === 'HTML') return;
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', on);
      if (btn.getAttribute('role') === 'option') btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var cur = $('#langCurrent');
    if (cur) cur.textContent = LANG_NAME[lang];

    if (persist !== false) {
      try { localStorage.setItem('younseul-lang', lang); } catch (e) {}
    }
  }

  /* ---------------- product tabs ---------------- */
  function showLine(id) {
    $$('.line-tab').forEach(function (b) {
      var on = b.getAttribute('data-line') === id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    $$('.line-panel').forEach(function (p) {
      var on = p.getAttribute('data-line') === id;
      p.classList.toggle('is-active', on);
      if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });
  }

  /* ---------------- motion ---------------- */
  function initMotion() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var reveals = $$('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      reveals.forEach(function (el) { io.observe(el); });
    }
    var bar = $('#scrollProgress');
    var ticking = false;
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
      }
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();
  }

  /* ---------------- copy guard (우클릭·드래그·복사 방지) ---------------- */
  function initCopyGuard() {
    var editable = function (el) {
      if (!el || !el.closest) return false;
      return !!el.closest('input, textarea, [contenteditable="true"]');
    };
    var interactive = function (el) {
      if (!el || !el.closest) return false;
      return !!el.closest('a, button, input, textarea, select, [contenteditable="true"]');
    };

    // 우클릭(컨텍스트 메뉴) — 링크·버튼 위에서는 그대로 허용
    document.addEventListener('contextmenu', function (e) {
      if (interactive(e.target)) return;
      e.preventDefault();
    });

    // 이미지 드래그 저장 막기
    document.addEventListener('dragstart', function (e) {
      if (editable(e.target)) return;
      if (e.target && (e.target.tagName === 'IMG' || (e.target.closest && e.target.closest('img, .ph, .vwrap')))) {
        e.preventDefault();
      }
    });

    // 텍스트 선택 막기 (입력칸 제외)
    document.addEventListener('selectstart', function (e) {
      if (editable(e.target)) return;
      e.preventDefault();
    });

    // 복사·잘라내기 막기 (입력칸 제외)
    document.addEventListener('copy', function (e) {
      if (editable(e.target)) return;
      e.preventDefault();
    });
    document.addEventListener('cut', function (e) {
      if (editable(e.target)) return;
      e.preventDefault();
    });

    // 저장·소스 보기 단축키 막기 (Ctrl/Cmd + S, U)
    document.addEventListener('keydown', function (e) {
      if (!(e.ctrlKey || e.metaKey)) return;
      var k = (e.key || '').toLowerCase();
      if (k === 's' || k === 'u') { e.preventDefault(); }
    });
  }

  /* ---------------- init ---------------- */
  function init() {
    // 초기 언어: ?lang= > 저장값 > ko
    var qs = '';
    try { qs = new URLSearchParams(window.location.search).get('lang') || ''; } catch (e) {}
    var saved = null;
    try { saved = localStorage.getItem('younseul-lang'); } catch (e) {}
    var initial = (SUPPORTED.indexOf(qs) !== -1) ? qs : ((saved && SUPPORTED.indexOf(saved) !== -1) ? saved : 'ko');
    applyLang(initial, false);

    // 언어 선택 드롭다운
    var picker = $('#langPicker'), langBtn = $('#langBtn');
    if (langBtn && picker) {
      langBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = picker.classList.toggle('open');
        langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      picker.addEventListener('click', function (e) {
        var opt = e.target.closest ? e.target.closest('.lang-opt') : null;
        if (!opt) return;
        applyLang(opt.getAttribute('data-lang'));
        picker.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('click', function (e) {
        if (!picker.contains(e.target)) {
          picker.classList.remove('open');
          langBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    // 푸터 언어 버튼
    $$('.foot-lang-list [data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });

    // 제품 라인 탭
    var tabs = $$('.line-tab');
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { showLine(b.getAttribute('data-line')); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[n].focus(); showLine(tabs[n].getAttribute('data-line'));
      });
    });
    var first = $('.line-tab.is-active');
    if (first) showLine(first.getAttribute('data-line'));

    // 모바일 메뉴
    var navToggle = $('#navToggle'), mobileNav = $('#mobileNav');
    if (navToggle && mobileNav) {
      navToggle.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.setAttribute('aria-label', t(open ? 'nav.closeAria' : 'nav.menuAria'));
      });
      $$('a', mobileNav).forEach(function (a) {
        a.addEventListener('click', function () {
          mobileNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', t('nav.menuAria'));
        });
      });
    }

    // 헤더 스크롤 상태
    var shell = $('#topShell');
    function onScroll() {
      if (!shell) return;
      shell.classList.toggle('is-scrolled', window.scrollY > 24);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Esc
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var openPicker = $('#langPicker');
        if (openPicker) { openPicker.classList.remove('open'); var lb = $('#langBtn'); if (lb) lb.setAttribute('aria-expanded', 'false'); }
        if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          if (navToggle) { navToggle.setAttribute('aria-expanded', 'false'); navToggle.setAttribute('aria-label', t('nav.menuAria')); }
        }
      }
    });

    // 맨 위로
    var top = $('#toTop');
    if (top) top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    initMotion();
    initCopyGuard();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
