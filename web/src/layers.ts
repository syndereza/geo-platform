import type { Map as MaplibreMap } from "maplibre-gl";

import {
  BDOT10K_TILES_URL,
  FEATURE_ZOOM_LEVEL,
  GUGIK_ATTRIBUTION,
  ORTHOPHOTO_WMTS,
} from "./config.ts";

const ORTHOPHOTO_TILE_URL =
  `${ORTHOPHOTO_WMTS}?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0` +
  `&LAYER=ORTOFOTOMAPA&STYLE=default&FORMAT=image/png` +
  `&TileMatrixSet=EPSG:3857&TileMatrix={z}&TileRow={y}&TileCol={x}`;

export function addSourcesAndLayers(map: MaplibreMap): void {
  map.on("load", () => {
    map.addSource("bdot10k", {
      type: "vector",
      url: BDOT10K_TILES_URL,
      attribution: GUGIK_ATTRIBUTION,
      minzoom: FEATURE_ZOOM_LEVEL,
    });

    map.addSource("orthophoto", {
      type: "raster",
      tiles: [ORTHOPHOTO_TILE_URL],
      attribution: GUGIK_ATTRIBUTION,
      minzoom: FEATURE_ZOOM_LEVEL,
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
}
