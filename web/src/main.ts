import { Marker, Popup } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import "./style.css";

import { ZAMOSC_COORDS } from "./config.ts";
import { addSourcesAndLayers } from "./layers.ts";
import { createMap } from "./map.ts";

const map = createMap(document.querySelector<HTMLDivElement>("#map")!);

new Marker()
  .setLngLat(ZAMOSC_COORDS)
  .setPopup(new Popup().setText("Miasto Zamość"))
  .addTo(map);

addSourcesAndLayers(map);
