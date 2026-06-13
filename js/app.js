// =========================
// Init map
// =========================

const map = L.map('map', {
    zoomControl: true
}).setView([23.6345, -102.5528], 5);

let estadosLayer = null;

let anpLayer = null;
let anpData = null;

let rtpLayer = null;
let rtpData = null;

let aicaLayer = null;
let aicaData = null;

const infoPanel = document.getElementById("info");


let prioridades = {};
let detalleHTML = "";

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution:'&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
).addTo(map);

// =========================
// Carga estados
// =========================

fetch("data/estados.geojson")
.then(response => response.json())
.then(data => {

    estadosLayer = L.geoJSON(data,{
        style:estiloEstado,
        onEachFeature:alSeleccionarEstado
    });
    estadosLayer.addTo(map);
    map.fitBounds(estadosLayer.getBounds());

})
.catch(error=>{
    console.error(error);
    alert("No fue posible cargar estados.geojson");
});

document
.getElementById("chkEstados")
.addEventListener("change",function(){

    if(this.checked){
        map.addLayer(estadosLayer);
    }
    else{
        map.removeLayer(estadosLayer);
    }

});


// =========================
// Carga ANP
// =========================
fetch("data/anp.geojson")
.then(response=>response.json())
.then(data=>{
    anpData = data;
    crearFiltrosANP(data);
    dibujarANP();
}).catch(error=>{
    console.error(error);
    alert("No fue posible cargar anp.geojson");
});


document
.getElementById("chkANP")
.addEventListener("change",function(){
    if(this.checked){
        map.addLayer(anpLayer);
    }
    else{
        map.removeLayer(anpLayer);
    }
});


function crearFiltrosANP(data){
    const contenedor = document.getElementById("anpFilters");

    const categorias =
        [...new Set(
            data.features.map(
                f => f.properties.CAT_MANEJO
            )
        )];

    categorias.sort();
    let html = "";
    categorias.forEach(cat=>{
        html += `
            <label class="checkbox-item">
                <input type="checkbox" class="chkCategoria" value="${cat}" checked >
                <span> ${nombresCategorias[cat] || cat} </span>
            </label>
        `;
    });
    contenedor.innerHTML = html;
    document
        .querySelectorAll(".chkCategoria")
        .forEach(chk=>{
            chk.addEventListener(
                "change",
                dibujarANP
            );
        });
}

function dibujarANP(){

    if(anpLayer){
        map.removeLayer(anpLayer);
    }

    const categoriasSeleccionadas =
        [...document.querySelectorAll(".chkCategoria")]
        .filter(x=>x.checked)
        .map(x=>x.value);

    const filtradas = {
        type:"FeatureCollection",
        features:anpData.features.filter(f=>
            categoriasSeleccionadas.includes(
                f.properties.CAT_MANEJO
            )
        )
    };

    anpLayer = L.geoJSON(
        filtradas,
        {
            style:estiloANP,
            onEachFeature:alSeleccionarANP
        }
    );
    anpLayer.addTo(map);
}




// =========================
// Carga RTP
// =========================
fetch("data/rtp.geojson")
.then(r=>r.json())
.then(data=>{

    rtpData = data;
    rtpLayer = L.geoJSON(data,{
        style:estiloRTP,
        onEachFeature:function(feature,layer){
            const p = feature.properties;
            layer.bindTooltip(
                p.NOMBRE || p.Nom || "RTP",
                {
                    sticky:true
                }
            );
        }
    });
    rtpLayer.addTo(map);
});

document
.getElementById("chkRTP")
.addEventListener("change",function(){
    if(this.checked){
        map.addLayer(rtpLayer);
    }
    else{
        map.removeLayer(rtpLayer);
    }   
});





// =========================
// Carga AICA
// =========================
fetch("data/aica.geojson")
.then(r=>r.json())
.then(data=>{
    aicaData = data;
    aicaLayer = L.geoJSON(data,{
        style:estiloAICA,
        onEachFeature:function(feature,layer){
            const p = feature.properties;
            layer.bindTooltip(
                p.NOMBRE || p.Nom || "AICA",
                {
                    sticky:true
                }
            );
        }
    });
    aicaLayer.addTo(map);
});


document
.getElementById("chkAICA")
.addEventListener("change",function(){
    if(this.checked){
        map.addLayer(aicaLayer);
    }
    else{
        map.removeLayer(aicaLayer);
    }
});



