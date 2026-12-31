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

[Visas ansamblis viename GLB faile](Kelmes-dvaras.glb). Žemėlapis atskirai įkelia rūmus, svirną, vartus ir parko aplinką. Aplinkos modelio atskaitos taškas sutampa su rūmų centru. Vartų kryptis pakeista iš −58° į −148°. Ant lokaliai išlyginto rajono reljefo abiem laikotarpiams sumodeliuotas apytikslis 6,6 m šlaitas tarp tvenkinio ir rūmų. Takai, medžiai, krantai, aplinkiniai namai ir ūkiniai pastatai pavaizduoti apytiksliai.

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

## Kelmės dvaras apie 1920 m.

[Vaizdas nuo tvenkinio](https://tytuva.github.io/kelme3d/#parkas-tvenkiniai-1920) · [Rūmai](https://tytuva.github.io/kelme3d/#rumai-1920) · [Istorinis GLB](dvaras-1920.glb)

Pasirinkite „Apie 1920 m.“ arba „Dabar“. Kamera išlaiko padėtį, o fotoaparato mygtukas grąžina prie tvenkinio. Skiltyje „Laikas ir sluoksniai“ galima atverti seną nuotrauką greta 3D vaizdo ir perjungti laikotarpį.

Šaltiniai – nežinomo fotografo šeimos archyvo vaizdai [Rūmai ir tvenkinys](https://commons.wikimedia.org/wiki/File:Dwór_i_staw_w_Kielmach_(ca_1920).jpg) ir [Rūmai, vartai ir tvenkinys](https://commons.wikimedia.org/wiki/File:Widok_na_dwór,_bramę_i_staw_w_Kielmach_(ca_1920).jpg), viešoji sritis.

Tai interpretacinė rekonstrukcija. Nuotraukose matomi fasadų siluetai, medžių grupės, pakrantės pastatai ir tiltas. Priestato, tilto, kitų statinių ir želdinių matmenys bei padėtis, stogų ir fasadų spalvos, šlaitas ir takai yra apytiksliai. Rūmų ir vartų pagrindas bei svirnas perimti iš dabartinio modelio. Už dvaro ribų žemėlapio pagrindas šiuolaikinis.

## Tarpukario Kelmė

[Miesto centras](https://tytuva.github.io/kelme3d/#centras-1938) · [Aikštė](https://tytuva.github.io/kelme3d/#centras-aikste-1938) · [Vytauto gatvė](https://tytuva.github.io/kelme3d/#centras-vytauto-1938) · [Sinagogos](https://tytuva.github.io/kelme3d/#centras-sinagogos-1938) · [Krautuvės](https://tytuva.github.io/kelme3d/#centras-krautuves-1938) · [Spaudos kioskas](https://tytuva.github.io/kelme3d/#centras-spauda-1938) · [Planas](https://tytuva.github.io/kelme3d/#centras-planas-1938)

Perjungiklis „Tarpukaris / Dabar“ išlaiko kameros padėtį. „Nuotraukos ir 3D“ atveria nuorodas į fotografijas ir papildomus rakursus. Failai [centras-1938.glb](centras-1938.glb) ir [centras-dabar.glb](centras-dabar.glb) naudoja Draco glaudinimą. Atskaitos taškas 55.63079° N, 22.93297° E. Vietinė šiaurės kryptis pasukta 23° vakarų link.

Istorinis vaizdas apibendrina 1937–1939 m. ir ankstesnių nuotraukų architektūros motyvus. Apytiksliai atkurtos senosios turgaus aikštės prieigos ir dalis gretimų gatvių. Dabartinės gatvės padeda orientuotis. Sklypų ribos, statinių vietos bei dydžiai, nematomi fasadai, spalvos, aplinka ir turgaus dienos scena yra interpretacija. Dabartinis katalikų bažnyčios modelis naudojamas kaip panoramos orientyras. Toliau už centro rodomas dabartinis žemėlapis.

- [Kelmė senose fotografijose](https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/) – Kelmės rajono savivaldybės Žemaitės viešosios bibliotekos rinkinys. Naudotos pagrindinės ir turgaus aikščių, žydų kvartalo krautuvių, spaudos kiosko, sinagogų (J. Lingys, 1938 m.) bei Vytauto gatvės (1939 m.) fotografijos.
- [Kelmės miesto bendrasis planas](https://www.kelme.lt/wp-content/uploads/2022/03/Aiskinamasis-rastas.pdf#page=33) – istorinės aikštės ir gatvių kryptys.
- [Poly Haven](https://polyhaven.com/) CC0 paviršiai – dark_wood, red_bricks_04, white_plaster_02, clay_roof_tiles_02, cobblestone_05, leafy_grass. Iškabų ir lapijos tekstūros sukurtos šiam modeliui.

### Ką rodo trylika palyginimų

Šaltinis – [Kelmės Žemaitės viešosios bibliotekos fotografijų rinkinys](https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/). Nuotraukos skirtingų laikotarpių. Galerijoje jos visos lyginamos su viena interpretacine 1937–1939 m. scena. Nuotraukos įkeliamos iš bibliotekos svetainės.

| Vaizdas | Modelyje tikslinta | Ko negalima patvirtinti iš šio kadro |
|---|---|---|
| [Sinagogos, 1938 m.](https://tytuva.github.io/kelme3d/#centras-foto-1-1938) | Du dideli medinio fasado langai, pakopinis stogas, mūrinės sinagogos arkų ir karnizų dekoras, tvoros tarpas, vandens kolonėlė | Tikslūs atstumai, kiemo pusė ir stogų spalvos |
| [Turgaus aikštė](https://tytuva.github.io/kelme3d/#centras-foto-2-1938) | Dviejų medinių namų frontonai, tarpas tarp namų, bažnyčios bokšto kryptis ir žmonių grupės | Ankstesnis užstatymas galėjo keistis iki 1938 m. |
| [Pagrindinė aikštė](https://tytuva.github.io/kelme3d/#centras-foto-3-1938) | Dešinėje atkurtas aptvertas stiebas su trispalve. Tolumoje kairėje – šviesus namas su paaukštintu viduriu, balkonu ir žemesniais sparnais, dešinėje – vienaukštis su šlaitiniu stogu | Stiebo aukštis, audinio spalvos ir šventės dalyvių skaičius. Modelyje rodoma turgaus diena |
| [Kioskas, apie 1937 m.](https://tytuva.github.io/kelme3d/#centras-foto-4-1938) | Plokščias viršus, kampiniai strypai, „ŽURNALAI“, atskiras „SPAUDA“ skydas, gretimo namo platus stoglangis | Smulki iškabos eilutė įskaitoma tik iš dalies |
| [Vytauto gatvė, 1939 m.](https://tytuva.github.io/kelme3d/#centras-foto-5-1938) | Žemesnis užstatymas, mažesni medžiai ir pėsčiųjų eilė | Sniegas ir konkreti eisena neatkurti |
| [Krautuvės](https://tytuva.github.io/kelme3d/#centras-foto-6-1938) | Į gatvelę atsukti įėjimai, išsikišę antrieji aukštai, medinės atramos ir nevienodi fasadai | Gatvelės plotis ir už posūkio esantys kiemai |
| [Turgaus aikštės fragmentas](https://tytuva.github.io/kelme3d/#centras-foto-7-1938) | Iš laužytos užstatymo linijos išsikišęs dviaukštis, balkonai ir skirtingo pločio gretimi namai | Tikslus sklypas ir šoninių fasadų proporcijos |
| [Pagrindinė gatvė](https://tytuva.github.io/kelme3d/#centras-foto-8-1938) | Dviaukščiai plytų mūro fasadai, balkonai, iškilus parapetas ir vitrinos | Tolumoje esančio bokšto bei iškabų detalės |
| [Vaizdas iš bokšto](https://tytuva.github.io/kelme3d/#centras-foto-9-1938) | Pagrindinės gatvės perspektyva, skirtingos kraigų kryptys, užstatymo tankis | Tolimesni kvartalai už rekonstrukcijos ribų |
| [Antroji panorama iš bokšto](https://tytuva.github.io/kelme3d/#centras-foto-10-1938) | Dviaukščio namo frontonas, gatvės plotis, aptvarai ir vežimai | Apie 1915 m. vaizdas, užstatymas vėliau galėjo kisti |
| [Evangelikų bažnyčia](https://tytuva.github.io/kelme3d/#centras-foto-11-1938) | Šventoriaus tvora, medžiai, stulpai ir bokštas | Želdiniai pavaizduoti vasarą |
| [Kražių gatvė](https://tytuva.github.io/kelme3d/#centras-foto-12-1938) | Medinių namų eilės ir katalikų bažnyčios bokštas | Apie 1915 m. perspektyva, namų vietos apytikslės |
| [Katalikų bažnyčia](https://tytuva.github.io/kelme3d/#centras-foto-13-1938) | Pietinis fasadas, bokštas ir stogas | Kameros vieta apytikslė |

### Dabartinis centras ir parduotuvės

„Parduotuvės ir gatvės“ atveria atskirus vaizdus iš gatvės. Pastatų gatvės pusėms palyginti naudotos [Google Street View panoramos](https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=55.63079,22.93297). Panoramų vaizdai į modelius neįkelti. Naudotos ir [Vytauto Didžiojo g. 49 parduotuvės](https://www.senukai.lt/stores/399) bei [J. Janonio g. prekybos centro](https://www.lrytas.lt/verslas/rinkos-pulsas/2021/03/24/news/kelmeje-atidaroma-nauja-norfa-parduotuve-18756662) nuotraukos. Užstatymas, želdiniai ir ženklinimas yra apytiksliai. Visų pastatų galinių fasadų, kiemų ir priestatų nuotraukų nėra.

| Vieta | Pagrindiniai požymiai |
|---|---|
| [Vytauto Didžiojo g. 49](https://tytuva.github.io/kelme3d/#maxima-vytauto) | Oranžinė iškyša, „Maximos“ ir „Senukų“ iškabos, laiptai ir pandusas |
| [Kooperacijos g. 41](https://tytuva.github.io/kelme3d/#maxima-kooperacijos) | Ilgas mūrinis „Maximos“ korpusas, trikampis frontonas, mėlynas stogelis |
| [Birutės g. 7](https://tytuva.github.io/kelme3d/#iki-birutes) | „Iki“ pirmame aukšte, rožinė apdaila, žalios vitrinos, balkonai |
| [S. Šilingo g. 5](https://tytuva.github.io/kelme3d/#norfa-silingo) | Mūrinis „Norfos“ kampas su vitrinomis ir iškaba virš stogo |
| [J. Janonio g. 23](https://tytuva.github.io/kelme3d/#norfa-janonio) | Tamsios apdailos plokštės, oranžinis stogelis |
| [Sankryža](https://tytuva.github.io/kelme3d/#centras-sankryza) | Kampinių pastatų stogai, balkonai, vaistinės įėjimas, šviesoforai ir gėlynas |
| [Vytauto Didžiojo g. 80](https://tytuva.github.io/kelme3d/#centras-vitrinos) | Dviejų aukštų vitrinos, piliastrai, kampinis frontonas ir „MBC“ bei „Telia“ iškabos |

[Gatvių modelį](gatves.glb) galima išjungti skiltyje „Laikas ir sluoksniai“. Jame apie 54 km Kelmės ir jos prieigų gatvių bei privažiavimų. Tai 3D vizualizacija. Juostų pločiai, šaligatviai, žibintai, šviesoforai ir dalis ženklinimo sumodeliuoti apytiksliai.

[Geometrijos duomenys](data/centras-osm.json) © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), per Geofabrik. Vietinės koordinatės metrais. Atskaitos taškas ir ašių posūkis nurodyti laukuose „origin“ ir „rotation“. „build“ įrašai saugo 62 kontūrų identifikatorius, pastatų tipus, aukštų skaičius (0 reiškia nežinomą) ir kontūro taškus. „roads“ įrašai saugo OSM kelio ID, pavadinimą, klasę, sankryžos tipą ir trasos taškus. „parking“ pateikia aikštelių kontūrus, „cross“ – perėjų taškus.

## Vytauto Didžiojo gatvė

[Kultūros centras](https://tytuva.github.io/kelme3d/#kultura) rodomas dabartiniame žemėlapyje. [Evangelikų reformatų bažnyčia](https://tytuva.github.io/kelme3d/#evangeliku) matoma ir [tarpukario vaizde](https://tytuva.github.io/kelme3d/#evangeliku-1938). Abiem laikotarpiais naudojamas tas pats bažnyčios pastatas. Istoriniame vaizde šventorius, medžiai ir tvora yra centro modelio dalis. Bokšto fasadas pritaikytas pagal senąją nuotrauką.

Abu modeliai turi bendrą koordinačių pradžią. Žemėlapis surenka GLB failus iš aplanke „objektai“ saugomų dalių. Norėdami atsisiųsti visą modelį, pasirinkite „Apie pastatą“ → „Atsisiųsti originalų GLB“.

## Dvi bažnyčios ir senosios gatvės

[Vytauto gatvė](https://tytuva.github.io/kelme3d/#centras-rytai-1938) jungia turgavietę su evangelikų bažnyčia. [Kražių gatvė](https://tytuva.github.io/kelme3d/#centras-kraziu-1938) veda link [katalikų bažnyčios](https://tytuva.github.io/kelme3d/#kelme-1938). Tarpukario katalikų bažnyčia su aplinka įkeliama iš šešių „objektai/kelme1938“ dalių. Visą originalų GLB galima atsisiųsti atvėrus bažnyčios aprašymą tarpukario vaizde.

Pagal [Žemaitės viešosios bibliotekos fotografijas](https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/) atkurta gatvės perspektyva ir atskiri fasadai. Kiemai, želdiniai, nematomos namų pusės ir sklypų ribos interpretuoti. Kai kurios nuotraukos ankstesnės už 1937–1939 m.

## Kelmės užstatymas ir kelias į dvarą

[Miesto planas](https://tytuva.github.io/kelme3d/#centras-miesto-planas-1938) · [Pakelė](https://tytuva.github.io/kelme3d/#centras-dvaro-kelias-1938) · [1938 m. užtvanka](https://tytuva.github.io/kelme3d/#centras-foto-14-1938)

Miesto ir slėnio vaizdas apie 1938 m. sujungtas su ankstesniu dvaro modeliu apie 1920 m. Atkurtos tik dalies miesto sodybos. Tai interpretacija, skirta erdvei pažinti. Istorinių sklypų ribų ar pastatų išlikimo iš jos nustatyti negalima.

- [Vietos ir keliai](data/tarpukaris.json) pateikti vietinėje centro koordinačių sistemoje. X ašis nukreipta 23° į šiaurę nuo rytų, Y ašis – 23° į vakarus nuo šiaurės. Kampai matuojami laipsniais nuo X ašies prieš laikrodžio rodyklę. Kelių pavadinimai aprašomieji. Orientuojantis naudotas ir dabartinis © OpenStreetMap žemėlapis.
- [1944-12-22 skrydis GX-1292-SD](https://tiles.arcgis.com/tiles/JsmgSi5uHprzmR5k/arcgis/rest/services/RasterGX_1292_SD_package/MapServer) padėjo įvertinti stogų ir kiemų vietas (GX, 220). Karo laikų aerofotografija neatspindi viso ankstesnio užstatymo.
- [Archyviniai planai](https://dingonerandu.blogspot.com/p/kelme-town-layout-1939.html) apima nedatuotą planą su pastatų kontūrais (P, 84) bei 1939 m. sklypų planą. Likusios 75 vietos (S) numanomos pagal sklypus, gatves ir kaimyninį užstatymą. Visų grupių koordinatės apytikslės. Šaltinio kodas žymi vietos parinkimo pagrindą, o ne patvirtintą pastato datą ar paskirtį.
- [1939 m. Kražiai–Kelmė](https://elibrary.mab.lt/handle/1/21476) ir [ankstesni žemėlapiai](https://dingonerandu.blogspot.com/p/kelme-maps.html) padėjo nustatyti kelių kryptis. [Žemaitės viešosios bibliotekos fotografijos](https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/) padėjo atkurti užtvanką, krantus, vartų prieigas ir augmeniją. Palyginimo rakursai apytiksliai.
- sodybos-1938.glb apima 249 gyvenamųjų namų ir 130 ūkinių pastatų interpretacijas. vilbenas-1938.glb apima kelius, slėnio reljefą, vandenį, želdinius ir aplinkos detales. Tarpukario režimu dabartinė ortofotografija paslepiama.

## Kražantė ir mediniai namai

[Kražantės vingiai](https://tytuva.github.io/kelme3d/#centras-krazante-1938) · [Tiltas](https://tytuva.github.io/kelme3d/#centras-raseiniu-tiltas-1938) · [Malūnas](https://tytuva.github.io/kelme3d/#centras-vandens-malunas-1938) · [Kanalas](https://tytuva.github.io/kelme3d/#centras-kanalas-1938) · [Patvanka](https://tytuva.github.io/kelme3d/#centras-patvanka-1938)

- Pietinėje miesto dalyje atkurta apie 2,8 km Kražantės pagrindinės vagos. Modelyje taip pat matyti malūno įtekėjimas, ištekėjimas ir dvi šoninės vagos. Vagos ir krantai įtraukti į vilbenas-1938.glb kartu su Vilbėno aplinka. Lauke water faile [tarpukaris.json](data/tarpukaris.json) išsaugoti vingius aprašantys taškai iki kreivių glodinimo. Z reikšmės pažymi santykinį vandens aukštį modelyje.
- [LCVA planų rinkinys](https://dingonerandu.blogspot.com/p/kelme-town-layout-1939.html) apima F. 1250, ap. 4, b. 9/312.2 ir 312.3. Pirmąjį archyvo rinkinio sudarytojai žymi kaip 1939 m. planą, o pačioje antraštėje nurodyta, kad jį parengė 1938 m. Antrojo plano data nenustatyta. Jame matosi malūno korpusai ir kanalas.
- Prie tilto ir malūno vagos kryptys derintos su [1944 m. gruodžio 22 d. aerofotografija GX-1292-SD](https://tiles.arcgis.com/tiles/JsmgSi5uHprzmR5k/arcgis/rest/services/RasterGX_1292_SD_package/MapServer). Tolimesniuosiuose ruožuose naudoti ir dabartiniai © [OpenStreetMap](https://www.openstreetmap.org/copyright) duomenys (ODbL). Susiejimas apytikslis. Tilto medinė konstrukcija, pralaidos, šoninių vagų vandeningumas, medžiai ir pakrančių detalės yra interpretacijos.
- [Kelmės HE, p. 104–105](https://vikis.lt/energetikai/images/2/2c/HE.pdf#page=54) pateikia malūno istoriją, mūrinės dalies ir kanalo nuotraukas. Malūno fasadų proporcijos atkurtos naudojant išlikusį pastatą. Priestatų išvaizda apie 1938 m. nėra tiksliai žinoma.
- [1939 m. Vytauto gatvė](https://www.kelmeszemaitesvb.lt/uploads/images/Kelmei%20530%20nuotraukos/009.png) ir [kelias į Kelmę](https://www.kelmeszemaitesvb.lt/uploads/images/Kelmei%20530%20nuotraukos/010.jpg) padėjo parinkti gatvės bei pakelės detales. Medinių namų apdailai panaudotos projekte pateikto tarpukario bažnyčios aplinkos modelio lentų, skiedrų ir pamatų akmenų tekstūros, įskaitant normalės ir šiurkštumo duomenis. Tai vizualinis atitikmuo, o konkrečių namų spalvos ir apdaila numanomos.

## Tarpukario kraštovaizdis ir įkėlimas

[Miesto ir laukų panorama](https://tytuva.github.io/kelme3d/#centras-miesto-planas-1938) · [Kelias į dvarą](https://tytuva.github.io/kelme3d/#centras-dvaro-kelias-1938) · [Vytauto gatvė](https://tytuva.github.io/kelme3d/#centras-senkelis-1938)

- Tarpukario ir apie 1920 m. dvaro režimuose išjungiami palydoviniai vaizdai, gatvių žemėlapis, šiuolaikiniai namai ir gatvės. Aplink atkurtą vietovę rodomi apie 5,3 × 5,3 km ploto stilizuoti laukai. Toliau lieka neutralus reljefo fonas.
- Žvyrkelių vėžės, pievų ir pasėlių ribos, augalija, pavieniai medžiai ir jų rūšys yra meninė interpretacija. Sklypų ir augalų padėtis netinka matavimams ar nuosavybės riboms nustatyti. Pakrančių pievos ir žolynai priderinti prie rekonstruotų vagų. Lajoms ir žemei panaudotos projekte pateikto bažnyčios aplinkos modelio tekstūros.
- Kataloge **scena** laikomos žemėlapiui paruoštos GLB kopijos. Naršyklė išpakuoja gzip, o CesiumJS dekoduoja Draco geometriją. Medžiai ir žolių kuokštai naudoja EXT_mesh_gpu_instancing. Originalių objektų atsisiuntimo nuorodos išsaugotos.
- Evangelikų bažnyčios pastatas naudojamas abiem laikotarpiams. Dabartinis šventorius, laikrodis ir lentos įkeliami atskirai tik dabarties režimu. Pirmiausia siunčiamas nuorodoje pasirinktas objektas ir reljefas. Dabarties modelių eilėje pirmenybė teikiama matomiems ir artimiems objektams.
- Keičiant pagrindinius GLB reikėtų atnaujinti ir atitinkamas kopijas kataloge **scena**. Modelių koordinačių sistemos sutampa su atitinkamų objektų žemėlapio koordinačių sistemomis. Failai su galūne .glb.gz išskleidžiami į standartinius GLB.

## Vytauto gatvė nuo Šaulių namų iki turgaus

[Šaulių namų aplinka](https://tytuva.github.io/kelme3d/?v=kelme16#centras-sauliu-gatve-1938) · [Vytauto gatvė](https://tytuva.github.io/kelme3d/?v=kelme16#centras-senkelis-1938) · [Kiemai](https://tytuva.github.io/kelme3d/?v=kelme16#centras-kiemai-1938) · [Krautuvės](https://tytuva.github.io/kelme3d/?v=kelme16#centras-prie-turgaus-1938) · [Turgaus aikštė](https://tytuva.github.io/kelme3d/?v=kelme16#centras-aikste-1938)

Šioje atkarpoje 19 gatvės ir kiemų namų bei 9 ūkiniai pastatai modeliuoti iš naujo. Iš jų 18 pakeitė ankstesnius pastatus, o 10 papildė kvartalus. Šaulių namų modelis vaizduoja pastatą apie 1935 m. Aplinkinės gatvės interpretacija paremta vėlyvojo tarpukario medžiaga.

- [Žemaitės viešosios bibliotekos fotografijų rinkinys](https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/) padėjo atkurti užstatymo ritmą, stogų formas, pėsčiųjų juostas, laidų stulpus ir medžių apsaugas. [1939 m. gatvės vaizdo palyginimas](https://tytuva.github.io/kelme3d/?v=kelme16#centras-foto-5-1938) rodo apytikslę kryptį. Modelyje parinkta vasara. Eitynių dalyviai ir jų tiksli vieta neatkurti.
- [Šaulių namų fasadas](https://www.kelmeszemaitesvb.lt/uploads/images/Kelmei%20530%20nuotraukos/025.png) ir [įėjimas](https://www.kelmeszemaitesvb.lt/uploads/images/Kelmei%20530%20nuotraukos/024.png) lyginami [pastato kortelėje](https://tytuva.github.io/kelme3d/?v=kelme16#sauliu-namai). Trečioji fotografija yra ankstesnė, iš LCVA rinkinio A030-P022.
- 1938 m. braižytas sklypų planas (LCVA F. 1250, ap. 4, b. 9/312.2) ir 1944 m. GX-1292-SD aerofotografija leidžia palyginti gatvių išsišakojimus ir sklypų kryptis. 1944 m. tarpai tarp stogų negali patvirtinti, kad iki karo ten nebuvo namų. Iš 28 modeliuotų pastatų trys išlaiko aerofotografijos orientyrus (GX), kitų 25 vietos numanomos (S). Paspaudus namą matomas vietos šaltinis. Fasadai, tvorų raštai, augalai, dangos, vežimai ir žmonės yra interpretacija.
