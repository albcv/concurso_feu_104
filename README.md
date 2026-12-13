# FEU 104: Historia, Memoria y Futuro

<img src="img/feu/feu.png" alt="Formulario de login">

**Concurso de Desarrollo Web de la Facultad de Informática y Ciencias Exactas (FICE) · UNICA**

---

## 🎯 1. Resumen del proyecto

Sitio web educativo y de divulgación histórica que recorre, en tres capítulos, la vida de **Julio Antonio Mella**, la historia de la **Federación Estudiantil Universitaria (FEU)** y la evolución de la **Universidad de Ciego de Ávila «Máximo Gómez Báez» (UNICA)**. No es una enciclopedia estática: es una **experiencia narrativa interactiva** pensada para que el estudiantado de la UNICA y de la enseñanza media se apropie de su historia y encuentre en ella una herramienta de identidad y orientación vocacional.

---

## ⚙️ 2. Funcionalidades implementadas

El sitio incluye las siguientes funcionalidades, todas desarrolladas con JavaScript puro (sin librerías externas):

| Funcionalidad | Descripción | Dónde se usa |
|---|---|---|
| **Modo oscuro / claro** | Toggle que cambia las variables CSS y persiste la preferencia en `localStorage`. | Todas las páginas |
| **Menú móvil accesible** | Botón hamburguesa con `aria-expanded`, cierre con `Escape` y clic en enlaces. | Header de todas las páginas |
| **Rotador de citas de Mella** | Carrusel automático de citas históricas, con pausa al pasar el ratón y navegación manual. | `index.html` |
| **Línea de tiempo interactiva** | Hitos filtrables por etapa (`origen`, `lucha`, `revolucion`, `hoy`), expandibles con `<details>` y botón "Expandir/Contraer todo". | `feu.html` y `unica.html` |
| **Lightbox de galería** | Visor de imágenes a pantalla completa con cierre por `Escape` y foco accesible. | Galerías de `feu.html` y `unica.html` |
| **Animaciones al scroll** | Aparición suave de tarjetas mediante `IntersectionObserver` (respeta `prefers-reduced-motion`). | Todo el sitio |
| **Contador animado** | Las cifras (`104`, `768`) se animan al entrar en pantalla. | `index.html` |
| **Imágenes completas** | `object-fit: contain` en las figuras del cuerpo para evitar recortes. | Todas las páginas |
| **Navegación con migas de pan** | Ruta de navegación accesible en páginas internas. | `mella.html`, `feu.html`, `unica.html` |

---

## 🎨 3. Estilos y diseño utilizados

### 🎨 3.1. Sistema de diseño

- **Paleta institucional:** rojo (`#b3122e`) para acentos y llamadas a la acción; azul marino (`#0e2a47`) para fondos de cita y footer; dorado (`#d9a441`) para detalles sobre fondos oscuros; crema (`#f6f1e7`) como fondo base. Los colores se gestionan con **variables CSS** en `:root`, lo que permite el modo oscuro cambiando solo un conjunto de valores.
- **Tipografía:** Serif (`Georgia`, `Times New Roman`) para títulos y citas, lo que aporta un tono histórico y solemne; sans-serif (`system-ui`, `Segoe UI`) para el cuerpo, garantizando legibilidad en pantalla.
- **Componentes reutilizables:** tarjetas (`.card`), figuras (`.figure`), botones (`.btn`), chips de filtro (`.chip`), bloques de cita (`.pullquote`), línea de tiempo (`.timeline`), galería (`.gallery`), etc.

### 📐 3.2. Layout y responsividad

- **CSS Grid** para la rejilla de tarjetas, el layout de dos columnas (`.split`) y la línea de tiempo de doble carril en escritorio.
- **Flexbox** para el header, los botones y los contenedores de alineación.
- **Diseño mobile-first:** en pantallas menores a 860px el menú se colapsa; la línea de tiempo pasa a un solo carril; las columnas se apilan. El resultado es un sitio funcional en móvil, tableta y escritorio.