// =========================
// Carga Prioridades
// =========================
fetch("data/prioridades.json")
    .then(r => r.json())
    .then(data => {
        prioridades = data;
        console.log("Prioridades cargadas");
        if (anpData) {
            dibujarANP();
        }
    });




// =========================
// Estilos estados
// =========================


function estiloEstado() {
    return {
        color: "#3F51B5",
        weight: 2,
        fillColor: "#5C6BC0",
        fillOpacity: 0.35
    };
}

function resaltarEstado(e){
    const layer = e.target;
    layer.setStyle({
        weight:4,
        color:"#0D47A1",
        fillColor:"#42A5F5",
        fillOpacity:0.55
    });

}

function quitarResaltado(e){
    estadosLayer.resetStyle(e.target);
}


// =========================
// Estilos ANP
// =========================
function colorCategoria(cat){
    switch(cat){
        case "APFF":
            return "#2E7D32";

        case "RB":
            return "#1565C0";

        case "PN":
            return "#EF6C00";

        case "MN":
            return "#7B1FA2";

        case "APRN":
            return "#00897B";
        
        case "SANT":
            return "#795548";

        default:
            return "#616161";
    }
}


function estiloANP(feature){

    const p = feature.properties;
    const pr = prioridades[p.ID_ANP];
    let color = "#43A047";
    if(pr){
        color = colorPrioridad(pr.score);
    }
    return{
        color:color,
        weight:2,
        fillColor:color,
        fillOpacity:0.45
    };
}

function resaltarANP(e){
    e.target.setStyle({
        color:"#9C27B0",
        weight:3,
        fillColor:"#CE93D8",
        fillOpacity:0.65
    });
} 

function quitarResaltadoANP(e){
    anpLayer.resetStyle(e.target);  
}



// =========================
// Estilos RTP
// =========================

function estiloRTP(){
    return{
        color:"#C62828",
        weight:2,
        fillColor:"#EF5350",
        fillOpacity:0.20
    };
}

// =========================
// Estilos AICA
// =========================

function estiloAICA(){
    return{
        color:"#6A1B9A",
        weight:2,
        fillColor:"#AB47BC",
        fillOpacity:0.20
    };
}



// =========================
// OnSelect Estado
// =========================

function alSeleccionarEstado(feature, layer){

    const p = feature.properties;

    layer.bindTooltip(
        `
        <div class="estado-tooltip">
            <i class="fa-solid fa-map-location-dot"></i>
            ${p.nomgeo}
        </div>
        `,
        {
            sticky: true,
            direction: "top",
            opacity: 1
        }
    );

    
    layer.bindPopup(`<div class="popup-header"> <i class="fa-solid fa-map-location-dot"></i> ${p.nomgeo} </div> `);

    layer.on({

        mouseover:resaltarEstado,
        mouseout:quitarResaltado,

        click:function(){

            layer.openPopup();

            map.fitBounds(layer.getBounds());

            const p = feature.properties;

            infoPanel.innerHTML = `
                <div class="info-header theme-state">
                <div class="info-badge">
                    Entidad Federativa
                </div>
                <div class="info-header-title">
                    <i class="fa-solid fa-map-location-dot"></i>
                    ${p.nomgeo}
                </div>
                <div class="info-header-subtitle">
                    Entidad Federativa
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-users"></i>
                    Población
                </div>
                <div class="info-value">
                    ${Number(p.pob_total).toLocaleString()}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-person-dress"></i>
                    Mujeres
                </div>
                <div class="info-value">
                    ${Number(p.pob_femenina).toLocaleString()}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-person"></i>
                    Hombres
                </div>
                <div class="info-value">
                    ${Number(p.pob_masculina).toLocaleString()}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-house"></i>
                    Viviendas habitadas
                </div>
                <div class="info-value">
                    ${Number(p.total_viviendas_habitadas).toLocaleString()}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-fingerprint"></i>
                    Clave INEGI
                </div>
                <div class="info-value">
                    ${p.cvegeo}
                </div>
                </div>
                `;

        }

    });

}



// =========================
// OnSelect ANP
// =========================


