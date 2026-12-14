#!/bin/sh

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
        -overwrite \
        --quiet
done

echo "processing done"