/* =====================================================
   sanitize.js — Validación y limpieza de entradas
   Restaurante El Olivo | Zirpex Agency
   Expone funciones en window para uso desde main.js
   ===================================================== */

(function (global) {
  'use strict';

  /* Escapa caracteres HTML peligrosos para prevenir XSS */
  function sanitizarTexto(valor) {
    var mapaEscape = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return String(valor)
      .trim()
      .replace(/[&<>"']/g, function (car) { return mapaEscape[car]; });
  }

  /* Valida formato de correo electrónico con regex RFC5322 simplificado */
  function validarEmail(email) {
    var regex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    return regex.test(String(email).trim().toLowerCase());
  }

  /* Valida que un texto no esté vacío y no supere la longitud máxima */
  function validarLongitud(valor, max) {
    var len = String(valor).trim().length;
    return len > 0 && len <= max;
  }

  /* Valida y sanitiza el campo nombre (máximo 100 caracteres) */
  function validarNombre(nombre) {
    var sanitizado = sanitizarTexto(nombre);
    if (!validarLongitud(sanitizado, 100)) {
      return { valido: false, error: 'El nombre debe tener entre 1 y 100 caracteres.' };
    }
    return { valido: true, valor: sanitizado };
  }

  /* Valida y sanitiza el campo mensaje (máximo 500 caracteres) */
  function validarMensaje(mensaje) {
    var sanitizado = sanitizarTexto(mensaje);
    if (!validarLongitud(sanitizado, 500)) {
      return { valido: false, error: 'El mensaje debe tener entre 1 y 500 caracteres.' };
    }
    return { valido: true, valor: sanitizado };
  }

  /* Expone las funciones en el scope global para main.js */
  global.sanitizarTexto = sanitizarTexto;
  global.validarEmail   = validarEmail;
  global.validarNombre  = validarNombre;
  global.validarMensaje = validarMensaje;

}(window));
