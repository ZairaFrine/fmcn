import geopandas as gpd
import json

print("Cargando archivos...")

anp = gpd.read_file("data/anp.geojson")
rtp = gpd.read_file("data/rtp.shp")
aica = gpd.read_file("data/aica.shp")

scores = []

rtp = rtp.to_crs(anp.crs)
aica = aica.to_crs(anp.crs)

# -------------------------
# Asegurar mismo CRS
# -------------------------

rtp = rtp.to_crs(anp.crs)
aica = aica.to_crs(anp.crs)

resultado = {}

total = len(anp)

for i, row in anp.iterrows():

    p = row

    score = 0

    detalle = []

    cat = str(p["CAT_MANEJO"]).strip()

    superficie = float(p["SUPERFICIE"])

    # -------------------------
    # Categoría
    # -------------------------

    if cat in [
        "Santuario",
        "SANT"
    ]:

        score += 40

        detalle.append({
            "concepto": "Santuario",
            "puntos": 40
        })

    elif cat in [
        "Reserva de la Biosfera",
        "RB"
    ]:

        score += 25

        detalle.append({
            "concepto": "Reserva de la Biosfera",
            "puntos": 25
        })

    # -------------------------
    # Superficie
    # -------------------------

    if superficie > 500000:

        score += 10

        detalle.append({
            "concepto": "Superficie > 500,000 ha",
            "puntos": 10
        })

    # -------------------------
    # RTP
    # -------------------------

    rtp_intersectadas = rtp[rtp.intersects(row.geometry)]
    nombres_rtp = []

    intersecta_rtp = len(rtp_intersectadas) > 0

    if intersecta_rtp:

        score += 20

        detalle.append({
            "concepto": "Intersecta RTP",
            "puntos": 20
        })

        nombres_rtp = rtp_intersectadas["NOMBRE"].tolist()

    # -------------------------
    # AICA
    # -------------------------

    aica_intersectadas = aica[aica.intersects(row.geometry)]
    


    intersecta_aica = len(aica_intersectadas) > 0
    

    nombres_aica = []

    if intersecta_aica:

        score += 15

        detalle.append({
            "concepto": "Intersecta AICA",
            "puntos": 15
        })

        nombres_aica = aica_intersectadas["NOMBRE"].tolist()

    # -------------------------
    # Nivel
    # -------------------------

    if score >= 60:

        prioridad = "ALTA"

    elif score >= 30:

        prioridad = "MEDIA"

    else:
        prioridad = "BAJA"

    scores.append(score)
    resultado[p["ID_ANP"]] = {

        "score": score,

        "prioridad": prioridad,

        "intersecta_rtp": intersecta_rtp,

        "intersecta_aica": intersecta_aica,

        "rtp": nombres_rtp,

        "aica": nombres_aica,

        "detalle": detalle

    }

    print(f"[{i+1}/{total}] {p['NOMBRE']} -> {score}")

# -------------------------
# Guardar JSON
# -------------------------

with open(
    "data/prioridades.json",
    "w",
    encoding="utf-8"
) as f:

    json.dump(
        resultado,
        f,
        ensure_ascii=False,
        indent=4
    )

print("")
print("===================================")
print("prioridades.json generado")
print("===================================")
print("Score mínimo:", min(scores))
print("Score máximo:", max(scores))
print(sorted(scores))