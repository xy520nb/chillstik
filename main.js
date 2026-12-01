/* =========================================================
   CHILLSTIK — interactions
   1. 21+ gate   2. header   3. mobile nav   4. reveal
   5. copy email 6. toast
   ========================================================= */

(function () {
  'use strict';

  var STORE_KEY   = 'chillstik_age_ok_v1';
  var STORE_DAYS  = 30;
  var root        = document.documentElement;
  var body        = document.body;
  var gate        = document.getElementById('ageGate');
  var gateEnter   = document.getElementById('gateEnter');

  /* ---------------- 1. age gate ---------------- */

  function readPass() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return false;
      var t = parseInt(raw, 10);
      if (!t) return false;
      var age = (Date.now() - t) / 86400000;
      return age >= 0 && age < STORE_DAYS;
    } catch (e) { return false; }
  }

  function savePass() {
    try { localStorage.setItem(STORE_KEY, String(Date.now())); } catch (e) {}
  }

  function openSite() {
    ageVerified = true;
    body.classList.remove('is-gated');
    if (gate) {
      gate.classList.add('gate--out');
      window.setTimeout(function () {
        gate.hidden = true;
      }, 700);
    }
    startReveal();
    if (typeof onScroll === 'function') onScroll();
  }

  var passed = readPass();
  var ageVerified = false;
  if (passed) {
    root.classList.add('age-ok');
    openSite();
  } else {
    if (gateEnter) {
      gateEnter.focus({ preventScroll: true });
      gateEnter.addEventListener('click', function () {
        savePass();
        openSite();
        /* 记住后，刷新页面不再重复弹窗 */
      });
    }
    /* 门未通过时禁止背景滚动 */
    body.classList.add('is-gated');
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && gate && !gate.hidden) {
        if (!openExitWall()) window.location.href = 'exit.html';
      }
    });
  }

  /* ---------------- 2. header state ---------------- */

  var head = document.getElementById('head');
  var contactSec = document.getElementById('contact');
  var footBar = document.querySelector('.foot');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (head) {
      head.classList.toggle('head--scrolled', y > 24);

      /* 头部下方实际压着什么，就跟着换色 */
      var probeY = (head.offsetHeight || 74) + 3;
      var probe = document.elementFromPoint(
        Math.min(window.innerWidth - 4, window.innerWidth < 720 ? 24 : 260),
        probeY
      );
      var dark = !!(probe && probe.closest('.contact, .foot'));
      head.classList.toggle('head--dark', dark);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- 3. mobile nav ---------------- */

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  if (burger && nav) {
    burger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------------- 4. reveal on scroll ---------------- */

  var revealed = false;

  function startReveal() {
    if (revealed) return;
    revealed = true;

    var items = document.querySelectorAll('.reveal');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    items.forEach(function (el, i) {
      el.style.transitionDelay = (i * 90) + 'ms';
      io.observe(el);
    });

    /* 首屏元素直接入场，不等滚动 */
    window.setTimeout(function () {
      document.querySelectorAll('.hero .reveal').forEach(function (el) {
        el.classList.add('is-in');
      });
    }, 120);
  }

  /* ---------------- 5. copy email ---------------- */

  var copyBtn = document.getElementById('copyMail');
  var toast = document.getElementById('toast');

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-on');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.classList.remove('is-on');
    }, 2200);
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copied();
        }).catch(function () {
          legacyCopy(text); copied();
        });
      } else {
        legacyCopy(text); copied();
      }
      function copied() {
        copyBtn.textContent = 'Copied';
        copyBtn.classList.add('is-done');
        showToast('Address copied');
        window.setTimeout(function () {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('is-done');
        }, 2000);
      }
    });
  }

  /* ---------------- 6. 退出遮罩 ---------------- */

  var exitWall = document.getElementById('exitWall');
  var exitBack = document.getElementById('exitBack');

  function openExitWall(e) {
    if (!exitWall) return false;
    if (e) e.preventDefault();
    exitWall.hidden = false;
    body.classList.add('is-gated');
    if (exitBack) exitBack.focus({ preventScroll: true });
    return true;
  }

  function closeExitWall() {
    if (!exitWall) return;
    exitWall.hidden = true;
    if (ageVerified) body.classList.remove('is-gated');
  }

  document.querySelectorAll('a[href="exit.html"]').forEach(function (a) {
    a.addEventListener('click', function (e) { openExitWall(e); });
  });

  if (exitBack) exitBack.addEventListener('click', closeExitWall);

  /* Escape：门页未过 → 退出遮罩；遮罩已开 → 关闭 */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (exitWall && !exitWall.hidden) { closeExitWall(); return; }
  });

  /* ---------------- 7. 平滑锚点（补偿吸顶头部） ---------------- */

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.pageYOffset - 66;
    window.scrollTo({ top: top, behavior: 'smooth' });
    history.replaceState(null, '', id);
  });

})();
