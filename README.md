# FMCN - Prototipo de Plataforma Geoespacial para Apoyo a la Toma de Decisiones

## Descripción

Este proyecto corresponde a un prototipo funcional.

El objetivo es demostrar cómo una plataforma basada en tecnologías abiertas puede integrar información geográfica oficial, facilitar su visualización y proporcionar mecanismos básicos de análisis y priorización para apoyar la toma de decisiones.

> **Importante:** Este proyecto es un prototipo demostrativo con fines de evaluación técnica y no representa una implementación institucional oficial de FMCN.

---

# Características

- Mapa interactivo utilizando Leaflet.
- Mapa base OpenStreetMap.
- Visualización de Estados de México.
- Visualización de Áreas Naturales Protegidas (ANP).
- Activación y desactivación de capas.
- Filtrado dinámico por categoría de manejo.
- Información detallada mediante panel lateral.
- Popups interactivos.
- Tooltip sobre elementos del mapa.
- Coloreado por nivel de prioridad.
- Sistema de priorización basado en múltiples criterios.
- Procesamiento previo mediante Python y GeoPandas.

---

# Tecnologías utilizadas

## Backend

- PHP
- Apache (XAMPP)

## Frontend

- HTML5
- CSS3
- JavaScript
- Leaflet.js
- Font Awesome

## Procesamiento geoespacial

- Python 3
- GeoPandas
- Pandas
- Shapely

---

# Fuentes de datos

El prototipo utiliza información pública proveniente de organismos oficiales.

- INEGI
- CONANP
- CONABIO
- OpenStreetMap

Los datos conservan sus respectivos derechos y condiciones de uso establecidos por cada institución.

---

# Requisitos

## Desarrollo local

- XAMPP (Apache + PHP)
- PHP 8 o superior
- Navegador moderno
- Python 3.x (únicamente para generar el archivo de prioridades)

## Librerías de Python

```bash
pip install geopandas
pip install pandas
pip install shapely
```

---

# Instalación

1. Clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

2. Copiar el proyecto dentro de:

```text
xampp/htdocs/FMCN
```

3. Iniciar Apache desde XAMPP.

4. Abrir en el navegador:

```text
http://localhost/FMCN/
```

---

# Generación de prioridades

El archivo `prioridades.json` es generado previamente mediante Python utilizando GeoPandas.

Ejecutar:

```bash
python generar_prioridades.py
```

El script:

- Lee las Áreas Naturales Protegidas.
- Calcula intersecciones con RTP.
- Calcula intersecciones con AICA.
- Evalúa reglas de priorización.
- Genera `data/prioridades.json`.

Posteriormente la aplicación consume este archivo automáticamente.

---

# Criterios de priorización implementados

El prototipo utiliza un modelo demostrativo basado en:

- Categoría de manejo.
- Superficie.
- Intersección con Regiones Terrestres Prioritarias (RTP).
- Intersección con Áreas de Importancia para la Conservación de las Aves (AICA).

Los resultados se representan mediante un esquema visual tipo semáforo.

> Este modelo tiene fines demostrativos y puede enriquecerse con criterios científicos y ambientales adicionales definidos por especialistas.

---

# Demo

## Repositorio

https://github.com/ZairaFrine/fmcn.git

## Demo pública

https://sme-mexico.space/FMCN/

---

# Posibles mejoras futuras

- Sistema de autenticación por roles.
- Panel administrativo.
- Integración con PostGIS.
- Actualización automática de capas oficiales.
- Consumo de servicios WMS/WFS.
- Dashboard con indicadores.
- Estadísticas territoriales.
- Integración con imágenes satelitales.
- Exportación de reportes.
- API REST institucional.
- Historial de cambios y auditoría.
- Integración con fuentes de datos en tiempo real.

---

# Licencia

Este repositorio tiene fines exclusivamente académicos y de evaluación técnica.

Las capas geográficas y datos utilizados pertenecen a sus respectivas instituciones de origen y deben utilizarse conforme a sus licencias y términos oficiales.