### ♿ 3.3. Accesibilidad (criterio explícito de la convocatoria)

- **HTML semántico:** `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`.
- **`skip-link`** para saltar al contenido.
- **`aria-label`**, **`aria-expanded`**, **`aria-pressed`**, **`aria-current`** en los controles interactivos.
- **`focus-visible`** con outline dorado para navegación por teclado.
- **Textos alternativos (`alt`)** descriptivos en todas las imágenes.
- **`prefers-reduced-motion`** desactiva animaciones para quien lo prefiera.
- **Contraste:** el texto principal (`--tinta-suave: #1a1a1a` sobre fondos claros) supera ampliamente el ratio 7:1 que exige WCAG AAA.

---

## 🛠️ 4. Tecnologías empleadas

| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica y accesible. |
| **CSS3** | Variables, Grid, Flexbox, `clamp()`, `aspect-ratio`, `backdrop-filter`, media queries. |
| **JavaScript (ES6+)** | Tema, menú, citas, línea de tiempo, lightbox, animaciones, contadores. Sin frameworks ni librerías externas. |
| **Git / control de versiones** | Organización del proyecto en carpetas (`css/`, `js/`, `html/`, `img/`). |

---

## 🧗 5. Dificultades enfrentadas y solución aplicada

| Dificultad | Solución aplicada |
|---|---|
| **Recorte de imágenes** en las tarjetas del inicio y en las figuras del cuerpo. | Se cambió `object-fit: cover` por `object-fit: contain`, añadiendo un padding suave y un fondo de superficie (`--surface-2`) para que las imágenes se vean completas sin romper el diseño. |
| **Línea de tiempo responsiva:** en móvil, el doble carril se desbordaba. | Se usó una media query que convierte la línea de tiempo en un solo carril vertical, reposicionando los marcadores y el padding de las tarjetas. |
| **Modo oscuro sin duplicar estilos:** cambiar todos los colores manualmente era inviable. | Se centralizó todo el color en variables CSS y se definió un bloque `[data-theme="dark"]` que solo redefine esas variables. |
| **Animaciones que no deben ejecutarse si el usuario las rechaza.** | Se detecta `prefers-reduced-motion` y, si está activo, las animaciones se desactivan y los contadores muestran el valor final directamente. |
| **Accesibilidad del lightbox:** al abrir la imagen, el foco se perdía. | Se implementó un diálogo propio (`role="dialog"`, `aria-modal`) que guarda el elemento que abrió el lightbox y le devuelve el foco al cerrar. |

---

## 🎓 6. Aporte real al estudiantado

### 👥 6.1. ¿A quién beneficia?

1. **Estudiantes de la UNICA (768 miembros de la FEU):** Encuentran un recurso visual y narrativo sobre su propia identidad como universitarios avileños. La historia de la FEU y de la UNICA deja de ser un texto lejano y se convierte en una experiencia que pueden recorrer, filtrar y compartir.
2. **Estudiantes de la enseñanza media (futuro ingreso):** El sitio funciona como una **herramienta de orientación vocacional**. Al conocer la historia de la UNICA y el Proyecto Mella, un estudiante de preuniversitario puede identificarse con la institución y motivarse a ingresar.
3. **Docentes de Historia y de Formación Vocacional:** Pueden usar el sitio como material de apoyo en clases, gracias a sus líneas de tiempo filtrables y sus citas históricas.

### 🧭 6.2. Cómo se pensó la experiencia de usuario (UX)