function alSeleccionarANP(feature, layer){

    const p = feature.properties;
    const pr = prioridades[p.ID_ANP];

    // Tooltip
    layer.bindTooltip(
        `
        <div class="estado-tooltip">
            <i class="fa-solid fa-leaf"></i>
            ${p.NOMBRE}
        </div>
        `,
        {
            sticky:true,
            direction:"top"
        }
    );
    
    layer.bindPopup(`<div class="popup-header"> <i class="fa-solid fa-leaf"></i> ${p.NOMBRE} </div> `);

    layer.on({
        mouseover:resaltarANP,
        mouseout:quitarResaltadoANP,
        click:function(){
            const p = feature.properties;
            const prioridad = prioridades[p.ID_ANP];
            let detalleHTML = "";

            if(prioridad){

                prioridad.detalle.forEach(item=>{

                    detalleHTML += `

                    <div class="info-card">

                        <div class="info-label">

                            <i class="fa-solid fa-check"></i>

                            ${item.concepto}

                        </div>

                        <div class="info-value">

                            +${item.puntos}

                        </div>

                    </div>

                    `;

                });

            }

            layer.openPopup();

            map.fitBounds(layer.getBounds());

            infoPanel.innerHTML = `
                
                <div class="info-header theme-anp">
                    <div class="info-badge">
                        Área Natural Protegida
                    </div><br>
                    <div class="info-header-title">
                        <i class="fa-solid fa-leaf"></i>
                        ${p.NOMBRE}
                    </div>
                    <div class="info-header-subtitle">
                        ${nombresCategorias[p.CAT_MANEJO] || p.CAT_MANEJO}
                    </div>
                </div>
                <div class="info-card">
                    <div class="info-label">
                        <i class="fa-solid fa-chart-line"></i>
                        Índice de Prioridad
                    </div>
                    <div class="info-value">
                        ${prioridad.score} puntos
                    </div>
                </div>

                <div class="info-card">
                    <div class="info-label"> <i class="fa-solid fa-circle-exclamation"></i> Nivel </div>
                    <div class="info-value"> ${prioridad.prioridad} </div>
                    <hr>
                    <h3> <i class="fa-solid fa-brain"></i> Índice de Prioridad </h3>
                    ${detalleHTML}
                </div>
                
                
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-location-dot"></i>
                    Estado(s)
                </div>
                <div class="info-value">
                    ${p.ESTADOS}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-earth-americas"></i>
                    Región
                </div>
                <div class="info-value">
                    ${p.REGION}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-ruler-combined"></i>
                    Superficie
                </div>
                <div class="info-value">
                    ${Math.round(p.SUPERFICIE).toLocaleString()} ha
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-calendar-days"></i>
                    Primer decreto
                </div>
                <div class="info-value">
                    ${formatearFecha(p.PRIM_DEC)}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-hashtag"></i>
                    ID ANP
                </div>
                <div class="info-value">
                    ${p.ID_ANP}
                </div>
                </div>
                <div class="info-card">
                <div class="info-label">
                    <i class="fa-solid fa-file-lines"></i>
                    ID DOF
                </div>
                <div class="info-value">
                    ${p.ID_DOF}
                </div>
                </div>
                `;

        }

    });

}




// =========================
// Helpers
// =========================

function formatearFecha(fecha){

    if(!fecha || fecha.startsWith("1899"))
        return "No disponible";

    return new Date(fecha).toLocaleDateString(
        "es-MX",
        {
            year:"numeric",
            month:"long",
            day:"numeric"
        }
    );

}


const nombresCategorias = {
    "APFF": "Área de Protección de Flora y Fauna",
    "RB": "Reserva de la Biosfera",
    "PN": "Parque Nacional",
    "MN": "Monumento Natural",
    "APRN": "Área de Protección de Recursos Naturales",
    "SANT": "Santuario"
};

function calcularPrioridad(feature){
    let score = 0;
    const p = feature.properties;

    // categoría
    if(p.CAT_MANEJO=="S")
        score+=40;

    if(
        p.CAT_MANEJO=="RB" ||
        p.CAT_MANEJO=="Reserva de la Biosfera"
    )
        score+=25;

    // superficie

    if(p.SUPERFICIE>500000)
        score+=10;

    // RTP

    let intersectaRTP=false;

    for(const rtp of rtpData.features){
        if(turf.booleanIntersects(feature,rtp)){
            intersectaRTP=true;
            score+=20;
            break;
        }

    }

    // AICA

    let intersectaAICA=false;

    for(const aica of aicaData.features){
        if(turf.booleanIntersects(feature,aica)){
            intersectaAICA=true;
            score+=15;
            break;
        }
    }

    return{
        score,
        intersectaRTP,
        intersectaAICA
    };

}


function obtenerNivel(score){
    if(score >= 60)
        return "ALTA";
    if(score >= 30)
        return "MEDIA";
    return "BAJA";
}

function colorPrioridad(score){
    if(score >= 60)
        return "#C62828";
    if(score >= 30)
        return "#F9A825";
    return "#2E7D32";
}
