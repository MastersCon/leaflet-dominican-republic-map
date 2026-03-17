document.addEventListener('DOMContentLoaded', function() {
    // Variables Globales
    let maskLayerGroup = L.layerGroup();
    let isMaskActive = true;
    let isDarkMode = true;
    let showLabels = true;
    
    // Función generadora de URLs para Tiles de CartoDB
    function getTileUrl(dark, labels) {
        const theme = dark ? 'dark' : 'light';
        const style = labels ? 'all' : 'nolabels';
        return `https://{s}.basemaps.cartocdn.com/${theme}_${style}/{z}/{x}/{y}{r}.png`;
    }

    let currentTileLayer;

    const map = L.map('map', {
        center: [18.7357, -70.1627], 
        zoom: 8,
        minZoom: 8,
        maxBounds: [[17.366, -72.008], [19.932, -68.322]],
        maxBoundsViscosity: 1.0,
        scrollWheelZoom: false,
        attributionControl: false
    });

    currentTileLayer = L.tileLayer(getTileUrl(isDarkMode, showLabels), { maxZoom: 19 }).addTo(map);

    if (window.location.protocol === 'file:') {
        alert("⚠ ERROR DE CORS DETECTADO: Los navegadores bloquean la carga del archivo GeoJSON cuando abres el HTML directamente desde tus carpetas (file://).\n\nPara que la máscara funcione, debes abrir 'example.html' usando un Servidor Local (Ej: extensión Live Server en VSCode, o a través de artisan serve en Laravel).");
    }

    fetch('dom.geo.json')
        .then(res => {
            if (!res.ok) throw new Error("File not found or CORS error");
            return res.json();
        })
        .then(data => {
            const outerRing = [[90, -180], [90, 180], [-90, 180], [-90, -180], [90, -180]];
            const holes = [];
            let geometry = data.features ? data.features[0].geometry : data.geometry;
            
            if (geometry.type === 'Polygon') {
                holes.push(geometry.coordinates[0].map(c => [c[1], c[0]]));
            } else if (geometry.type === 'MultiPolygon') {
                geometry.coordinates.forEach(poly => holes.push(poly[0].map(c => [c[1], c[0]])));
            }
            
            function updateMaskColors() {
                maskLayerGroup.clearLayers();
                const bgColor = isDarkMode ? '#0A0A1F' : '#f0f2f5';
                const strokeColor = isDarkMode ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)';

                L.polygon([outerRing, ...holes], {
                    color: 'transparent', fillColor: bgColor, fillOpacity: 1, interactive: false
                }).addTo(maskLayerGroup);

                holes.forEach(hole => {
                    L.polygon(hole, {
                        color: strokeColor, weight: 1.5, fill: false, interactive: false
                    }).addTo(maskLayerGroup);
                });
            }

            updateMaskColors();
            maskLayerGroup.addTo(map);

            // ==========================================
            //  LÓGICA DE LOS BOTONES DE CONTROL
            // ==========================================

            const btnMask = document.getElementById('btnMask');
            const badgeMask = document.getElementById('badgeMask');
            btnMask.addEventListener('click', () => {
                isMaskActive = !isMaskActive;
                if (isMaskActive) {
                    map.addLayer(maskLayerGroup);
                    btnMask.classList.add('active'); badgeMask.innerText = 'ON';
                } else {
                    map.removeLayer(maskLayerGroup);
                    btnMask.classList.remove('active'); badgeMask.innerText = 'OFF';
                }
            });

            const btnTheme = document.getElementById('btnTheme');
            const badgeTheme = document.getElementById('badgeTheme');
            btnTheme.addEventListener('click', () => {
                isDarkMode = !isDarkMode;
                document.body.classList.toggle('light-mode');
                btnTheme.querySelector('span:first-child').innerText = 'Modo Oscuro';
                
                if (isDarkMode) {
                    btnTheme.classList.add('active'); badgeTheme.innerText = 'ON';
                } else {
                    btnTheme.classList.remove('active'); badgeTheme.innerText = 'OFF';
                }
                
                map.removeLayer(currentTileLayer);
                currentTileLayer = L.tileLayer(getTileUrl(isDarkMode, showLabels), { maxZoom: 19 }).addTo(map);
                updateMaskColors();
            });

            const btnLabels = document.getElementById('btnLabels');
            const badgeLabels = document.getElementById('badgeLabels');
            btnLabels.addEventListener('click', () => {
                showLabels = !showLabels;
                if (showLabels) {
                    btnLabels.classList.add('active'); badgeLabels.innerText = 'ON';
                } else {
                    btnLabels.classList.remove('active'); badgeLabels.innerText = 'OFF';
                }
                map.removeLayer(currentTileLayer);
                currentTileLayer = L.tileLayer(getTileUrl(isDarkMode, showLabels), { maxZoom: 19 }).addTo(map);
            });

            // ==========================================
            //  LÓGICA DE EXPORTAR CÓDIGO HTML
            // ==========================================
            const btnExport = document.getElementById('btnExport');
            btnExport.addEventListener('click', () => {
                const bgColor = isDarkMode ? '#0A0A1F' : '#f0f2f5';
                const strokeColor = isDarkMode ? "'rgba(255, 255, 255, 0.15)'" : "'rgba(0, 0, 0, 0.15)'";
                const tileUrl = getTileUrl(isDarkMode, showLabels);
                
                // Generar script condicional para la mascara
                const maskScript = isMaskActive ? `
    // Cargar GeoJSON y Aplicar Máscara
    fetch('dom.geo.json')
        .then(res => res.json())
        .then(data => {
            const outerRing = [[90, -180], [90, 180], [-90, 180], [-90, -180], [90, -180]];
            const holes = [];
            let geometry = data.features ? data.features[0].geometry : data.geometry;
            
            if (geometry.type === 'Polygon') {
                holes.push(geometry.coordinates[0].map(c => [c[1], c[0]]));
            } else if (geometry.type === 'MultiPolygon') {
                geometry.coordinates.forEach(poly => holes.push(poly[0].map(c => [c[1], c[0]])));
            }
            
            // Polígono Invertido
            L.polygon([outerRing, ...holes], {
                color: 'transparent',
                fillColor: '${bgColor}', // Mismo color del fondo
                fillOpacity: 1,
                interactive: false
            }).addTo(map);

            // Borde sutil
            holes.forEach(hole => {
                L.polygon(hole, {
                    color: ${strokeColor},
                    weight: 1.5,
                    fill: false,
                    interactive: false
                }).addTo(map);
            });
        });` : '';

                const htmlCode = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>República Dominicana - Map</title>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <style>
        body { margin: 0; padding: 0; background-color: ${bgColor}; display: flex; justify-content: center; align-items: center; height: 100vh; }
        #map { width: 80%; height: 600px; border-radius: 15px; background: ${bgColor}; }
    </style>
</head>
<body>
    <div id="map"></div>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"><\/script>
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const map = L.map('map', {
                center: [18.7357, -70.1627], 
                zoom: 8, minZoom: 8,
                maxBounds: [[17.366, -72.008], [19.932, -68.322]],
                scrollWheelZoom: false, attributionControl: false
            });

            L.tileLayer('${tileUrl}', { maxZoom: 19 }).addTo(map);
${maskScript}
        });
    <\/script>
</body>
</html>`;
                
                navigator.clipboard.writeText(htmlCode).then(() => {
                    const originalText = btnExport.querySelector('span:first-child').innerText;
                    btnExport.querySelector('span:first-child').innerText = '¡Código Copiado!';
                    btnExport.style.background = '#10b981';
                    setTimeout(() => {
                        btnExport.querySelector('span:first-child').innerText = originalText;
                        btnExport.style.background = '#8b5cf6';
                    }, 2000);
                });
            });

        })
        .catch(e => {
            console.error("Error cargando la máscara (dom.geo.json):", e);
        });
});
