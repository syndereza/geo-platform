FROM ghcr.io/osgeo/gdal:alpine-small-3.13.3

WORKDIR /ingest

# Miasto Zamość
ADD https://opendata.geoportal.gov.pl/bdot10k/schemat2021/06/0664_GML.zip .
COPY load.sh .

RUN apk add unzip && mkdir data \
 && unzip -jd data *.zip '*.xml' && rm *.zip 

ENTRYPOINT ["/ingest/load.sh"]
CMD ["data"]