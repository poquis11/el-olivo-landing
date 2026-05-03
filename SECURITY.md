# SECURITY.md — Restaurante El Olivo
## Proyecto de demostración | Zirpex Agency

---

## Medidas de seguridad implementadas

### Content Security Policy (CSP)
Todas las páginas HTML incluyen el siguiente meta CSP en el `<head>`:

```
default-src 'self'
script-src 'self'
style-src 'self' 'unsafe-inline'
img-src 'self' https://images.unsplash.com https://ui-avatars.com
form-action https://formspree.io
frame-src https://www.google.com
connect-src https://formspree.io
```

Esto mitiga ataques XSS al bloquear scripts, estilos e iframes de orígenes no autorizados.

### Validación y sanitización de inputs
- Todas las entradas del formulario pasan por `assets/js/sanitize.js` antes de enviarse.
- Se escapa HTML (`&`, `<`, `>`, `"`, `'`) para prevenir XSS en futuras renderizaciones.
- El email se valida con regex RFC5322 simplificado.
- Los campos tienen límites de longitud tanto en HTML (`maxlength`) como en JS.

### Anti-spam (Honeypot)
- El formulario incluye un campo honeypot `name="_gotcha"` oculto con `style="display:none"`.
- Usando inline style (no clase CSS) para dificultar la detección por bots sofisticados.
- Formspree descarta automáticamente envíos donde este campo está relleno.

### Rate limiting del formulario
- El botón de submit se deshabilita **30 segundos** después de cada envío exitoso.
- Esto previene envíos masivos accidentales o automatizados desde el frontend.

### Gestión de cookies
- Se usa `localStorage` (no cookies de seguimiento) para almacenar el consentimiento.
- El banner de cookies aparece en el primer render hasta obtener consentimiento.
- El usuario puede elegir entre "solo esenciales" o "aceptar todas".

### Sin secretos en el repositorio
- El ID de Formspree está documentado como `YOUR_FORM_ID` — debe reemplazarse localmente.
- Ninguna API key, token ni credencial aparece en el código del repositorio.
- El `.gitignore` cubre `.env`, `*.key`, `credentials.json` y archivos similares.

### HTTPS y transporte seguro
- El deploy en GitHub Pages usa HTTPS automáticamente.
- El formulario envía datos vía `fetch()` a `https://formspree.io` (cifrado en tránsito).

### Privacidad de datos (Ley 29733 — Perú)
- Solo se recopilan datos mínimos necesarios: nombre, email y mensaje.
- No se utilizan cookies de terceros (Google Analytics, Facebook Pixel, etc.).
- La Política de Privacidad describe el tratamiento de datos según la ley peruana.

---

## Reporte de vulnerabilidades

Este es un proyecto de demostración. Si encuentras una vulnerabilidad, reporta a la desarrolladora vía el formulario de contacto en el sitio o directamente a Zirpex en https://zirpex.com.

---

*Zirpex Agency — Lima, Perú*
