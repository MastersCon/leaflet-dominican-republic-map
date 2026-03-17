# Leaflet Dominican Republic Exclusive Map Mask 🇩🇴

![Leaflet Map Dominican Republic](https://img.shields.io/badge/Leaflet.js-OpenSource-green) ![GeoJSON](https://img.shields.io/badge/Data-GeoJSON-blue) ![Author](https://img.shields.io/badge/Author-ARCADIGHUB-orange)

## 📸 Vistas Previas del Mapa

![Preview 1](preview-1.png)
![Preview 2](preview-2.png)
![Preview 3](preview-3.png)

Este repositorio contiene el código y los archivos necesarios para crear un mapa interactivo usando **Leaflet.js** que **muestra única y exclusivamente la República Dominicana**, aplicando una técnica avanzada de máscara invertida (inverted polygon mask). 

Ideal para desarrolladores web, proyectos SIG (GIS), y aplicaciones hechas en Laravel, React, Vue o Vanilla JS que requieran mostrar puntos geográficos en República Dominicana sin la distracción visual de países vecinos como Haití, Puerto Rico o el resto del mundo.

## 🌟 Características Principales
- **Recorte Perfecto (High-Res GeoJSON):** Utiliza la geometría oficial de GeoBoundaries (ADM0) para un borde hiperpreciso de las costas y la frontera domínico-haitiana.
- **Máscara Invertida Inteligente:** Crea un polígono ciego que cubre el mundo entero con un agujero exacto para la República Dominicana.
- **Integración Transparente:** Permite que cualquier proveedor de tiles de mapas (CartoDB, OpenStreetMap, Mapbox, Google Maps) se muestre debajo de la isla, mientras oscurece sus alrededores.
- **Fácil de Personalizar:** Código simplificado, fácil de inyectar en cualquier proyecto frontend.

## 📂 Archivos Incluidos
- `dom.geo.json`: El archivo GeoJSON con las coordenadas exactas de la frontera dominicana.
- `example.html`: Código fuente (Vanilla HTML/JS) demostrando cómo inicializar el mapa y aplicar la máscara con Leaflet.

## 🚀 Instrucciones de Instalación
1. Copia el archivo `dom.geo.json` a la carpeta pública (`public`, `assets`, etc.) de tu proyecto web.
2. Asegúrate de tener incluidos los scripts y estilos de Leaflet en tu HTML:
   ```html
   <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
   <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
   ```
3. Crea un contenedor para tu mapa en tu HTML:
   ```html
   <div id="map" style="height: 600px; width: 100%; background-color: #0A0A1F;"></div>
   ```
4. Inicializa el mapa utilizando el código de ejemplo provisto en `example.html`. Aún cuando utilices frameworks modernos (React-Leaflet, Vue2Leaflet), el concepto del `L.polygon` invertido se aplica exactamente igual.
5. **Tip Diseño:** Asegúrate de cambiar `fillColor: '#0A0A1F'` al color exacto del fondo de tu página web para lograr el efecto de fusión perfecta (blend).

## 💡 Palabras Clave (Keywords)
`República Dominicana` `Leaflet.js Map` `Dominican Republic GeoJSON` `Interactive Map DR` `Inverted Polygon Mask Leaflet` `Mapa Interactivo RD` `Frontera República Dominicana` `GIS`

---

## 👨‍💻 Autoría y Créditos
Creado, optimizado y mantenido por **[ARCADIGHUB](https://arcadighub.com/)**.

Si estás buscando soluciones avanzadas de desarrollo de software, diseño web premium, e infraestructura tecnológica en República Dominicana, visita **[arcadighub.com](https://arcadighub.com/)**.

*Desarrollado originalmente como parte de la infraestructura tecnológica para WRO República Dominicana.*
