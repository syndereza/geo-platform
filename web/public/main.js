import {
  Map,
  Marker,
  Popup,
} from "https://unpkg.com/maplibre-gl@^6.22.0/dist/maplibre-gl.mjs";

const ZAMOSC_COORDS = [23.248001591297037, 50.7231292975271];

const tilesUrl = `${location.protocol}//tiles.${location.hostname}`;

const map = new Map({
  container: "map",
  style: `${tilesUrl}/styles/basemap.json`,
  center: ZAMOSC_COORDS,
  zoom: 12,
});

new Marker()
  .setLngLat(ZAMOSC_COORDS)
  .setPopup(new Popup().setText("Miasto Zamość"))
  .addTo(map);
