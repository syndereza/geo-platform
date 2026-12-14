import { LngLat, Map, Marker, Popup, setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import "./style.css";

// required for maplibre-gl to work under vite
setWorkerUrl(workerUrl);

const ORTHOPHOTO_WMTS =
  "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMTS/StandardResolution";

const ZAMOSC_COORDS = new LngLat(23.248001591297037, 50.7231292975271);

// Main map
const map = new Map({
  container: document.querySelector<HTMLDivElement>("#map")!,
  style: "https://tiles.openfreemap.org/styles/bright",
  center: ZAMOSC_COORDS,
  zoom: 12,
});

// City marker
new Marker()
  .setLngLat(ZAMOSC_COORDS)
  .setPopup(new Popup().setText("Miasto Zamość"))
  .addTo(map);

// Sources and layers
map.on("load", () => {
  const featureZoomLevel = 10;

  map.addSource("bdot10k", {
    type: "vector",
    url: "http://tiles.localhost/bubd_a",
    attribution: "Główny Urząd Geodezji i Kartografii",
    minzoom: featureZoomLevel,
  });

  map.addSource("orthophoto", {
    type: "raster",
    tiles: [
      `${ORTHOPHOTO_WMTS}?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0` +
        `&LAYER=ORTOFOTOMAPA&STYLE=default&FORMAT=image/png` +
        `&TileMatrixSet=EPSG:3857&TileMatrix={z}&TileRow={y}&TileCol={x}`,
    ],
    attribution: "Główny Urząd Geodezji i Kartografii",
    minzoom: featureZoomLevel,
  });

  map.addLayer({
    id: "ortho",
    type: "raster",
    source: "orthophoto",
  });

  map.addLayer({
    id: "buildings",
    type: "line",
    source: "bdot10k",
    "source-layer": "bubd_a",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#96ff69",
      "line-width": 1,
    },
  });
});
