/* =====================================================================
   Salomón & Anali — Invitación de boda (diseño original restaurado)
   Escenario proporcional 1366px: idéntico en móvil, centrado en PC.
   ===================================================================== */
(function () {
  'use strict';

  var STAGE_W = 1366;
  var COVER_H = 2452;
  var PAGE_H = 28647 + 3141; // 31788
  var DESKTOP_MAX_W = 860;   // En PC se centra elegante sin verse gigante
  var RSVP_WHATSAPP = '51927267937';

  var docEl = document.documentElement;
  var cover = document.getElementById('cover');
  var coverWrap = document.getElementById('coverWrap');
  var coverStage = document.getElementById('coverStage');
  var invitation = document.getElementById('invitation');
  var invWrap = document.getElementById('invWrap');
  var stage = document.getElementById('stage');
  var openSeal = document.getElementById('openSeal');

  /* ------------------------------------------------------------------
     1. Escalado proporcional (idéntico en móvil, centrado cómodo en PC)
     ------------------------------------------------------------------ */
  function fit() {
    var vw = window.innerWidth || docEl.clientWidth || STAGE_W;
    var effectiveW = vw > DESKTOP_MAX_W ? DESKTOP_MAX_W : vw;
    var k = Math.min(1, effectiveW / STAGE_W);
    docEl.style.setProperty('--k', String(k));
    if (coverStage) coverStage.style.height = COVER_H + 'px';
    if (stage) stage.style.height = PAGE_H + 'px';
    if (coverWrap) coverWrap.style.height = Math.round(COVER_H * k) + 'px';
    if (invWrap) invWrap.style.height = Math.round(PAGE_H * k) + 'px';
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', function () { setTimeout(fit, 120); });
  fit();

  /* ------------------------------------------------------------------
     2. Portada: abrir el sobre
     ------------------------------------------------------------------ */
  var opened = false;

  function revealInvitation(instant) {
    document.body.classList.remove('locked');
    document.body.classList.add('opened');
    if (invitation) invitation.setAttribute('aria-hidden', 'false');
    if (instant) {
      document.body.classList.add('instant');
      if (cover) {
        cover.classList.add('closing');
        cover.style.display = 'none';
      }
      var heroEls = document.querySelectorAll('#inicio .rv, #inicio .rvs');
      for (var h = 0; h < heroEls.length; h++) heroEls[h].classList.add('in');
      window.scrollTo(0, 0);
      return;
    }
    window.scrollTo(0, 0);
    setTimeout(function () { if (cover) cover.classList.add('closing'); }, 120);
    setTimeout(function () {
      if (cover) {
        cover.style.display = 'none';
        if (cover.parentNode) cover.parentNode.removeChild(cover);
      }
    }, 850);
  }

  function burstPetals() {
    if (!openSeal || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;

    var bounds = openSeal.getBoundingClientRect();
    var burst = document.createElement('div');
    var colors = [
      'linear-gradient(135deg,#f4c9b7,#d97862)',
      'linear-gradient(135deg,#d97862,#994625)',
      'linear-gradient(135deg,#efb29b,#b96548)',
      'linear-gradient(135deg,#f4d9c8,#d98b70)'
    ];
    var count = 28;

    burst.className = 'petal-burst';
    burst.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i / count) + (Math.random() - 0.5) * 0.2;
      var distance = bounds.width * (1.2 + Math.random() * 1.2);
      var petal = document.createElement('span');
      var size = 10 + Math.random() * 8;

      petal.className = 'burst-petal';
      petal.style.left = (bounds.left + bounds.width / 2) + 'px';
      petal.style.top = (bounds.top + bounds.height / 2) + 'px';
      petal.style.background = colors[i % colors.length];
      petal.style.setProperty('--petal-width', size + 'px');
      petal.style.setProperty('--petal-height', (size * (1.4 + Math.random() * 0.4)) + 'px');
      petal.style.setProperty('--dx', (Math.cos(angle) * distance) + 'px');
      petal.style.setProperty('--dy', (Math.sin(angle) * distance - bounds.height * 0.2) + 'px');
      petal.style.setProperty('--rotation', (Math.random() * 540 - 270) + 'deg');
      petal.style.setProperty('--end-rotation', (Math.random() * 900 - 450) + 'deg');
      petal.style.setProperty('--duration', (950 + Math.random() * 300) + 'ms');
      petal.style.setProperty('--delay', (Math.random() * 100) + 'ms');
      burst.appendChild(petal);
    }
    document.body.appendChild(burst);
    setTimeout(function () {
      if (burst.parentNode) burst.parentNode.removeChild(burst);
    }, 1500);
  }

  function openInvitation() {
    if (opened) return;
    opened = true;
    burstPetals();
    if (coverStage) coverStage.classList.add('opening');
    if (openSeal) openSeal.setAttribute('aria-disabled', 'true');
    setTimeout(function () { revealInvitation(false); }, 620);
  }

  if (openSeal) openSeal.addEventListener('click', openInvitation);

  // Acceso directo sin portada: index.html#invitacion
  if (location.hash === '#invitacion') {
    opened = true;
    revealInvitation(true);
  }

  /* ------------------------------------------------------------------
     3. Cuenta regresiva — sábado 06 de febrero de 2027, 11:00 a.m.
     ------------------------------------------------------------------ */
  var TARGET = new Date('2027-02-06T11:00:00-05:00').getTime();
  var cdD = document.getElementById('cdD');
  var cdH = document.getElementById('cdH');
  var cdM = document.getElementById('cdM');
  var cdS = document.getElementById('cdS');

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function tickCountdown() {
    if (!cdD) return;
    var diff = Math.max(0, TARGET - Date.now());
    var sec = Math.floor(diff / 1000);
    var d = Math.floor(sec / 86400);
    var h = Math.floor((sec % 86400) / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    cdD.textContent = String(d);
    cdH.textContent = pad2(h);
    cdM.textContent = pad2(m);
    cdS.textContent = pad2(s);
  }
  tickCountdown();
  setInterval(tickCountdown, 1000);

  /* ------------------------------------------------------------------
     4. Reproductor de música (corazón)
     ------------------------------------------------------------------ */
  var audio = document.getElementById('song');
  var player = document.getElementById('player');
  var seek = document.getElementById('playerSeek');
  var dot = document.getElementById('playerDot');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var playBtns = document.querySelectorAll('.js-play');
  var userInteractedWithPlayer = false;
  var scrollAutoplayAttempted = false;

  var DOT_R = 10.75;
  var TRACK_X0 = DOT_R;
  var TRACK_X1 = 620.5 - DOT_R;

  function setDot(p) {
    if (!dot) return;
    p = Math.max(0, Math.min(1, p || 0));
    dot.style.left = (TRACK_X0 + p * (TRACK_X1 - TRACK_X0) - DOT_R) + 'px';
  }
  setDot(0);
  if (seek) seek.value = 0;

  function syncPlaying() {
    var playing = audio && !audio.paused && !audio.ended;
    if (player) player.classList.toggle('playing', !!playing);
    var label = playing ? 'Pausar canción' : 'Reproducir canción';
    for (var i = 0; i < playBtns.length; i++) {
      playBtns[i].setAttribute('aria-label', label);
    }
  }

  function playAudio() {
    if (!audio) return;
    var playPromise = audio.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(function () {
        syncPlaying();
        showToast('No inició la canción; toca el corazón para reintentar.');
      });
    }
  }

  function togglePlay() {
    if (!audio) return;
    if (audio.paused) {
      playAudio();
    } else {
      audio.pause();
    }
  }

  for (var i = 0; i < playBtns.length; i++) {
    playBtns[i].addEventListener('click', function (e) {
      e.preventDefault();
      userInteractedWithPlayer = true;
      togglePlay();
    });
  }

  if (audio) {
    audio.addEventListener('play', syncPlaying);
    audio.addEventListener('pause', syncPlaying);
    audio.addEventListener('ended', function () {
      syncPlaying();
      setDot(0);
      if (seek) seek.value = 0;
    });
    audio.addEventListener('timeupdate', function () {
      if (!audio.duration || !isFinite(audio.duration)) return;
      var p = audio.currentTime / audio.duration;
      setDot(p);
      if (seek && document.activeElement !== seek) seek.value = Math.round(p * 1000);
    });
    audio.addEventListener('loadedmetadata', function () {
      if (seek && audio.duration) seek.value = Math.round((audio.currentTime / audio.duration) * 1000);
    });
  }

  if (seek) {
    seek.addEventListener('input', function () {
      if (!audio) return;
      userInteractedWithPlayer = true;
      if (!audio.duration || !isFinite(audio.duration)) {
        if (audio.paused) playAudio();
        return;
      }
      var p = (+seek.value) / 1000;
      setDot(p);
      audio.currentTime = p * audio.duration;
      if (audio.paused) playAudio();
    });
  }

  var previousScrollY = window.pageYOffset || docEl.scrollTop || 0;
  window.addEventListener('scroll', function () {
    var currentScrollY = window.pageYOffset || docEl.scrollTop || 0;
    var scrollingDown = currentScrollY > previousScrollY;
    previousScrollY = currentScrollY;
    if (!scrollingDown || !player || !audio || userInteractedWithPlayer || scrollAutoplayAttempted) return;
    if (player.getBoundingClientRect().bottom > 0) return;
    scrollAutoplayAttempted = true;
    playAudio();
  }, { passive: true });

  function restartSong() {
    if (!audio) return;
    userInteractedWithPlayer = true;
    audio.currentTime = 0;
    setDot(0);
    if (seek) seek.value = 0;
  }
  if (prevBtn) prevBtn.addEventListener('click', restartSong);
  if (nextBtn) nextBtn.addEventListener('click', restartSong);

  /* ------------------------------------------------------------------
     5. Animaciones de aparición al hacer scroll
     ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.rv, .rvf, .rvx, .rvx-r, .rvs');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var j = 0; j < entries.length; j++) {
        if (entries[j].isIntersecting) {
          entries[j].target.classList.add('in');
          io.unobserve(entries[j].target);
        }
      }
    }, { root: null, rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    for (var j = 0; j < revealEls.length; j++) io.observe(revealEls[j]);
  } else {
    for (var m = 0; m < revealEls.length; m++) revealEls[m].classList.add('in');
  }

  /* ------------------------------------------------------------------
     6. Desplazamiento suave (flecha "DESLIZA")
     ------------------------------------------------------------------ */
  var smoothLinks = document.querySelectorAll('a[href^="#"]');
  for (var n = 0; n < smoothLinks.length; n++) {
    smoothLinks[n].addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      try { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      catch (err) { target.scrollIntoView(); }
    });
  }

  /* ------------------------------------------------------------------
     7. Toast + Copiar cuentas / Yape / Plin
     ------------------------------------------------------------------ */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(area);
        ok ? resolve() : reject();
      } catch (err) { reject(err); }
    });
  }

  var copyBtns = document.querySelectorAll('.copy-mini');
  for (var c = 0; c < copyBtns.length; c++) {
    copyBtns[c].addEventListener('click', function () {
      var btn = this;
      var val = btn.getAttribute('data-copy');
      if (!val) return;
      copyText(val).then(function () {
        btn.classList.add('copied');
        btn.textContent = '¡Copiado!';
        showToast('Copiado: ' + val);
        setTimeout(function () {
          btn.classList.remove('copied');
          btn.textContent = 'Copiar';
        }, 2000);
      }).catch(function () {
        showToast('No se pudo copiar automáticamente.');
      });
    });
  }

  /* ------------------------------------------------------------------
     8. Modal Confirmación de Asistencia (RSVP)
     ------------------------------------------------------------------ */
  var openRsvpBtn = document.getElementById('openRsvpBtn');
  var closeRsvpBtn = document.getElementById('closeRsvpBtn');
  var rsvpDialog = document.getElementById('rsvpDialog');
  var rsvpForm = document.getElementById('rsvpForm');
  var guestName = document.getElementById('guestName');
  var rsvpError = document.getElementById('rsvpError');
  var rsvpSuccess = document.getElementById('rsvpSuccess');

  if (openRsvpBtn && rsvpDialog) {
    openRsvpBtn.addEventListener('click', function () {
      if (typeof rsvpDialog.showModal === 'function') rsvpDialog.showModal();
      else rsvpDialog.setAttribute('open', '');
    });
  }
  if (closeRsvpBtn && rsvpDialog) {
    closeRsvpBtn.addEventListener('click', function () {
      if (typeof rsvpDialog.close === 'function') rsvpDialog.close();
      else rsvpDialog.removeAttribute('open');
    });
  }
  if (rsvpDialog) {
    rsvpDialog.addEventListener('click', function (e) {
      if (e.target === rsvpDialog && typeof rsvpDialog.close === 'function') rsvpDialog.close();
    });
  }

  if (rsvpForm) {
    try {
      var saved = JSON.parse(localStorage.getItem('salomon_anali_rsvp') || 'null');
      if (saved && saved.name && rsvpSuccess) {
        rsvpSuccess.textContent = saved.attendance === 'si'
          ? '¡Gracias, ' + saved.name + '! Tu asistencia ha quedado registrada.'
          : 'Gracias por avisarnos, ' + saved.name + '.';
        rsvpSuccess.hidden = false;
      }
    } catch (err) { /* ignore */ }

    rsvpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = guestName ? guestName.value.trim() : '';
      if (name.length < 3) {
        if (rsvpError) {
          rsvpError.textContent = 'Por favor escribe tu nombre y apellido.';
          rsvpError.hidden = false;
        }
        if (guestName) guestName.focus();
        return;
      }
      if (rsvpError) rsvpError.hidden = true;
      var checked = rsvpForm.querySelector('input[name="attendance"]:checked');
      var attendance = checked ? checked.value : 'si';
      try {
        localStorage.setItem('salomon_anali_rsvp', JSON.stringify({ name: name, attendance: attendance }));
      } catch (err) { /* ignore */ }
      if (rsvpSuccess) {
        rsvpSuccess.textContent = attendance === 'si'
          ? '¡Gracias, ' + name + '! Nos emociona celebrar contigo el 6 de febrero de 2027.'
          : 'Gracias por avisarnos, ' + name + '. ¡Te llevaremos en el corazón!';
        rsvpSuccess.hidden = false;
      }
      if (RSVP_WHATSAPP) {
        var txt = attendance === 'si'
          ? 'Hola Salomón y Anali, soy ' + name + '  Quiero confirmar mi asistencia a su boda.Será un gusto acompañarlos en este día tan especial.'
          : 'Hola Salomón y Anali, soy ' + name + '. Lamentablemente no podré asistir a su boda.';
        window.open('https://wa.me/' + RSVP_WHATSAPP + '?text=' + encodeURIComponent(txt), '_blank', 'noopener,noreferrer');
      }
      showToast('Confirmación registrada');
      rsvpForm.reset();
    });
  }
})();
