# Programa Eureka 2026 - QA Automatizador - Semana 4

Proyecto web estático que documenta la ejecución de los 31 casos de prueba de la API REST de solicitudes de la Semana 2, las conclusiones y recomendaciones para el desarrollo, un plan de pruebas web con 85 casos (WEB-01 a WEB-85) y una plantilla para registrar casos de prueba.

## Sitio publicado

[Ver el sitio en GitHub Pages](https://brandondic.github.io/ejercicio-semana-4/)

## Descripción

Este sitio presenta de forma ordenada los resultados de la ejecución del plan de pruebas definido en la Semana 2. Incluye el detalle de cada caso (TC-01 a TC-31), las evidencias de la ejecución, las conclusiones y recomendaciones derivadas de ella, un plan de pruebas para aplicaciones web y un formato base para documentar casos de prueba.

## Objetivos del proyecto

- Documentar la ejecución de los casos de prueba de la API REST de solicitudes.
- Registrar evidencias y resultados por caso.
- Presentar las conclusiones y recomendaciones para el equipo de desarrollo.
- Describir un plan de pruebas para aplicaciones web.
- Definir un formato base para la documentación de casos de prueba.

## Estructura del proyecto

```text
qa-semana4/
├── README.md
├── .gitignore
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   ├── LOGO-1.webp
│   │   └── evidencias-postman/
│   │       ├── Admin/
│   │       │   └── admin-01-tc05-tc29-tc30-tc31.png
│   │       ├── Gestor/
│   │       │   ├── gestor-01-tc01-a-tc07.png
│   │       │   ├── gestor-02-tc08-a-tc11.png
│   │       │   ├── gestor-03-tc12-a-tc16.png
│   │       │   ├── gestor-04-tc17-a-tc21.png
│   │       │   ├── gestor-05-tc21-a-tc23.png
│   │       │   └── gestor-06-tc26-a-tc28.png
│   │       └── Lector/
│   │           └── lector-01-tc04-tc06-tc24-tc25.png
│   └── js/
│       ├── script.js
│       ├── tailwind-config.js
│       ├── ejecucion-pruebas.js
│       ├── scroll-to-top.js
│       ├── plan-pruebas.js
│       └── exportar-word.js
├── components/
│   ├── navbar.html
│   ├── footer.html
│   └── scroll-top.html
├── pages/
│   ├── ejecucion-pruebas.html
│   ├── conclusiones.html
│   ├── plan-pruebas.html
│   └── formato-casos.html
└── test-data/
    ├── casos-prueba.json
    └── plan-pruebas-web.json  # 85 casos: WEB-01 a WEB-85
```

## Contenido incluido

### Página principal
- `index.html`: inicio del proyecto con tarjetas de acceso a cada sección.

### Páginas de contenido
- `pages/ejecucion-pruebas.html`: resumen de la ejecución, tabla de los casos TC-01 a TC-31 (con requisito y prioridad), matriz de cobertura por requisito, casos propuestos PROP-01 a PROP-22 y evidencias.
- `pages/conclusiones.html`: conclusiones y recomendaciones para el desarrollador.
- [`pages/plan-pruebas.html`](./pages/plan-pruebas.html): plan de pruebas web con 85 casos (WEB-01 a WEB-85), que cubren pruebas funcionales, responsive, de compatibilidad y rendimiento. Propone automatización mediante IntelliJ IDEA, Cucumber, Selenium WebDriver y Gradle; JMeter se usa para carga concurrente de la página de login y sus recursos, sin repetir los casos funcionales de API.
- `pages/formato-casos.html`: estructura base para registrar casos de prueba (incluye requisito y prioridad) y un ejemplo real.

### Componentes y datos
- `components/`: navbar (con menú hamburguesa en móvil), footer y botón de volver arriba, compartidos por todas las páginas. Se cargan con `assets/js/script.js`; el botón usa `assets/js/scroll-to-top.js`.
- `test-data/casos-prueba.json`: resumen, requisitos, los 31 casos ejecutados (`casos`) y los casos propuestos aún sin ejecutar (`casosPropuestos`). `assets/js/ejecucion-pruebas.js` los muestra en las tablas, el resumen y la matriz de cobertura.
- `test-data/plan-pruebas-web.json`: alcance web, criterios, roles, cronograma, herramientas de automatización de interfaz, referencias, los 85 casos WEB y riesgos. `assets/js/plan-pruebas.js` los muestra en la página del plan y permite exportarlos.
- `assets/js/exportar-word.js`: genera el plan en formato Word (`.doc`) para descargarlo desde la página del plan. Word lo abre directamente.

## Cómo ejecutar localmente

1. Clonar el repositorio y entrar a la carpeta del proyecto:

   ```bash
   git clone https://github.com/brandondic/ejercicio-semana-4.git
   cd ejercicio-semana-4
   ```

2. Levantar un servidor local desde la raíz del proyecto (requiere Python 3):

   ```bash
   python3 -m http.server 8000
   ```

3. Abrir en el navegador: [http://localhost:8000](http://localhost:8000)

Alternativamente, se puede usar cualquier servidor estático (por ejemplo, `npx serve`) o la extensión Live Server de VS Code.

Para detener el servidor, presionar `Ctrl + C` en la terminal.

> **Importante:** no abrir `index.html` directamente desde el sistema de archivos (`file://`). El navbar, el footer y la tabla de casos se cargan con `fetch`, y el navegador lo bloquea sin servidor.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (carga de componentes y tabla de casos)
- Tailwind CSS (CDN)
- Git y GitHub
- GitHub Pages (publicación)

## Consideraciones

- El proyecto es una presentación estática sin backend.
- Tailwind CSS se carga desde CDN, por lo que se requiere conexión a internet. La configuración de colores está en `assets/js/tailwind-config.js`.
- El sitio es responsive y se revisó sin scroll horizontal entre 320 y 1440 px. Las tablas anchas se desplazan dentro de su contenedor, que se puede recorrer con el teclado.
- Las rutas relativas funcionan tanto en la raíz como dentro de `pages/`, y en el sitio desplegado en GitHub Pages.
- Para agregar una página nueva, crear el archivo en `pages/`, copiar la estructura de una existente y agregar el enlace en `components/navbar.html`.

## Estado del proyecto

- Los casos TC-01 a TC-31 están documentados con estado **Aprobado** (31 de 31), según el reporte de ejecución de Newman.
- Los casos PROP-01 a PROP-22 están propuestos y pendientes de ejecución o de definición de reglas de negocio. Los requisitos (RF/RNF) se infirieron de los casos de la Semana 2 y deben confirmarse con el equipo.
- Las capturas de la ejecución en Postman están en `assets/img/evidencias-postman/` (carpetas Gestor, Lector y Admin) y se muestran en `pages/ejecucion-pruebas.html`.
- Repositorio publicado en GitHub y sitio disponible en [GitHub Pages](https://brandondic.github.io/ejercicio-semana-4/).