- **Narrativa en tres capítulos:** la historia se cuenta como un relato con principio (Mella), desarrollo (la FEU) y desenlace (la UNICA). Esto reduce la carga cognitiva y hace que el contenido sea memorable.
- **Jerarquía visual clara:** cada página tiene un *hero* con la idea principal, secciones con títulos grandes y tarjetas que resumen la información. El usuario siempre sabe dónde está y qué puede hacer.
- **Interactividad con propósito:** los filtros de la línea de tiempo y el lightbox no son adornos: permiten al usuario **explorar a su ritmo** y profundizar solo en lo que le interesa.
- **Accesibilidad como base, no como añadido:** el sitio es navegable con teclado, tiene contraste alto y respeta las preferencias del sistema. Esto garantiza que **cualquier estudiante**, incluyendo quienes usan lectores de pantalla, pueda acceder al contenido.

### 💡 6.3. Qué información útil ofrece

- **Cronología completa** de la FEU y de la UNICA, con hitos que no suelen aparecer en los libros de texto.
- **Contexto histórico** de la Reforma Universitaria y del movimiento estudiantil latinoamericano.
- **Vínculo explícito** entre la historia y el presente: el Proyecto Mella, la FICE y los 768 miembros actuales de la FEU.
- **Fuentes consultadas** (en este README) para que el usuario pueda profundizar por su cuenta.

---

## 📚 7. Fuentes consultadas

- **Sobre Julio Antonio Mella y la FEU:**
  - Fidel Castro Cuadra, «Evocan en Cuba ideas de líder estudiantil Julio Antonio Mella» (2024). Disponible en: https://www.fidelcastro.cu/es/noticia/evocan-en-cuba-ideas-de-lider-estudiantil-julio-antonio-mella
  - Granma, «Mella, el líder natural de su generación» (2016). Disponible en: https://www.granma.cu/cuba/2016-03-24/mella-el-lider-natural-de-su-generacion-24-03-2016-23-03-57
  - Granma, «Mella hizo tanto en su corta vida que nunca morirá» (2023). Disponible en: https://www.granma.cu/cuba/2023-03-24/mella-hizo-tanto-en-su-corta-vida-que-nunca-morira-24-03-2023-00-03-42
  - Cuba.cu, «Mella, ejemplo que sobrevive» (2023). Disponible en: https://www.cuba.cu/historia/2023-01-10/mella-ejemplo-que-sobrevive/60578

- **Sobre la historia de la FEU:**
  - Granma, «José Antonio Echeverría Bianchi, a 90 años de su natalicio» (2022). Disponible en: https://www.granma.cu/cuba/2022-07-16/jose-antonio-echeverria-bianchi-a-90-anos-de-su-natalicio-16-07-2022-00-07-53
  - Fidel Castro Cuadra, «20 de Diciembre de 1982» (discurso en el II Congreso de la FEU). Disponible en: https://www.fidelcastro.cu/es/discursos/20-de-diciembre-de-1982

- **Sobre la UNICA (ISACA):**
  - Wikipedia, «Universidad de Ciego de Ávila». Disponible en: https://es.wikipedia.org/wiki/Universidad_de_Ciego_de_%C3%81vila
  - Ecured, «Universidad de Ciego de Ávila». Disponible en: http://www.ecured.cu/index.php?title=Universidad_de_Ciego_de_Ávila
  - Juventud Rebelde, «Entregan distinción mundial a Universidad avileña por su excelencia académica» (2018). Disponible en: https://www.juventudrebelde.cu/cuba/2018-10-25/entregan-distincion-mundial-a-universidad-avilena-por-su-excelencia-academica

---

```

## 📁 8. Estructura del proyecto

├── css/
│ └── styles.css
├── html/
│ ├── mella.html
│ ├── feu.html
│ └── unica.html
├── img/
│ ├── feu/
│ ├── mella/
│ └── unica/
├── js/
│ ├── main.js
│ └── timeline.js
├── index.html
└── README.md

```


## ✅ 9. Conclusión

Este proyecto demuestra que la informática, cuando se pone al servicio de la memoria y de la formación del estudiantado, se convierte en una **herramienta verdaderamente revolucionaria**. Mella fundó la FEU para que los universitarios tuvieran voz y organización; hoy, 104 años después, este sitio web es una prueba de que esa voz se multiplica en el entorno digital.