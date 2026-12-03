import * as maplibregl from "https://unpkg.com/maplibre-gl@^6.20.0/dist/maplibre-gl.mjs";

const map = new maplibregl.Map({
  container: "map",
  style: "https://tiles.openfreemap.org/styles/bright",
  center: [23.248001591297037, 50.7231292975271],
  zoom: 12,
});

map.on("load", () => {
  map.addSource("bdot10k", {
    type: "vector",
    url: "http://tiles.localhost/bubd_a",
  });

  map.addLayer({
    id: "contour-lines",
    type: "line",
    source: "bdot10k",
    "source-layer": "bubd_a",
    layout: {
      "line-join": "round",
      "line-cap": "round",
    },
    paint: {
      "line-color": "#ff69b4",
      "line-width": 1,
    },
  });
});
