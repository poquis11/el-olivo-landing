# Restaurante El Olivo — Landing Page

![Spec work — Zirpex showcase project](https://img.shields.io/badge/Spec%20work-Zirpex%20showcase%20project-4a7c59?style=flat-square)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?style=flat-square&logo=github)

> **Proyecto de demostración** desarrollado por [Zirpex](https://zirpex.com) como showcase de capacidades. El Restaurante El Olivo es un cliente **completamente ficticio**.

---

## El problema que resuelve (ficticio)

El Restaurante El Olivo es un restaurante mediterráneo en Miraflores, Lima, que dependía exclusivamente de recomendaciones boca a boca y redes sociales para atraer clientes. No tenía presencia web propia, lo que dificultaba:

- Recibir reservas fuera del horario de atención.
- Comunicar su propuesta de valor única.
- Aparecer en búsquedas de Google para "restaurante mediterráneo Lima".
- Gestionar consultas sobre eventos privados de forma eficiente.

Esta landing page resuelve todos esos puntos con una sola página de alto rendimiento.

---

## Screenshots

> *(Agrega screenshots de desktop y mobile después del primer deploy)*

| Desktop | Mobile |
|---------|--------|
| `screenshot-desktop.png` | `screenshot-mobile.png` |

---

## Demo en vivo

> 🔗 [Ver demo en GitHub Pages](https://[tu-usuario].github.io/el-olivo-landing/)
> *(Reemplaza con la URL real después del deploy)*

---

## Stack técnico

| Tecnología | Justificación |
|-----------|---------------|
| **HTML5 semántico** | Mejor SEO y accesibilidad sin overhead de frameworks |
| **CSS3 Vanilla** | Variables CSS nativas, Grid y Flexbox — sin dependencias |
| **JavaScript ES5/ES6** | Compatibilidad amplia; sin bundler necesario |
| **Formspree** | Backend de formularios sin servidor propio — GDPR compliant |
| **GitHub Pages** | Deploy gratuito, HTTPS automático, CDN global |
| **Unsplash** | Fotografías libres de derechos con API confiable |

**Sin npm. Sin build step. Sin frameworks.** Se abre con doble clic.

---

## Medidas de seguridad implementadas

- **Content Security Policy (CSP)** en cada HTML — bloquea scripts y recursos no autorizados
- **Sanitización de inputs** en `sanitize.js` — escapa HTML para prevenir XSS
- **Honeypot anti-spam** en el formulario — `name="_gotcha"` con inline style
- **Rate limiting frontend** — botón de submit deshabilitado 30s post-envío
- **Sin secretos en el repositorio** — el ID de Formspree va en variable local
- **Cookies mínimas** — solo `localStorage` para consentimiento, sin trackers de terceros
- **Política de privacidad** en cumplimiento de la Ley N.° 29733 (Perú)

Ver [SECURITY.md](SECURITY.md) para detalle completo.

---

## Estructura del proyecto

```
el-olivo-landing/
├── assets/
│   ├── css/
│   │   ├── style.css        — estilos principales
│   │   └── mobile.css       — media queries mobile-first
│   ├── js/
│   │   ├── main.js          — lógica de UI (navbar, scroll, cookies, form)
│   │   └── sanitize.js      — validación y sanitización de inputs
│   └── img/                 — imágenes propias (Unsplash se carga por URL)
├── legal/
│   ├── terminos-de-servicio.html
│   ├── politica-de-privacidad.html
│   ├── disclaimer-demo.html
│   └── aviso-cookies.html
├── .gitignore
├── CLAUDE.md
├── SECURITY.md
├── index.html
└── README.md
```

---

## Cómo correr localmente

No requiere servidor ni instalación:

1. Clona o descarga el repositorio
2. Abre `index.html` directamente en tu navegador

```bash
git clone https://github.com/[tu-usuario]/el-olivo-landing.git
cd el-olivo-landing
# Abre index.html en tu navegador
```

**Para activar el formulario de contacto:**
1. Crea una cuenta gratuita en [formspree.io](https://formspree.io)
2. Crea un nuevo formulario y copia el ID
3. Reemplaza `YOUR_FORM_ID` en el atributo `action` del formulario en `index.html`

---

## Deploy en GitHub Pages

1. Sube el repositorio a GitHub como **público**
2. Ve a **Settings → Pages**
3. En **Source**, selecciona: `main branch / root`
4. El sitio estará disponible en: `https://[tu-usuario].github.io/el-olivo-landing/`
5. (Opcional) Agrega dominio personalizado en Settings → Pages → Custom domain

---

## ¿Necesitas una landing page para tu negocio?

Este proyecto es una muestra de lo que Zirpex puede hacer por tu empresa. Si tienes un negocio en Perú y quieres una presencia web profesional que convierta visitantes en clientes, hablemos.

**[Visita zirpex.com](https://zirpex.com)** — Hacemos que tu negocio brille en línea.

---

*Desarrollado con cuidado por Zirpex — Lima, Perú — 2025*
