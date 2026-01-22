# CV Web Ultra-ATS - DIEGO SÁNCHEZ LEÓN

Este proyecto contiene el código fuente de un CV web profesional, optimizado específicamente para superar los filtros de los sistemas **ATS (Applicant Tracking System)** y ofrecer una lectura rápida y eficiente a **reclutadores y clientes**.

## 🚀 Características Principales

- **ATS-Friendly:** Estructura de una sola columna real, uso de HTML semántico y encabezados estándar.
- **Diseño Profesional:** Estilo "Google-style", limpio, de alto contraste y legible.
- **Optimizado para Impresión:** Incluye estilos `@media print` para generar un PDF profesional de 1 o 2 páginas.
- **Funcionalidades de Contacto:** Botones para copiar email y teléfono al portapapeles.
- **SEO & Social:** Incluye Meta Tags de Open Graph, Twitter Cards y Schema.org (JSON-LD).
- **Carga Ultra-Rápida:** Sin dependencias externas, solo HTML5, CSS3 y Vanilla JavaScript.

## 📁 Estructura del Proyecto

```text
/
├─ index.html       # Estructura principal y SEO
├─ styles.css       # Diseño y estilos de impresión
├─ main.js         # Lógica de portapapeles y UX
├─ assets/
│  └─ files/
│     └─ cv-diego-sanchez-leon.pdf (Colocar PDF real aquí)
└─ README.md        # Instrucciones de despliegue
```

## 🌐 Instrucciones de Despliegue

### 1. GitHub Pages (Paso a paso)
Ya he inicializado un repositorio Git local por ti. Para subirlo a GitHub:
1. Crea un repositorio **vacío** en GitHub llamado `cv-diego-sanchez`.
2. Copia la URL de tu repositorio (ej: `https://github.com/tu-usuario/cv-diego-sanchez.git`).
3. Ejecuta estos comandos en tu terminal:
   ```bash
   git remote add origin https://github.com/tu-usuario/cv-diego-sanchez.git
   git branch -M main
   git push -u origin main
   ```
4. En GitHub, ve a **Settings** > **Pages** y selecciona la rama `main` para activar tu web.

### 2. Netlify (Automático)
He incluido un archivo `netlify.toml` para que tu sitio sea seguro y rápido.
1. Entra en [Netlify](https://app.netlify.com/).
2. Haz clic en **"Add new site"** > **"Import an existing project"**.
3. Selecciona **GitHub** y elige el repositorio que acabas de crear.
4. Netlify detectará automáticamente la configuración y desplegará tu CV cada vez que hagas un cambio.

## 📄 Generación del PDF (Para LinkedIn/ATS)
Aunque esta web es ultra-ATS friendly, muchas plataformas piden un archivo físico.
1. Abre tu web desplegada en Chrome.
2. `Ctrl + P` > Guardar como PDF.
3. El archivo resultante será 100% legible por los escáneres ATS de LinkedIn e Indeed.

---
**Desarrollado por Diego Sánchez León**  
*Analista Programador | Desarrollador Web Full-Stack*
