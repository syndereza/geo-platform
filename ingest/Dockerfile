FROM ghcr.io/osgeo/gdal:alpine-small-3.13.3

WORKDIR /ingest

# Miasto Zamość
ADD https://opendata.geoportal.gov.pl/bdot10k/schemat2021/06/0664_GML.zip .

# powiat zamojski
ADD https://opendata.geoportal.gov.pl/bdot10k/schemat2021/06/0620_GML.zip .

COPY load.sh .

ENTRYPOINT ["/ingest/load.sh"]
CMD ["data"]