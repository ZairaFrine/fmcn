<!DOCTYPE html>
<html lang="es-mx">

<head>
    <meta charset="UTF-8">
    <title>FMCN - Plataforma Territorial</title>
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
    <link rel="stylesheet" href="css/style.css">
    <script src="js/kit_fontawesome_349ee9c857.js" ></script>
    <link rel="icon" type="image/png" href="./img/LOGO-FMCN-BLANCO.png">
</head>

<body>
    <div id="sidebar">
        <div class="sidebar-header">
            <img
        src="./img/LOGO-FMCN-BLANCO.png"
        alt="FMCN"
        class="sidebar-logo"
    >
            <h2> Fondo Mexicano para la Conservación de la Naturaleza </h2>
            <span>Plataforma Territorial</span>
        </div>

        <div class="panel">
            <h3>Capas</h3>
            <label class="checkbox-item">
                <input type="checkbox" id="chkEstados" checked >
                <span><i class="fa-regular fa-map"></i>Límites estatales</span>
            </label>

            <label class="checkbox-item">
                <input type="checkbox" id="chkANP" checked >
                <span> <i class="fa-solid fa-leaf"></i> Áreas Naturales Protegidas </span>
            </label>
            <label class="checkbox-item">
                <input type="checkbox" id="chkRTP" checked disabled>
                <span> <i class="fa-solid fa-mountain"></i> Regiones Terrestres Prioritarias </span>
            </label>
            <label class="checkbox-item">
                <input type="checkbox" id="chkAICA" checked disabled>
                <span> <i class="fa-solid fa-dove"></i> Áreas de Importancia para la Conservación de las Aves </span>
            </label>
        </div>
        <div class="panel">
            <h3>
                <i class="fa-solid fa-filter"></i>
                Filtros de ANP
            </h3>
            <div id="anpFilters"> </div>
        </div>
        
        

        <div class="panel">
            <h3>Información</h3>
            <div id="info" class="info-panel">
                <div class="info-empty">
                    <i class="fa-solid fa-map-location-dot"></i>
                    <h3>Plataforma Territorial FMCN</h3>
                    <p>
                        Selecciona un Estado o un Área Natural Protegida
                        para consultar su información.
                    </p>
                </div>
            </div>
        </div>
    </div>

    <div id="map"></div>


<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="js/app.js"></script>
</body>
</html>