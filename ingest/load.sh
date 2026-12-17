#!/bin/sh

#
# Geo-Platform - infrastructure for ingesting, processing, and visualizing spatial data from Polish Geoportal
# Copyright (C) 2026  Bartosz Gleń
#
# This program is free software: you can redistribute it and/or modify
# it under the terms of the GNU Affero General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# This program is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU Affero General Public License for more details.
#
# You should have received a copy of the GNU Affero General Public License
# along with this program.  If not, see <https://www.gnu.org/licenses/>.
#

DIR="$1"

for z in *.zip; do 
    unzip -njd data "$z" '*.xml';
done
LAYERS="$(ls -1 $DIR | grep '\.xml$')"


for LAYER in $LAYERS; do
    echo "processing $LAYER ..."
    
    ogr2ogr -f PostgreSQL \
        PG:"host=$POSTGRES_HOST port=$POSTGRES_PORT dbname=$POSTGRES_DB user=$POSTGRES_USER password=$POSTGRES_PASSWORD" \
        "$DIR/$LAYER" \
        -nln $(echo "$LAYER" | sed -E 's/^.+(\w{4}_\w).xml$/\1/') \
        -lco GEOMETRY_NAME=geom \
        --quiet
done

echo "processing done"