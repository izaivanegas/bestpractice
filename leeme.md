# Mi Blog Personal — Izai Vanegas

Proyecto web estático de blog personal construido con HTML, CSS y JavaScript puro. Sin frameworks ni dependencias externas.

---

## Estructura del proyecto

```
bestpractice/
├── index.html          → Página de inicio
├── articles.html       → Listado de artículos con filtros
├── about.html          → Página "Sobre mí"
├── hobbies.html        → Hobbies personales
├── services.html       → Servicios de consultoría
├── contact.html        → Formulario de contacto
├── social.html         → Redes sociales
├── register.html       → Formulario de registro
├── readme.html         → README visible en el navegador
├── leeme.md            → Este archivo
├── css/
│   └── styles.css      → Estilos globales del proyecto
└── js/
    ├── main.js         → Modal de artículos y navegación general
    ├── articles.js     → Filtrado de artículos por categoría
    ├── contact.js      → Validación del formulario de contacto
    └── services.js     → Interactividad de la página de servicios
```

---

## Páginas

### `index.html` — Inicio
- Header con navegación sticky
- Sección hero de bienvenida
- **Sección de profesión** (agregada recientemente): muestra el rol de desarrollador web, descripción profesional y tags de habilidades (HTML5, CSS3, JavaScript, Git & GitHub, Responsive Design, REST APIs)
- Grid de artículos destacados con modal al hacer clic en "Leer más"
- Modal con overlay: se cierra haciendo clic fuera o con `Escape`

### `articles.html` — Artículos
- Listado completo de publicaciones
- Filtros por categoría: Todos / Tecnología / Diseño / Git
- Artículos actuales:
  - *Mi primer artículo* (Tecnología · 28 mar 2026)
  - *Aprendiendo CSS Grid* (Diseño · 29 mar 2026)
  - *Cómo usar Git en tu día a día* (Git · 31 mar 2026)
  - *Introducción a JavaScript moderno* (Tecnología · 1 abr 2026)

### `about.html` — Sobre mí
- Avatar con placeholder de emoji
- Descripción personal y motivación del blog
- Lista de habilidades con tags visuales: HTML, CSS, JavaScript, Git, Diseño Responsive

### `hobbies.html` — Hobbies
- Grid de tarjetas con hobbies: Videojuegos, Lectura, Música, Deporte

### `services.html` — Servicios
- Grid de 4 servicios de consultoría:
  - Desarrollo Web (landing pages, portafolios, sitios corporativos)
  - Consultoría Técnica (revisión de código, estrategias Git)
  - Mentoría y Formación (fundamentos, control de versiones)
  - Auditoría de Proyectos (rendimiento, seguridad, recomendaciones)

### `contact.html` — Contacto
- Información de contacto (correo, GitHub, Twitter)
- Formulario con validación: nombre, correo, asunto y mensaje
- Validación manejada en `js/contact.js`

### `social.html` — Redes Sociales
- Cards con SVG icons para: GitHub, LinkedIn, X/Twitter, Instagram
- Cada card enlaza a perfil con `target="_blank" rel="noopener"`

### `register.html` — Registro
- Formulario de creación de cuenta: nombre, apellido, usuario, correo, contraseña
- Indicador visual de fortaleza de contraseña
- Toggle de visibilidad de contraseña

---

## Sistema de diseño (CSS)

Archivo: `css/styles.css`

### Variables principales
```css
--primary: #7c3aed        /* Violeta */
--accent:  #ec4899        /* Rosa */
--accent2: #06b6d4        /* Cyan */
--bg:      #f1f5f9        /* Fondo general */
--surface: #ffffff        /* Tarjetas y superficies */
--gradient: linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)
--gradient-soft: linear-gradient(135deg, #ede9fe 0%, #fce7f3 100%)
--radius: 14px
```

### Componentes CSS documentados
| Clase | Descripción |
|---|---|
| `.container` | Centrado máximo 960px |
| `.hero` | Sección hero con fondo degradado suave |
| `.card` | Tarjeta de artículo con hover animado |
| `.tag` | Etiqueta de categoría con gradiente |
| `.btn-read` | Botón de acción con sombra y hover |
| `.modal-overlay` / `.modal` | Modal de lectura de artículos |
| `.profession` | Sección de perfil profesional en inicio |
| `.prof-tag` | Tag de habilidad con hover a gradiente |
| `.page-hero` | Hero para páginas internas |
| `.about-grid` | Layout de dos columnas para about |
| `.skill-tag` | Tag de habilidad en about |
| `.articles-filter` / `.filter-btn` | Filtros de artículos |
| `.services-grid` / `.service-card` | Grid de servicios |
| `.social-grid` / `.social-card` | Grid de redes sociales |
| `.contact-grid` / `.contact-form` | Layout de contacto |
| `.register-card` | Tarjeta centrada de registro |

---

## JavaScript

### `js/main.js`
- Array `posts[]` con los datos de los artículos del índice
- `openPost(id)` — abre el modal con el contenido del artículo
- `closePost()` — cierra el modal
- Cierre con clic fuera del modal y tecla `Escape`

### `js/articles.js`
- `filterArticles(category)` — filtra los artículos visibles por categoría
- Maneja el estado activo del botón de filtro seleccionado

### `js/contact.js`
- Validación del formulario `#contactForm`
- Muestra mensajes de error en campos vacíos o con formato incorrecto
- Muestra mensaje de éxito al enviar correctamente

### `js/services.js`
- Interactividad de la página de servicios

---

## Convenciones del proyecto

- **Indentación:** 2 espacios
- **Idioma:** español en contenido, inglés en clases CSS y nombres de variables JS
- **Imágenes:** no se usan imágenes externas, se usan emojis como placeholders
- **Sin frameworks:** vanilla HTML, CSS y JS únicamente
- **Responsive:** diseño adaptable con media queries y CSS Grid/Flexbox

---

## Historial de cambios recientes

| Fecha | Cambio |
|---|---|
| 1 abr 2026 | Agregada sección `.profession` en `index.html` con descripción del rol y tags de habilidades |
| 31 mar 2026 | Estructura base completada: todas las páginas y estilos globales |
