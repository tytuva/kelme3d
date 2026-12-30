# Kelmė 3D

[Miesto žemėlapis](https://tytuva.github.io/kelme3d/#miestas) · [Visas rajonas](https://tytuva.github.io/kelme3d/#rajonas)

- [Kelmės rajono savivaldybė](https://tytuva.github.io/kelme3d/#savivaldybe)
- [Kelmės kultūros centras ir Žemaitės viešoji biblioteka](https://tytuva.github.io/kelme3d/#kultura)
- [Kelmės Jono Graičiūno gimnazija](https://tytuva.github.io/kelme3d/#gimnazija)
- [Kelmės „Aukuro“ pagrindinė mokykla](https://tytuva.github.io/kelme3d/#aukuras)
- [Kelmės krašto muziejus · Dvaro rūmai](https://tytuva.github.io/kelme3d/#rumai)
- [Kelmės krašto muziejus · Vartų pastatas](https://tytuva.github.io/kelme3d/#vartai)
- [Kelmės krašto muziejus · Svirnas](https://tytuva.github.io/kelme3d/#svirnas)
- [Kelmės bažnyčia](https://tytuva.github.io/kelme3d/#kelme)
- [Tytuvėnų bažnyčia ir vienuolynas](https://tytuva.github.io/kelme3d/#ansamblis)

Apytikslės eksterjerų rekonstrukcijos. Šaltiniai ir licencijos pateikti žemėlapio skiltyje „Šaltiniai“.

Naudojama CesiumJS, Esri World Imagery ir OpenStreetMap. Reikalingas WebGL 2. Vietinei peržiūrai paleiskite HTTP serverį šiame kataloge.

## Įterpimas į svetainę

```html
<iframe src="https://tytuva.github.io/kelme3d/" title="Kelmės rajonas 3D" width="100%" height="650" loading="lazy" allowfullscreen></iframe>
```

## Kelmės dvaro sodyba

[Parkas](https://tytuva.github.io/kelme3d/#parkas) · [Planas](https://tytuva.github.io/kelme3d/#parkas-planas) · [Parteris](https://tytuva.github.io/kelme3d/#parkas-kiemas) · [Tvenkiniai](https://tytuva.github.io/kelme3d/#parkas-tvenkiniai)

[Visas ansamblis viename GLB faile](Kelmes-dvaras.glb). Žemėlapis atskirai įkelia rūmus, svirną, vartus ir parko aplinką. Aplinkos modelio atskaitos taškas sutampa su rūmų centru. Vartų kryptis pakeista iš −58° į −148°. Po dvaro kompleksu reljefas lokaliai išlygintas. Takai, medžiai, krantai, aplinkiniai namai ir ūkiniai pastatai pavaizduoti apytiksliai.

## Rajono sluoksniai

[Kelmės panorama](https://tytuva.github.io/kelme3d/#reljefas) rodo miestą iš pietų. Per „Laikas ir sluoksniai“ galima pasirinkti ankstesnę nuotrauką ir sulyginti jos rakursą su 3D modeliu. Istoriniai vaizdai yra nuotraukos. Rakursai apytiksliai.

- Aukščiai gauti iš [Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/). Tai paviršiaus modelis, apimantis ir augaliją bei pastatus. Po GLB modeliais suformuotos lygios aikštelės. Aukščiai skirti vizualizacijai.
- [Namų duomenys](data/namai.gz) © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Atrinkti uždari pastatų kontūrai pagal Kelmės rajono savivaldybės ribą. Neapibrėžtos paskirties pastatai atrinkti pagal plotą ir kitus požymius. Jie gali apimti ūkinius pastatus. Aplink GLB modelius dalis kontūrų paslėpta.
- GZIP suspausto JSON eilutė saugo OSM kelio ID, aukštį decimetrais, numanomos paskirties požymį ir ilgumos bei platumos poras milijonosiomis laipsnio dalimis nuo 22° E ir 55° N. Aukščiai apskaičiuoti pagal height, building:levels arba plotą. Langai, spalvos ir stogai yra scheminiai.
- Iki 850 m nuo kameros iki grupės centro generuojami langai ir keturkampių žemų namų šlaitiniai stogai. Iki 4,2 km rodomi paprasti tūriai. Toliau lieka pagrindo žemėlapis ir objektų žymos. Detalūs GLB rodomi atskirai pagal atstumą ir pasirinktą vaizdą.

### Duomenų atnaujinimas

Projekto šakniniame aplanke su Node.js 24 įdiekite priklausomybes naudodami npm install --no-save osm-pbf-parser@2.3.0 geotiff@3.0.5. Atsisiųskite [Lietuvos ištrauką](https://download.geofabrik.de/europe/lithuania-latest.osm.pbf) kaip lt.pbf ir [22°](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N55_00_E022_00_DEM/Copernicus_DSM_COG_10_N55_00_E022_00_DEM.tif) bei [23°](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N55_00_E023_00_DEM/Copernicus_DSM_COG_10_N55_00_E023_00_DEM.tif) rastrus kaip 22.tif ir 23.tif.

    node --max-old-space-size=3200 tools/osm.cjs
    node tools/build.mjs

Skelbkite tik atnaujintus data/*.gz failus ir pakeiskite jų versiją rajonas.js. Tarpinių duomenų ir priklausomybių į saugyklą nekelkite.
