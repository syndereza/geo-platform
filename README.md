# Geo Platform

**A Docker-based spatial data platform for ingesting, processing, and visualizing geospatial data from Polish Geoportal.**

## Overview

Geo Platform is an open-source infrastructure project designed to ingest, store, and serve spatial data from [Poland's Geoportal](https://opendata.geoportal.gov.pl/). The platform focuses on **reproducible infrastructure**, making it easy to deploy and maintain.

The project currently targets the **Zamość region** (city and county) in Poland, using the **BDOT10k** dataset — a detailed topographic database containing buildings, roads, rivers, and administrative borders.

## Architecture

The platform consists of the following services:

| Component        | Technology                              | Purpose                                                              |
| ---------------- | --------------------------------------- | -------------------------------------------------------------------- |
| Router           | [Traefik](https://traefik.io/)          | Reverse proxy and router                                             |
| Spatial Database | [PostGIS](https://postgis.net/)         | PostgreSQL with PostGIS extension for storing vector geospatial data |
| Tile Server      | [Martin](https://martin.maplibre.org/)  | Vector tile server serving MapLibre-compatible tiles                 |
| Ingest Pipeline  | [GDAL](https://gdal.org/)               | ETL process for downloading and loading GML data into PostGIS        |
| Web Map          | [MapLibre GL JS](https://maplibre.org/) | Web-based map client                                                 |
| Metrics          | [Prometheus](https://prometheus.io/)    | Monitoring and metrics collection                                    |

## Deployment

### Deployment Workflow

1. **Bootstrap** a fresh server with a non-root user.
2. **Provision** the server with security hardening and Docker.
3. **Deploy** the application.

## Usage

### Running Locally

```bash
# Clone the repository
git clone https://github.com/syndereza/geo-platform.git
cd geo-platform

# Create .env file (use ansible/templates/.env.j2 as reference)
cp ansible/templates/.env.j2 .env
# Edit .env with your PostgreSQL credentials

# Run ingest
docker compose run --rm ingest

# Start all services
docker compose up -d
```

Then open `http://localhost` in your browser to view the map.

### Production Deployment

```bash
# From the ansible directory
cd ansible

# create your inventory
cp inventory.ini.example inventory.ini

# bootstrap
ansible-playbook -i inventory.ini bootstrap.yml

# provision
ansible-playbook -i inventory.ini provision.yml

# deploy (replace `domain.tld` with your domain)
SERVER_HOSTNAME=domain.tld ansible-playbook -i inventory.ini deploy.yml -e "run_ingest=True"
```

## Configuration

### Tile Server Configuration

The Martin tile server is configured via `tile-server/config.yml`:

- Defines PostGIS connection
- Maps database tables to vector tile sources
- Configures SRID, geometry columns, and geometry types
- Publishes MapLibre style files

### Map Style

The `tile-server/styles/basemap.json` defines:

- **Sources**: Vector tile endpoints and orthophoto WMTS
- **Layers**: Rendering rules for buildings, roads, rivers, borders
- **Zoom levels**: Minimum zoom for each layer (buildings: 12, roads: 11, rivers: 8)

## License

GNU AGPL 3.0

Please see the [`LICENSE.txt`](./LICENSE.txt) file for details.

## Contributing

The project follows a **GitHub Flow** workflow with pull requests to the `dev` branch. Continuous integration validates:

- Docker Compose configuration
- Ansible playbooks (via `ansible-lint`)

## Future Work

- [ ] Additional data sources and regions
- [ ] Prefect-based ETL pipeline (currently using simple shell scripts)
- [ ] Grafana dashboards for observability
- [ ] OGC Web Services (WMS, WFS) alongside Martin
