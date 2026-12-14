# Wax District

Wax District es una tienda web estática dedicada a vinilos de música electrónica, reediciones y discos de segunda mano. Presenta novedades, un catálogo, fichas de producto con preescuchas y una sección de contacto e información legal.

## Tecnologías

- **HTML5** para la estructura y el contenido de las páginas.
- **CSS3** para el diseño y los ajustes responsive.
- **JavaScript** sin framework para algunas interacciones de la interfaz.
- **Google Fonts (Roboto)** y **Remix Icon**, cargados desde servicios externos.
- Imágenes locales en JPG y WebP, un favicon SVG y pistas de audio MP3.

No se detectan gestor de paquetes, framework ni dependencias locales.

## Estructura del proyecto

```text
proyecto a mano/
├── index.html
├── catalogo.html
├── segunda-mano.html
├── producto.html
├── legal.html
├── css/
│   ├── index.css
│   ├── catalogo.css
│   ├── segunda-mano.css
│   ├── producto.css
│   └── legal.css
├── js/
│   ├── index.js
│   ├── catalogo.js
│   ├── segunda-mano.js
│   ├── producto.js
│   └── legal.js
├── assets/
│   ├── audio/          # Pistas MP3 para las preescuchas
│   ├── favicon/
│   │   └── vinyl-icon.svg
│   ├── opengraph/
│   │   └── opengraph-vinyl.jpg
│   └── imágenes de discos en JPG y WebP
└── README.md
```

## Arquitectura

Cada página HTML enlaza su hoja CSS y su script JavaScript propios. Las páginas comparten imágenes y otros recursos locales; `producto.html` utiliza además las pistas de `assets/audio/`. Roboto y Remix Icon se solicitan a servicios externos.

```mermaid
flowchart TD
    Inicio["index.html"] --> CSSInicio["css/index.css"]
    Inicio --> JSInicio["js/index.js"]
    Catalogo["catalogo.html"] --> CSSCatalogo["css/catalogo.css"]
    Catalogo --> JSCatalogo["js/catalogo.js"]
    SegundaMano["segunda-mano.html"] --> CSSSegunda["css/segunda-mano.css"]
    SegundaMano --> JSSegunda["js/segunda-mano.js"]
    Producto["producto.html"] --> CSSProducto["css/producto.css"]
    Producto --> JSProducto["js/producto.js"]
    Legal["legal.html"] --> CSSLegal["css/legal.css"]
    Legal --> JSLegal["js/legal.js"]
    Inicio --> Assets["assets/ · imágenes, favicon y audio"]
    Catalogo --> Assets
    SegundaMano --> Assets
    Producto --> Assets
    Legal --> Assets
    Producto --> Audio["assets/audio/*.mp3"]
    Inicio -.-> Externos["Google Fonts · Remix Icon"]
    Catalogo -.-> Externos
    SegundaMano -.-> Externos
    Producto -.-> Externos
    Legal -.-> Externos
```

## Páginas y funcionalidades

- **Inicio (`index.html`):** muestra novedades y una selección de segunda mano.
- **Catálogo (`catalogo.html`):** presenta discos con artista, título, sello y precio; incluye controles visuales de filtro por género, formato y precio.
- **Segunda mano (`segunda-mano.html`):** lista discos usados con información sobre el estado del vinilo y la portada.
- **Producto (`producto.html`):** ofrece una ficha del álbum de Aphex Twin, su descripción, precio, disponibilidad, tracklist con pistas de audio y discos relacionados.
- **Contacto y legal (`legal.html`):** contiene un formulario de contacto, datos de atención y showroom, y textos legales.
- Todas las páginas incluyen una cabecera con navegación y un pie con enlaces a secciones, géneros y contenido legal.

Los scripts implementan el menú desplegable en pantallas pequeñas. También permiten ampliar imágenes mediante una lightbox en las páginas que muestran imágenes de producto, y reproducir o pausar las pistas en la ficha del producto. Los botones de compra, cesta, cuenta y wishlist, la búsqueda, los filtros y el formulario aparecen como interfaz, pero los scripts revisados no implementan compra, filtrado, búsqueda ni envío de formulario.

## Navegación

Los enlaces principales y del pie permiten acceder a Inicio, Catálogo, Segunda Mano y Contacto y Legal. Desde el catálogo se puede abrir la ficha de producto del disco enlazado.

```mermaid
flowchart LR
    Inicio["Inicio<br/>index.html"] --> Catalogo["Catálogo<br/>catalogo.html"]
    Inicio --> SegundaMano["Segunda Mano<br/>segunda-mano.html"]
    Inicio --> Legal["Contacto y Legal<br/>legal.html"]
    Catalogo --> Producto["Ficha de producto<br/>producto.html"]
    Catalogo --> SegundaMano
    Catalogo --> Legal
    SegundaMano --> Catalogo
    SegundaMano --> Legal
    Producto --> Catalogo
    Producto --> Legal
    Legal --> Inicio
    Legal --> Catalogo
    Legal --> SegundaMano
```

## Estilos y diseño

La carpeta `css/` contiene una hoja por página. En ellas se organizan los estilos del encabezado, navegación, contenido, tarjetas y pie; hay reglas responsive con puntos de corte observados en torno a 480, 600 y 768 px. La lightbox y el menú utilizan clases de estado (`isVisible` e `isActive`) que JavaScript añade o retira.

## JavaScript

Los scripts de `js/` se cargan con `defer` y se ocupan de interacciones específicas de su página:

- `index.js`, `catalogo.js` y `segunda-mano.js`: alternan el menú móvil y abren/cerran la lightbox para las imágenes de discos.
- `producto.js`: además controla la lightbox de la ficha y los discos relacionados, y reproduce o pausa las pistas; al iniciar una pista pausa las demás.
- `legal.js`: alterna el menú móvil.

## Instalación y ejecución

No se requieren instalaciones ni comandos de compilación. Abre `index.html` directamente en un navegador para recorrer el sitio, o abre cualquiera de los otros archivos HTML para ir a una página concreta. Para cargar Roboto y Remix Icon es necesaria una conexión a Internet; las imágenes y pistas referenciadas se sirven desde `assets/`.
