/**
 *  Geo-Platform - infrastructure for ingesting, processing, and visualizing spatial data from Polish Geoportal
 *  Copyright (C) 2026  Bartosz Gleń
 *
 *  This program is free software: you can redistribute it and/or modify
 *  it under the terms of the GNU Affero General Public License as published by
 *  the Free Software Foundation, either version 3 of the License, or
 *  (at your option) any later version.
 *
 *  This program is distributed in the hope that it will be useful,
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *  GNU Affero General Public License for more details.
 *
 *  You should have received a copy of the GNU Affero General Public License
 *  along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import {
  Map,
  Marker,
  Popup,
} from "https://unpkg.com/maplibre-gl@^6.22.0/dist/maplibre-gl.mjs";

const ZAMOSC_COORDS = [23.248001591297037, 50.7231292975271];

const map = new Map({
  container: "map",
  style: "/t/style/basemap.json",
  center: ZAMOSC_COORDS,
  zoom: 12,
});

new Marker()
  .setLngLat(ZAMOSC_COORDS)
  .setPopup(new Popup().setText("Miasto Zamość"))
  .addTo(map);
