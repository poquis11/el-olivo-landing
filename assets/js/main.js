/* =====================================================
   main.js — Lógica principal de UI
   Restaurante El Olivo | Zirpex Agency
   Requiere: sanitize.js cargado antes de este archivo
   ===================================================== */

(function () {
  'use strict';

  /* ---- Referencias del DOM ---- */
  var navbar     = document.getElementById('navbar');
  var hamburger  = document.getElementById('hamburger');
  var navLinks   = document.getElementById('navLinks');

  /* ================================================
     NAVBAR: scroll y hamburger mobile
     ================================================ */
  function manejarScroll() {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    actualizarNavActivo();
  }

  window.addEventListener('scroll', manejarScroll, { passive: true });
  manejarScroll();

  /* Hamburger — abrir/cerrar menú mobile */
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var abierto = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', abierto);
      hamburger.setAttribute('aria-expanded', String(abierto));
    });

    /* Cerrar al hacer clic en un enlace */
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    /* Cerrar con Escape */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
      }
    });
  }

  /* ---- Marca el enlace activo según la sección visible ---- */
  var secciones = document.querySelectorAll('main section[id]');
  var enlaces   = document.querySelectorAll('.nav-link');

  function actualizarNavActivo() {
    var posicion = window.scrollY + 110;

    secciones.forEach(function (sec) {
      var dentro = posicion >= sec.offsetTop && posicion < sec.offsetTop + sec.offsetHeight;
      if (dentro) {
        enlaces.forEach(function (a) { a.classList.remove('active'); });
        var enlaceActivo = document.querySelector('.nav-link[href="#' + sec.id + '"]');
        if (enlaceActivo) enlaceActivo.classList.add('active');
      }
    });
  }

  /* ================================================
     BANNER DE COOKIES
     ================================================ */
  var cookieBanner  = document.getElementById('cookie-banner');
  var cookieAccept  = document.getElementById('cookieAccept');
  var cookieReject  = document.getElementById('cookieReject');

  function mostrarBannerCookies() {
    if (!localStorage.getItem('cookies_accepted') && cookieBanner) {
      cookieBanner.hidden = false;
    }
  }

  function registrarConsentimiento(tipo) {
    localStorage.setItem('cookies_accepted', tipo);
    if (cookieBanner) {
      cookieBanner.hidden = true;
    }
  }

  if (cookieAccept) {
    cookieAccept.addEventListener('click', function () {
      registrarConsentimiento('all');
    });
  }

  if (cookieReject) {
    cookieReject.addEventListener('click', function () {
      registrarConsentimiento('essential');
    });
  }

  /* Mostramos el banner en el primer render si no hay consentimiento */
  mostrarBannerCookies();

  /* ================================================
     FORMULARIO DE CONTACTO
     ================================================ */
  var form        = document.getElementById('contactForm');
  var submitBtn   = document.getElementById('submitBtn');
  var formSuccess = document.getElementById('formSuccess');
  var formErrMsg  = document.getElementById('formErrorMsg');
  var charCount   = document.getElementById('charCount');
  var mensajeEl   = document.getElementById('mensaje');
  var btnText     = submitBtn ? submitBtn.querySelector('.btn-text')    : null;
  var btnLoading  = submitBtn ? submitBtn.querySelector('.btn-loading') : null;

  /* Contador de caracteres en tiempo real */
  if (mensajeEl && charCount) {
    mensajeEl.addEventListener('input', function () {
      var len = mensajeEl.value.length;
      charCount.textContent = len + ' / 500';
      charCount.style.color = len > 450 ? 'var(--color-error)' : '';
    });
  }

  /* Muestra un error en un campo */
  function mostrarErrorCampo(inputId, errorId, mensaje) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) { input.classList.add('invalid'); input.classList.remove('valid'); }
    if (error) error.textContent = mensaje;
  }

  /* Limpia el estado de error de un campo */
  function limpiarErrorCampo(inputId, errorId) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    if (input) { input.classList.remove('invalid'); input.classList.add('valid'); }
    if (error) error.textContent = '';
  }

  /* Valida todos los campos del formulario; retorna true si todo es correcto */
  function validarFormulario() {
    var valido = true;

    var nombre    = document.getElementById('nombre');
    var email     = document.getElementById('email');
    var mensajeIn = document.getElementById('mensaje');

    if (nombre) {
      var resNombre = window.validarNombre(nombre.value);
      if (!resNombre.valido) {
        mostrarErrorCampo('nombre', 'nombreError', resNombre.error || 'El nombre es requerido.');
        valido = false;
      } else {
        limpiarErrorCampo('nombre', 'nombreError');
      }
    }

    if (email) {
      if (!window.validarEmail(email.value)) {
        mostrarErrorCampo('email', 'emailError', 'Ingresa un correo electrónico válido.');
        valido = false;
      } else {
        limpiarErrorCampo('email', 'emailError');
      }
    }

    if (mensajeIn) {
      var resMensaje = window.validarMensaje(mensajeIn.value);
      if (!resMensaje.valido) {
        mostrarErrorCampo('mensaje', 'mensajeError', resMensaje.error || 'El mensaje es requerido.');
        valido = false;
      } else {
        limpiarErrorCampo('mensaje', 'mensajeError');
      }
    }

    return valido;
  }

  /* Deshabilita el botón de submit durante N segundos con cuenta regresiva */
  function deshabilitarBoton(segundos) {
    var restante = segundos;
    submitBtn.disabled = true;
    if (btnText) btnText.textContent = 'Espera ' + restante + 's';

    var intervalo = setInterval(function () {
      restante -= 1;
      if (restante <= 0) {
        clearInterval(intervalo);
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Enviar mensaje';
      } else {
        if (btnText) btnText.textContent = 'Espera ' + restante + 's';
      }
    }, 1000);
  }

  /* Envío del formulario via Fetch (AJAX) a Formspree */
  if (form && submitBtn) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validarFormulario()) return;

      var datos = new FormData(form);

      /* Estado: cargando */
      if (btnText)    btnText.hidden    = true;
      if (btnLoading) btnLoading.hidden = false;
      submitBtn.disabled = true;
      if (formSuccess) formSuccess.hidden = true;
      if (formErrMsg)  formErrMsg.hidden  = true;

      fetch(form.action, {
        method: 'POST',
        body: datos,
        headers: { 'Accept': 'application/json' }
      })
      .then(function (resp) {
        if (btnText)    btnText.hidden    = false;
        if (btnLoading) btnLoading.hidden = true;

        if (resp.ok) {
          if (formSuccess) formSuccess.hidden = false;
          form.reset();
          if (charCount) charCount.textContent = '0 / 500';
          /* Bloquear botón 30 segundos después del envío exitoso */
          deshabilitarBoton(30);
        } else {
          if (formErrMsg) formErrMsg.hidden = false;
          submitBtn.disabled = false;
        }
      })
      .catch(function () {
        if (btnText)    btnText.hidden    = false;
        if (btnLoading) btnLoading.hidden = true;
        if (formErrMsg) formErrMsg.hidden = false;
        submitBtn.disabled = false;
      });
    });

    /* Validación en tiempo real al salir del campo (blur) */
    ['nombre', 'email', 'mensaje'].forEach(function (id) {
      var campo = document.getElementById(id);
      if (!campo) return;

      campo.addEventListener('blur', function () {
        if (id === 'nombre') {
          var r = window.validarNombre(campo.value);
          if (r.valido) limpiarErrorCampo('nombre', 'nombreError');
        } else if (id === 'email') {
          if (window.validarEmail(campo.value)) limpiarErrorCampo('email', 'emailError');
        } else if (id === 'mensaje') {
          var r2 = window.validarMensaje(campo.value);
          if (r2.valido) limpiarErrorCampo('mensaje', 'mensajeError');
        }
      });
    });
  }

  /* ================================================
     BOTÓN DE RESET DE COOKIES (aviso-cookies.html)
     ================================================ */
  var resetCookieBtn = document.getElementById('resetCookieConsent');
  if (resetCookieBtn) {
    resetCookieBtn.addEventListener('click', function () {
      localStorage.removeItem('cookies_accepted');
      if (cookieBanner) cookieBanner.hidden = false;
      resetCookieBtn.textContent = 'Preferencia restablecida';
      resetCookieBtn.disabled = true;
    });
  }

  /* ================================================
     ANIMACIONES AL SCROLL (IntersectionObserver)
     ================================================ */
  if ('IntersectionObserver' in window) {
    var elementosAnimados = document.querySelectorAll(
      '.servicio-card, .menu-card, .testimonio-card'
    );

    elementosAnimados.forEach(function (el, i) {
      el.classList.add('fade-in');
      /* Retraso escalonado para las cards dentro del mismo grid */
      el.style.transitionDelay = (i % 3) * 0.08 + 's';
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    elementosAnimados.forEach(function (el) { observer.observe(el); });
  }

}());
