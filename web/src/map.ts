import { Map, setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import { INITIAL_ZOOM, MAP_STYLE_URL, ZAMOSC_COORDS } from "./config.ts";

// required for maplibre-gl to work under vite
setWorkerUrl(workerUrl);

export function createMap(container: HTMLElement): Map {
  return new Map({
    container,
    style: MAP_STYLE_URL,
    center: ZAMOSC_COORDS,
    zoom: INITIAL_ZOOM,
  });
}
