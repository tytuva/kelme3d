'use strict';
const $=id=>document.getElementById(id);
let viewer,spinning=false,active='',timer,atlas=false;
function showStatus(text,time=0){
 clearTimeout(timer);$('status').textContent=text;$('status').hidden=!text;
 if(time)timer=setTimeout(()=>showStatus(''),time);
}
const hallPhoto='https://www.kelmeszemaitesvb.lt/uploads/images/Kelmei%20530%20nuotraukos/';
const libraryPhoto=(caption,file)=>[caption,hallPhoto+file,'Kelmės Žemaitės viešoji biblioteka','https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/'];
const hallArchive='https://virtualios-parodos.archyvai.lt/lt/virtualios-parodos-itraukios-istorijos/34/vladui-putvinskiui-putviui-150/exh-353/vladas-putvinskis-lietuvos-sauliu-sajungos-ikurejas/case-1934';
const stories={
 "sauliu-namai":["","Šaulių namai Kelmėje atidaryti 1932 m. rugsėjo 18 d. Tais pačiais metais pastate įsikūrė ir progimnazija.","Vėliau namai pavadinti Vlado Putvinskio vardu. 1936 m. čia įkurtas jo muziejus. Šiandien pastate dirba Kelmės rajono savivaldybės administracija."],
 evangeliku:['Kelmės evangelikų reformatų bažnyčia','1615 m. Jurgis Gruževskis finansavo Kelmės evangelikų reformatų bažnyčios statybą. Vienanavėje bažnyčioje dera gotikos ir renesanso bruožai.','Nuo kultūros centro pusės matyti bokštas su laikrodžiu, iš kitos pusės – trisienė apsidė. Pasirinkę „Tarpukaris“ pamatysite bažnyčią šalia rekonstruoto miesto centro.'],
 sportas:["Kelmės sporto centras","Sporto centras tęsia Kelmės sporto mokyklos veiklą. Centre treniruojasi imtynininkai, tinklininkai, krepšininkai ir lengvaatlečiai.","Priešais ilgąjį arenos fasadą plyti aikštė. Dešinėje, už vejos ir tako, stovi Kelmės profesinio rengimo centras."],
 bokstas:["","Kooperacijos gatvėje virš aplinkinių stogų iškyla vandens bokštas. Viršutinį rezervuaro kraštą juosia metaliniai turėklai. Virš jų matyti antenos ir Lietuvos vėliava.","Vandens bokštuose rezervuaras iškeliamas aukštai, kad vanduo į tinklą galėtų tekėti veikiamas sunkio jėgos. Kuo didesnis aukščių skirtumas, tuo didesnis slėgis."],
 profesine:["Kelmės profesinio rengimo centras","Kelmėje šis pastatas daugeliui pažįstamas kaip profesinė mokykla. Centre bendrasis ugdymas derinamas su profesiniu mokymu.","Ilgajame keturių aukštų korpuse langai sudaro ištisines juostas. Iš kiemo pusės matyti, kaip jį su žemesniais pastatais jungia trumpesni korpusai."],
 malunas:["Kelmės vandens malūnas","Malūnas prie Kražantės minimas 1890 m. dvaro apraše. Ant mūrinio malūno pamato išlikusi 1892 m. data. Virš trijų aukštų mūro kyla stati dvišlaičio stogo pastogė.","Restauruotame malūne įrengta mažoji hidroelektrinė. Greta užtvankos einantis pėsčiųjų takas veda per tiltelį, nuo kurio atsiveria tvenkinys."],
 "menu-mokykla":["","Kelmės Algirdo Lipeikos menų mokykloje vaikai ir jaunimas mokosi muzikos, dailės ir šokio. Mokyklos pagrindinis įėjimas atsiveria į Laisvės Gynėjų aikštę.","Priešais mokyklą takai veda į skverą. Tarp medžių ir suolų galima rasti muzikos tematikos skulptūras."],
 sodra:["","Vytauto Didžiojo gatvėje veikia „Sodros“ Kelmės priimamasis. Čia gyventojai gali kreiptis dėl pensijų, išmokų ir socialinio draudimo.","Nuo gatvės matyti ilgas pastato fasadas ir į priekį išsikišusi jo dalis. Už pastato žemė leidžiasi į kiemą."],
 ligonine:["","Kelmės ligoninė įsikūrusi Nepriklausomybės gatvėje, netoli Kražantės. Iš gatvės pusės takas pro želdinius veda į kiemą tarp dviejų šoninių sparnų.","Kitoje pagrindinio korpuso pusėje yra priėmimo ir skubiosios medicinos pagalbos skyrius. Jo įėjimą lengva atpažinti iš ilgos stoginės virš privažiavimo."],
 "savivaldybe": [
  "Kelmės rajono savivaldybė",
  "Kelmėje įsikūrusi rajono savivaldybės administracija aptarnauja trijų miestų – Kelmės, Tytuvėnų ir Užvenčio – bei aplinkinių miestelių ir kaimų gyventojus.",
  "Rajone yra 11 seniūnijų. Dvi iš jų pavadintos Kelmės vardu. Kelmės seniūnija aptarnauja miesto gyventojus, o Kelmės apylinkių seniūnija – aplinkinių gyvenviečių žmones."
 ],
 "kultura": [
  "Kelmės rajono savivaldybės Žemaitės viešoji biblioteka",
  "Kelmės kultūros namai veiklą pradėjo 1949 m. Dabartiniai kultūros rūmai duris atvėrė 1978 m. Tais pačiais metais į šį pastatą persikėlė ir rajono centrinė biblioteka.",
  "Bibliotekos istorija prasidėjo dar 1937 m., kai skaitytojams ji galėjo pasiūlyti vos 180 knygų. 1995 m. bibliotekai suteiktas rašytojos Žemaitės vardas."
 ],
 "gimnazija": [
  "Kelmės Jono Graičiūno gimnazija",
  "Mokyklos istorija prasidėjo 1921 m., kai Kelmėje įkurta progimnazija. 1940 m. birželio 9 d. miestiečiai susirinko į iškilmingą valstybinės gimnazijos atidarymą.",
  "Raseinių gatvėje matomas mokyklos pastatas iškilo vėliau, 1956–1962 m. Mokykla pavadinta poeto ir vertėjo Jono Graičiūno vardu. Tarp jos auklėtinių – rašytojas Icchokas Meras ir poetas Vladas Šimkus."
 ],
 "aukuras": [
  "Kelmės Aukuro pagrindinė mokykla",
  "1986 m. duris atvėrusi Kelmės trečioji vidurinė mokykla pirmaisiais mokslo metais priėmė 1 026 mokinius. Jie mokėsi 34 klasėse ir galėjo rinktis iš 50 būrelių.",
  "„Aukuro“ vardą mokykla gavo 1998 m. Kieme dešimtosios laidos abiturientai pastatė tikrą aukurą. Prie jo mokyklos bendruomenė renkasi per šventes ir minėjimus."
 ],
 "rumai": [
  "Kelmės dvaras",
  "Mūrinius barokinius rūmus Gruževskiai pastatydino 1780 m. Ši giminė Kelmės dvarą valdė daugiau kaip tris šimtmečius.",
  "1831 m. kovą dvare sukilėliai slapta liejo kulkas. Juos užklupus caro karininkui, sukilimas prasidėjo anksčiau, nei buvo numatyta. Šiandien rūmuose įsikūręs Kelmės krašto muziejus."
 ],
 "vartai": [
  "Kelmės dvaras",
  "Dviaukštis vartų pastatas iškilo 1668 m., daugiau kaip šimtmečiu anksčiau už dabartinius rūmus. Pro apatinę arką į dvaro kiemą įvažiuodavo vežimai.",
  "Antrame aukšte Gruževskiai laikė šeimos archyvą ir maždaug penkis tūkstančius knygų. Virš pravažiavimo matoma atvira trijų arkų galerija buvo skirta muzikantams."
 ],
 "svirnas": [
  "Kelmės dvaras",
  "Svirne dvaro šeimininkai laikė grūdus. Prie ilgojo fasado įrengtas pakeltas medinis prieangis, o toli išsikišęs stogas saugojo įėjimus nuo lietaus.",
  "Dabar svirne įrengta Kelmės krašto muziejaus etnografinė ekspozicija. Tarp jos eksponatų yra senieji vežimai, primenantys, kaip kaimo žmonės gabendavo derlių ir keliaudavo."
 ],
 "parkas": [
  "Kelmės dvaras",
  "Kelmės dvaro sodyba su parku užima 15,2 hektaro. Priešais rūmus plyti parteris – atvira, taku apjuosta veja. Jos apskritimą geriausiai matysite pasirinkę vaizdą iš viršaus.",
  "Toliau nuo rūmų statmenai susikertančios alėjos dalija parką į taisyklingus plotus. Tarp senųjų parko medžių auga ąžuolai, liepos, klevai ir uosiai. Vienas iš tvenkinių savo forma primena ašarą."
 ]
};
const albums={
 "sauliu-namai":[libraryPhoto('Šaulių namai nuo gatvės','025.png'),libraryPhoto('Prie Šaulių namų įėjimo','024.png'),["Būsimieji Šaulių namai · 1928–1930 m.","https://virtualios-parodos.archyvai.lt/data/public/thumbnails/2023/10/resize_1920x1080_14.-a030-p022.jpg","Lietuvos centrinis valstybės archyvas · A030-P022",hallArchive]],
 sportas:[["Sporto centras ir aikštė","https://www.kelmesc.lt/uploads/_CGSmartImage/1716703099_0_photo_1-d8a60cae6d623e4ae9dd34b6e78e9a74.jpg","Kelmės sporto centras","https://www.kelmesc.lt/"],["Fasado detalė ir įėjimas","https://www.kelmesc.lt/uploads/_CGSmartImage/1716701874_0_photo_1-d85c1415b20684ed407657004609cccd.jpg","Kelmės sporto centras","https://www.kelmesc.lt/"]],
 profesine:[["Mokyklos fasadas prieš apdailos pakeitimą","foto/profesine-1.jpg","Vilensija","https://commons.wikimedia.org/wiki/File:Kelm%C4%97%2C_profesinio_rengimo_centras_1.JPG","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"],["Šoninis korpusas ir kiemas","foto/profesine-2.jpg","Vilensija","https://commons.wikimedia.org/wiki/File:Kelm%C4%97%2C_profesinio_rengimo_centras_2.JPG","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0/"]],
 malunas:[["Malūnas nuo tvenkinio","https://www.infokelme.lt/data/tourism_objects/large/img_1208.jpg","Kelmės turizmo informacijos centras","https://www.infokelme.lt/lankytinos-vietos/kelmes-vandens-malunas/"],["Priestatas ir tiltelis","https://photos.trip.lt/2cd9864e-2aa0-4cc0-b19e-9e79ccc7b1cb/3840x2160?crop=true","Trip.lt","https://trip.lt/place/kelmes-senasis-vandens-malunas"]],
 ligonine:[["Ligoninė ir priėmimo skyriaus stoginė","https://www.kelmesligonine.lt/wp-content/uploads/277890616_2072037099635281_6372100287217749223_n.jpg","Kelmės ligoninė","https://www.kelmesligonine.lt/ligonines-skyriai/vidaus-lygu-skyrius/"],["Iškaba ir pagrindinis korpusas","https://www.kelmesligonine.lt/wp-content/uploads/hospital-sign-lightened-20261026.jpg","Kelmės ligoninė","https://www.kelmesligonine.lt/"]],
 "savivaldybe": [
  [
   "Savivaldybė nuo Vytauto Didžiojo gatvės · 2015 m.",
   "foto/savivaldybe-1.jpg",
   "Vilensija",
   "https://commons.wikimedia.org/wiki/File:Kelmė,_savivaldybė.JPG",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Pagrindinis įėjimas ir vėliavų stiebai",
   "https://www.statybunaujienos.lt/images/naujienos/726_545/70579b51e67baaa295635f8cc306e33a.jpg",
   "Vaida Sutkienė · Statybų naujienos",
   "https://www.statybunaujienos.lt/naujiena/Kelmes-meras-nuteistas-uz-kysio-emima/16385"
  ]
 ],
 "aukuras": [
  [
   "Mokykla nuo stadiono · 2015 m.",
   "foto/aukuras-1.jpg",
   "Vilensija",
   "https://commons.wikimedia.org/wiki/File:Kelmė,_Aukuro_mokykla.JPG",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Pagrindinis įėjimas",
   "https://www.kelmesaukuras.lt/wp-content/uploads/2022/03/tit1.jpg",
   "Kelmės „Aukuro“ mokykla",
   "https://www.kelmesaukuras.lt/"
  ]
 ],
 "gimnazija": [
  [
   "Gimnazijos fasadas · 2013 m.",
   "foto/gimnazija-1.jpg",
   "Vilensija",
   "https://commons.wikimedia.org/wiki/File:Kelmės_Jono_Graičiūno_gimnazija.JPG",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Kampinis pastato vaizdas · 2015 m.",
   "foto/gimnazija-2.jpg",
   "Vilensija",
   "https://commons.wikimedia.org/wiki/File:Kelmės_gimnazija_1.JPG",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Vidinis kiemas · 2015 m.",
   "foto/gimnazija-3.jpg",
   "Vilensija",
   "https://commons.wikimedia.org/wiki/File:Kelmės_gimnazija_2.JPG",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ]
 ],
 "kultura": [
  [
   "Kultūros centro įėjimas · 2022 m.",
   "foto/kultura-1.jpg",
   "CD",
   "https://commons.wikimedia.org/wiki/File:Kelme_2022n.jpg",
   "CC BY-SA 4.0",
   "https://creativecommons.org/licenses/by-sa/4.0"
  ],
  [
   "Įstiklintas fasadas · 2022 m.",
   "foto/kultura-2.jpg",
   "CD",
   "https://commons.wikimedia.org/wiki/File:Kelme_2022o.jpg",
   "CC BY-SA 4.0",
   "https://creativecommons.org/licenses/by-sa/4.0"
  ],
  [
   "Žemaitės viešoji biblioteka · 2022 m.",
   "foto/kultura-3.jpg",
   "CD",
   "https://commons.wikimedia.org/wiki/File:Kelme_2022m.jpg",
   "CC BY-SA 4.0",
   "https://creativecommons.org/licenses/by-sa/4.0"
  ]
 ],
 "rumai": [
  [
   "Rūmai iš parterio pusės · 2011 m.",
   "foto/rumai-1.jpg",
   "Juliux",
   "https://commons.wikimedia.org/wiki/File:Kelme_manor.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Šoninis fasadas ir stoglangiai · 2013 m.",
   "foto/rumai-2.jpg",
   "Mindaugas M",
   "https://commons.wikimedia.org/wiki/File:Kelmes_dvaras_sonas_2013_IMG_7133.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Dvaro rūmai ir tvenkinys · apie 1920 m.",
   "foto/rumai-3.jpg",
   "Nežinomas fotografas, šeimos archyvas",
   "https://commons.wikimedia.org/wiki/File:Dwór_i_staw_w_Kielmach_(ca_1920).jpg",
   "Viešoji sritis",
   "https://creativecommons.org/publicdomain/mark/1.0/"
  ]
 ],
 "vartai": [
  [
   "Vartai iš kiemo pusės · 2022 m.",
   "foto/vartai-1.jpg",
   "CD",
   "https://commons.wikimedia.org/wiki/File:Kelme_2022f.jpg",
   "CC BY-SA 4.0",
   "https://creativecommons.org/licenses/by-sa/4.0"
  ],
  [
   "Arkinis pravažiavimas · 2012 m.",
   "foto/vartai-2.jpg",
   "Laima Gūtmane",
   "https://commons.wikimedia.org/wiki/File:Kelme_manor_gate_-_panoramio.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Vartai tarp parko medžių · 2013 m.",
   "foto/vartai-3.jpg",
   "Mindaugas M",
   "https://commons.wikimedia.org/wiki/File:Kelmes_dvaras_vartai_2013_IMG_7139.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ]
 ],
 "svirnas": [
  [
   "Svirnas nuo parterio · 2022 m.",
   "foto/svirnas-1.jpg",
   "CD",
   "https://commons.wikimedia.org/wiki/File:Kelme_2022e.jpg",
   "CC BY-SA 4.0",
   "https://creativecommons.org/licenses/by-sa/4.0"
  ],
  [
   "Medinis prieangis ir šoninė siena · 2013 m.",
   "foto/svirnas-2.jpg",
   "Mindaugas M",
   "https://commons.wikimedia.org/wiki/File:Kelmes_dvaras_svirnas_2013_IMG_7136.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Svirno galas ir stogo iškyša · 2012 m.",
   "foto/svirnas-3.jpg",
   "Laima Gūtmane",
   "https://commons.wikimedia.org/wiki/File:Kelme_manor_barn_-_panoramio.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ]
 ],
 "parkas": [
  [
   "Parteris ir svirnas · 2022 m.",
   "foto/parkas-1.jpg",
   "CD",
   "https://commons.wikimedia.org/wiki/File:Kelme_2022d.jpg",
   "CC BY-SA 4.0",
   "https://creativecommons.org/licenses/by-sa/4.0"
  ],
  [
   "Veja ir senieji medžiai · 2022 m.",
   "foto/parkas-2.jpg",
   "CD",
   "https://commons.wikimedia.org/wiki/File:Kelme_2022c.jpg",
   "CC BY-SA 4.0",
   "https://creativecommons.org/licenses/by-sa/4.0"
  ],
  [
   "Dvaras, vartai ir tvenkinys · apie 1920 m.",
   "foto/parkas-3.jpg",
   "Nežinomas fotografas, šeimos archyvas",
   "https://commons.wikimedia.org/wiki/File:Widok_na_dwór,_bramę_i_staw_w_Kielmach_(ca_1920).jpg",
   "Viešoji sritis",
   "https://creativecommons.org/publicdomain/mark/1.0/"
  ]
 ],
 "kelme": [
  [
   "Bažnyčios bokštas ir šventoriaus tvora · 2015 m.",
   "foto/kelme-1.jpg",
   "Vilensija",
   "https://commons.wikimedia.org/wiki/File:Kelmė,_katalikų_bažnyčia.JPG",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Bažnyčia nuo gatvės · 2008 m.",
   "foto/kelme-2.jpg",
   "Rimantas Lazdynas",
   "https://commons.wikimedia.org/wiki/File:Kelme.JPG",
   "Viešoji sritis",
   "https://creativecommons.org/publicdomain/mark/1.0/"
  ],
  [
   "Bažnyčia miesto panoramoje · 2011 m.",
   "foto/kelme-3.jpg",
   "Juliux",
   "https://commons.wikimedia.org/wiki/File:Kelme_church.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ]
 ],
 "ansamblis": [
  [
   "Tytuvėnų bažnyčios fasadas · 2013 m.",
   "foto/ansamblis-1.jpg",
   "Mindaugas Macaitis",
   "https://commons.wikimedia.org/wiki/File:Tytuvenu_baznycia_2013_priekis.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Šventorius ir Šventųjų laiptų koplyčia · 2013 m.",
   "foto/ansamblis-2.jpg",
   "Mindaugas Macaitis",
   "https://commons.wikimedia.org/wiki/File:Tytuvenu_baznycia_2013_panorama.jpg",
   "CC BY-SA 3.0",
   "https://creativecommons.org/licenses/by-sa/3.0"
  ],
  [
   "Skliautuotas vienuolyno koridorius · 2008 m.",
   "foto/ansamblis-3.jpg",
   "Rimantas Lazdynas",
   "https://commons.wikimedia.org/wiki/File:Tytuvėnaivienuolynas3.JPG",
   "Viešoji sritis",
   "https://creativecommons.org/publicdomain/mark/1.0/"
  ]
 ]
};
// Each photo keeps its own local camera (eye, target, horizontal FOV, original aspect).
const townArchive=[
 ['031.png','Senoji ir naujoji sinagogos · 1938 m.','sinagogos',[30,77,4.1,-13,77.9,5.2,47,768/462]],
 ['036.png','Turgaus aikštė · XX a. pradžia','aikste',[8,-65,2.15,21,18,2.93,45,818/502]],
 ['023.png','Pagrindinė aikštė · XX a. pirmoji pusė','aikste',[7,4,6.6,7,-75,5.85,58,720/519]],
 ['010.png','Spaudos kioskas · apie 1937 m.','spauda',[55.8,-1.7,1.68,50.2,9.3,2.72,59,646/450]],
 ['009.png','Vytauto gatvė · 1939 m.','vytauto',[-271.57,-115.33,10.05,-214.84,-66.2,6.6,52,1.4780600461893765]],
 ['016.jpg','Krautuvės žydų kvartale','krautuves',[25.92,12,1.7,25.9,32,4.45,34,450/718]],
 ['020.jpg','Turgaus aikštės fragmentas','aikste',[11,-27.5,2.2,32,-48,3.73,58,711/451]],
 ['022.png','Pagrindinė gatvė','vytauto',[-54,-21,2.1,-13,1.9,3.64,53,640/410]],
 ['029.png','Vaizdas iš evangelikų reformatų bažnyčios bokšto','planas',[245.14,24.5,23.6,42,-13,-5,40,720/436]],
 ['019.jpg','Nuo bokšto link turgaus · apie 1915 m.','bokstas',[245.14,24.5,23.6,73,-9,-7.2,52,976/627]],
 ['06.jpg','Evangelikų reformatų bažnyčia ir šventorius','sventorius',[213,6.1,1.95,248.5,24.6,16.3,36,465/720]],
 ['015.jpg','Kražių gatvė katalikų bažnyčios link · apie 1915 m.','kraziu',[2,101,6.4,15.6,205,3.8,46,768/501]],
 ['09.jpg','Katalikų bažnyčia nuo pietų','kataliku',[124,201,23,106,311,30.4,48,614/415]],
 ['037.png','Vilbėno užtvanka · 1938 m.','uztvanka',[485,569,-5.6,492.8,583,-4.45,64,633/410]],
 ['027.png','Dvaro vartai ir rūmai nuo tvenkinio','tiltas',[403,633,1.3,614,658,1,32,800/510]],
 ['028.png','Dvaro vartai iš kiemo','vartai',[630,700,2.1,604,682,7,39,491/651]]
];
const libraryPage='https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/';
albums.centras=townArchive.map(([file,caption],i)=>[
 caption,'https://www.kelmeszemaitesvb.lt/uploads/images/Kelmei%20530%20nuotraukos/'+file,
 (i===0?'J. Lingys · ':'')+'Žemaitės viešoji biblioteka',libraryPage,'Originalas ↗',
 'https://www.kelmeszemaitesvb.lt/uploads/images/Kelmei%20530%20nuotraukos/'+file
]);
let albumKey='',slide=0,clearMotion=()=>{};
// Album order. Local eye and target (metres), horizontal field of view (degrees), photo width/height.
const photoViews={
 centras:townArchive.map(row=>row[3]),
 sportas:[[54,-66,6,2,-11,6,68,2.28],[42,-62,5.2,5,-21,6.1,51,1.306]],
 profesine:[[-44,-29,2,-9,-3,7.3,78,1.5],[63,-26,2,22,10,7,68,1.5]],
 malunas:[[-24,-45,2,3,0,5,45,1.5],[25,-27,2,4,0,6.1,62,1.78]],
 ligonine:[[-36,-50,2,-2,-18,5.3,69,1.56],[-34,-57,1.9,-11,-17,5.6,57,1.66]],
 "sauliu-namai":[[.4,-31,2,0,0,5.25,49,1.59],[.5,-17,1.94,.45,0,4.52,44,1.5],[-29,-16.7,2,-10,1.2,4.97,59,1.6]],
 savivaldybe:[[27.8,-31,2.2,.5,2,5.2,55,1.33],[17.8,-33,2,-6.2,3,4.6,63,1.66]],
 aukuras:[[-101,-5,2,-28,7.8,6.7,61,1.44],[-53,29,2.15,-29,12,5.2,70,2.1]],
 gimnazija:[[-37,-46,2,-8,-5,7.75,61,1.33],[40,-19,1.9,23,-4,8.2,80,1.375],[44,39,2,7,10,7.86,65,1.42]],
 kultura:[[-45,-9,1.8,-44,16,4.35,65,1.33],[-25,-8,1.9,-33,15,6,78,1.33],[-63,-19,1.9,-65,5,4.42,57,1.33]],
 rumai:[[-2,-59,2.9,-4,0,6,52,1.58],[-23,-22,2,-2,-5,6.2,76,1.5],[84,180,2.4,6,-6,.4,43,1.59]],
 vartai:[[-3,-23,1.75,0,0,6,54,0.75],[2,-24,1.9,-4,0,5.7,68,1.5],[2,-40,1.8,-4,0,5.5,53,1.5]],
 svirnas:[[2,-55,2,0,0,4.8,56,1.33],[26,-14,2,10,-1,3.6,72,1.5],[-29,-7,2,-16,0,4,55,1.5]],
 parkas:[[-2,13,8.9,61,117,6,69,1.33],[-2,13,8.9,76,40,11.6,76,1.33],[-207,-38,9,-13,2,6,40,1.28]],
 kelme:[[39,-70,5,4,6,30,38,0.735],[22,-85,4,0,3,31,40,0.822],[191,-117,9,21,21,18,53,1.64]],
 ansamblis:[[-45,-15,2,5,-14,17,30,0.562],[-31,31,2,-23,4,9,97,2],[-43,-16,2,-17,-22,3.8,64,1.33]]
};
let originalFov=null;
function fitPhoto(){
 if(originalFov===null)return;
 const {clientWidth:w,clientHeight:h}=viewer.scene.canvas;
 if(!w||!h)return;
 const [,,,,,,degrees,aspect]=photoViews[albumKey][slide];
 // Cesium specifies the field of view along the longer canvas dimension.
 const ratio=w/h,half=Math.tan(degrees*Math.PI/360);
 viewer.camera.frustum.fov=Math.min(2.1,2*Math.atan(half*Math.max(1,ratio)/Math.min(aspect,ratio)));
 viewer.scene.requestRender();
}
function resetPhotoView(){
 if(originalFov===null)return;
 viewer.camera.cancelFlight();
 viewer.camera.frustum.fov=originalFov;
 originalFov=null;
}
function displayedKey(){
 return site.key==='savivaldybe'&&pastRequested?'sauliu-namai':site.key;
}
function matchPhoto(){
 const pose=photoViews[albumKey]?.[slide];
 if(!viewer||!pose||albumKey!==displayedKey())return;
 const C=Cesium,V=C.Cartesian3,cam=viewer.camera;
 clearMotion();stop();cam.cancelFlight();
 if(albumKey==='centras')syncViewLink();
 originalFov??=cam.frustum.fov;
 fitPhoto();
 const [x,y,z,tx,ty,tz]=pose;
 const world=(a,b,c)=>C.Matrix4.multiplyByPoint(site.anchor,new V(a,b,c),new V());
 const destination=world(x,y,z);
 focus=world(tx,ty,tz);
 const direction=V.normalize(V.subtract(focus,destination,new V()),new V());
 const vertical=C.Matrix4.multiplyByPointAsVector(site.anchor,V.UNIT_Z,new V());
 const right=V.normalize(V.cross(direction,vertical,new V()),new V());
 const up=V.cross(right,direction,new V());
 buttons.forEach(b=>b.setAttribute('aria-current','false'));
 cam.flyTo({destination,orientation:{direction,up},duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:1.05});
}
window.addEventListener('resize',fitPhoto);
function displayPhoto(step=0){
 const items=albums[albumKey];
 slide=(slide+step+items.length)%items.length;
 const [caption,path,author,source,license,terms]=items[slide];
 if(albumKey==='centras'){for(const i of [slide-1,slide+1]){const next=new Image();next.src=items[(i+items.length)%items.length][1]}}
 $('townPhoto').hidden=albumKey!=='centras';
 if(albumKey==='centras')$('townPhoto').value=String(slide);
 const img=$('realPhoto');
 $('imageIssue').hidden=true;img.hidden=false;
 img.alt=caption;img.src=path;
 $('photoTitle').textContent=caption;
 $('prevPhoto').hidden=$('nextPhoto').hidden=$('photoIndex').hidden=items.length===1;
 $('photoIndex').textContent=(slide+1)+' / '+items.length;
 $('photoSource').textContent=author;$('photoSource').href=source;
 $('photoLicense').hidden=!license;
 $('photoLicense').textContent=license||'';
 $('photoLicense').href=terms||source;
 if(!$('comparison').hidden)matchPhoto();
}
function closeComparison(){
 if($('comparison').hidden)return;
 resetPhotoView();
 $('comparison').hidden=true;
 document.body.classList.remove('comparing','townCompare');
 $('realign').hidden=true;
 if(albumKey==='centras')syncViewLink();
 viewer?.resize?.();viewer?.scene?.requestRender();
}
function openPhotos(){
 if(albumKey!==displayedKey()){albumKey=displayedKey();slide=0}
 if(site===town&&$('comparison').hidden&&lastTownView!==active){
  slide=onVytautas(active)?4:Math.max(0,townArchive.findIndex(row=>'centras-'+row[2]===active));
  lastTownView=active;
 }
 closeComparison();
 $('photos').hidden=!albums[albumKey];
 if(!albums[albumKey])return;
 const target=site.full?'building':site.key==='kelme'?'church':'article';
 const anchor=site.full?$('buildingAddress'):$(target).querySelector('h2');
 anchor.after($('photos'));
 displayPhoto();
}
let lastTownView='';
const archiveGroup=document.createElement('optgroup');
archiveGroup.label='Kelmės centras · archyvas';
townArchive.forEach(([,caption],index)=>{
 $('townPhoto').append(new Option((index+1)+'. '+caption,String(index)));
 archiveGroup.append(new Option(caption,'centras:'+index));
});
$('past').append(archiveGroup);
$('townPhoto').onchange=e=>{slide=Number(e.target.value);displayPhoto();e.target.blur()};
$('realign').onclick=()=>matchPhoto();
$('realPhoto').onerror=()=>{$('realPhoto').hidden=true;$('imageIssue').hidden=false};
$('prevPhoto').onclick=()=>displayPhoto(-1);
$('nextPhoto').onclick=()=>displayPhoto(1);
$('comparePhoto').onclick=()=>{
 $('info').close();stop();
 if(['kelme','malunas'].includes(albumKey)&&pastRequested)period(false);
 if(albumKey==='centras'){
  if(!pastRequested)period(true);
  document.body.classList.add('townCompare');
  $('realign').hidden=false;
 }
 $('comparison').prepend($('photos'));
 $('comparison').hidden=false;
 document.body.classList.add('comparing');
 viewer?.resize?.();viewer?.scene?.requestRender();
 matchPhoto();
 $('dismissPhoto').focus({preventScroll:true});
};
$('backToStory').onclick=()=>panel('article');
$('dismissPhoto').onclick=()=>{closeComparison();$('story').focus({preventScroll:true})};
function bindKeyboard(C,cam,scene){
 const down=new Set(),mapped=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
 let raf=0,last=0,fast=false;
 clearMotion=()=>{down.clear();cancelAnimationFrame(raf);raf=0;fast=false};
 const editing=el=>el?.isContentEditable||el?.closest?.('input,textarea,select,[role="textbox"]');
 function tick(t){
  raf=0;
  if(!down.size||document.hidden||$('info').open||editing(document.activeElement)){clearMotion();return}
  const dt=Math.max(.004,Math.min(.06,(t-last)/1000));last=t;
  const held=(a,b)=>Number(down.has(a)||down.has(b));
  const f=held('KeyW','ArrowUp')-held('KeyS','ArrowDown');
  const r=held('KeyD','ArrowRight')-held('KeyA','ArrowLeft');
  if(f||r){
   const {latitude,longitude,height}=cam.positionCartographic;
   const heading=cam.heading,cos=Math.cos(heading),sin=Math.sin(heading);
   const step=Math.max(3,Math.min(80000,height*.72))*dt*(fast?3:1)/Math.hypot(f,r);
   const lat=latitude+step*(f*cos-r*sin)/6378137;
   const lon=longitude+step*(f*sin+r*cos)/(6378137*Math.max(.001,Math.cos(latitude)));
   cam.setView({destination:C.Cartesian3.fromRadians(lon,Math.max(-1.5707,Math.min(1.5707,lat)),height),orientation:{heading,pitch:cam.pitch,roll:cam.roll}});
   scene.requestRender();
  }
  raf=requestAnimationFrame(tick);
 }
 window.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||editing(e.target))return;
  if($('settings').open)return;
  if(!$('comparison').hidden&&albumKey==='centras'&&['ArrowLeft','ArrowRight'].includes(e.code)){
   e.preventDefault();displayPhoto(e.code==='ArrowRight'?1:-1);return
  }
  if($('info').open){
   if(albums[albumKey]&&$('photos').closest('#info')&&$('photos').getClientRects().length&&['ArrowLeft','ArrowRight'].includes(e.code)){
    e.preventDefault();displayPhoto(e.code==='ArrowRight'?1:-1)
   }
   return;
  }
  if(e.code==='Escape'&&!$('comparison').hidden){$('dismissPhoto').click();return}
  if(e.key==='Shift'){fast=true;return}
  if(!mapped.includes(e.code))return;
  e.preventDefault();
  if(down.has(e.code))return;
  down.add(e.code);fast=e.shiftKey;stop();cam.cancelFlight();
  if(!raf){last=performance.now()-16;tick(last+16)}
 });
 window.addEventListener('keyup',e=>{
  if(e.key==='Shift')fast=e.shiftKey;
  if(down.delete(e.code)&&!down.size)clearMotion();
 });
 window.addEventListener('blur',clearMotion);
 document.addEventListener('visibilitychange',clearMotion);
 document.addEventListener('focusin',e=>{if(editing(e.target))clearMotion()});
 scene.canvas.addEventListener('pointerdown',()=>{if(editing(document.activeElement))document.activeElement.blur()});
}

function panel(mode){
 clearMotion();
 if(mode==='article')openPhotos();
 $('list').hidden=mode!=='list';
 const detail=mode==='article'&&site.full;
 $('building').hidden=!detail;
 if(detail){
  const hall=displayedKey()==='sauliu-namai';
  $('buildingName').textContent=hall?'Kelmės Šaulių namai':site.full;
  $('buildingAddress').textContent=site.address;
  const [title,first,second]=stories[displayedKey()];
  $('vytautasLinks').hidden=!hall&&!(site===town&&pastRequested);
  $('historyOne').textContent=first;
  $('historyTwo').textContent=second;
  $('description').textContent=site.description;
  $('wikiBlock').hidden=!title;
  $('towerViews').hidden=site.key!=='bokstas';
  $('wiki').href='https://lt.wikipedia.org/wiki/'+title.replaceAll(' ','_');
  $('wiki').textContent=(site.key==='aukuras'?'Kelmės „Aukuro“ pagrindinė mokykla':title)+' ↗';
  $('reference').href=site.source;
  $('reference').textContent=site.key==='evangeliku'?'Kelmės turizmo informacijos centras ↗':site.key==='malunas'?'Turizmo informacija ↗':site.key==='bokstas'?'Kelmės vanduo ↗':'Įstaigos informacija ↗';
  if(hall){
   $('description').textContent='Modelis vaizduoja pastatą apie 1935 m. Trečioje nuotraukoje pastatas matomas dar prieš atidarant Šaulių namus. Pasirinkę „Dabar“ galite palyginti, kaip pasikeitė stogas, langai ir kiemas.';
   $('reference').href=hallArchive;
   $('reference').textContent='Lietuvos valstybės archyvų paroda ↗';
  }
  $('download').href=site.key==='parkas'?'Kelmes-dvaras.glb':site.file;
  $('download').textContent=site.key==='parkas'?'Visa sodyba (GLB)':'Atsisiųsti GLB';
  $('estateLinks').hidden=!isManor(site);
  $('townSources').hidden=site!==town;
  if(site===town){
   $('reference').textContent='Kelmė senose fotografijose ↗';
   $('download').href='centras-1938.glb?v=kelme11';$('download').textContent='Tarpukario GLB';
  }
 }
 if(detail&&paired[displayedKey()]){
  $('download').href='#'+displayedKey();
  $('download').download=paired[displayedKey()].file;
  $('download').textContent='Atsisiųsti originalų GLB';
 }else $('download').download='';
 $('millLinks').hidden=!detail||site.key!=='malunas';
 if(detail&&site.key==='malunas'){
  $('download').textContent='Dabartinis malūnas (GLB)';
  if(pastRequested)$('description').textContent='Tarpukario vaizde matyti rekonstruota patvanka, malūno kanalas ir žemesni mediniai priestatai. Jų išvaizda ir kanalo plotis apytiksliai. Nuotraukose matomas restauruotas pastatas.';
 }
 $('reformedLinks').hidden=!detail||site.key!=='evangeliku';
 const church=mode==='article'&&site===sites[1];
 $('church').hidden=!church;
 for(const id of ['article','guide','credits'])$(id).hidden=((church||detail)&&id==='article')||(mode!==id&&!(mode==='article'&&id==='credits'));
 $('info').removeAttribute('aria-labelledby');
 $('info').setAttribute('aria-label',mode==='list'?'Miesto objektai':mode==='guide'?'Valdymas':mode==='credits'?'Šaltiniai':detail?$('buildingName').textContent:church?'Kelmės bažnyčia':'Ansamblio istorija');
 $('info').showModal();$('info').scrollTop=0;
}
$('story').onclick=()=>['rajonas','reljefas'].includes(active)?go('miestas'):(active==='miestas'||streetViews[active])?panel('list'):panel('article');
$('help').onclick=()=>panel('guide');$('sources').onclick=()=>panel('credits');
$('share').onclick=async()=>{
 const url=location.href;
 try{
  if(navigator.share)await navigator.share({title:document.title,url});
  else{await navigator.clipboard.writeText(url);showStatus('Nuoroda nukopijuota',2400)}
 }catch(e){if(e.name!=='AbortError')prompt('Nukopijuokite nuorodą',url)}
};
document.querySelectorAll('#vytautasLinks a, #reformedLinks a, #millLinks a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();go(a.hash.slice(1))});
$('estateLinks').querySelectorAll('a[href^="#"]').forEach(link=>link.onclick=e=>{e.preventDefault();go(link.hash.slice(1))});
const sites=[{name:'Tytuvėnai',lon:23.20048571,lat:55.59688034,key:'ansamblis'},
 {name:'Kelmė',lon:22.9322809,lat:55.63362261,key:'kelme'}];
let site=sites[0];
const buttons=[...document.querySelectorAll('nav button')];
const original=buttons.map(b=>[b.dataset.view,b.textContent]);
const kelmeNav=[['kelme','Bažnyčia'],['kelme-fasadas','Fasadas'],['kelme-apside','Apsidė'],['kelme-planas','Iš viršaus']];
const views={
 kelme:[0,21,24,20,-20,136],
 'kelme-fasadas':[0,0,29,57,-7,112],
 'kelme-apside':[0,42,15,212,-19,89],
 'kelme-planas':[0,22,0,0,-89.8,170],
 ansamblis:[-5,0,6,64,-37,202],
 fasadas:[7,-14,21,87,-6,65],
 kiemas:[-6,-10,6,74,-16,48],
 planas:[-7,1,0,0,-89.8,181]
};
// Camera targets, including the stadium-facing west entrance of Aukuras.
const cityCameras={
 sportas:[[0,-3,6,29,-21,98],[0,-21,6.6,0,-6,72],[0,1,6,144,-26,97],[0,-6,0,0,-89.8,107]],
 bokstas:[[0,0,27,42,-8,100],[0,0,26,306.7,15,69],[0,0,46,-36,-21,38],[0,0,35,0,-89.8,67]],
 profesine:[[-4,10,6,-34,-19,113],[0,-6,7,-1,-5,82],[0,18,6,136,-29,113],[-2,18,0,-1,-89.8,123]],
 malunas:[[3,0,5.3,42,-19,48],[3,-5,5.9,17,-6,39],[3,0,5,158,-22,46],[3,-3,0,17,-89.8,54]],
 "menu-mokykla":[[17,-7,3,48,-31,83],[17.7,-1,4.35,67,-5,24],[18,6,3,222,-24,67],[18,-9,0,68.3,-89.8,130]],
 sodra:[[22,-6,3,122,-24,87],[10,2,4.65,137,-9,22],[27,-7,4,-35,-27,84],[29,-6,0,-22,-89.8,110]],
 ligonine:[[11,-48,3,85,-38,278],[-1,1,6,134,-12,72],[-6,-28,3.55,56,-16,30],[15,-45,0,-45,-89.8,322]],
 savivaldybe:[[0,5,4.1,111,-24,60],[0,0,4.8,135.7,-6,32],[-3,18,4,283,-29,97],[1,30,0,135.7,-89.8,157]],
 gimnazija:[[0,1,7,44,-21,85],[0,-6.8,8,72,-6,71],[0,9,7,304,-19,79],[0,4,0,72,-89.8,86]],
 aukuras:[[-7,10,5,71,-26,119],[-28,11,5.4,46,-5,96],[12.55,-8.53,2.46,-134,-1.5,26.5],[-5,11,0,46,-89.8,145]],
 evangeliku:[[12,0,16.5,10,-16,88],[3,0,16.5,63,-7,78],[19,0,10,175,-21,75],[15,0,0,-27,-89.8,92]],
 kultura:[[-42,24,6.8,-52,-20,100],[-44,16,4.35,-27,-2,24],[-44,33,6.5,131,-24,105],[-44,25,0,-27,-89.8,122]]
};
const buildings=[
 ['evangeliku','Evangelikų reformatų bažnyčia','Kelmės evangelikų reformatų bažnyčia','Vytauto Didžiojo g. 75',22.93641185,55.63185595,-27,80,13,'Tarpukario vaizde prie bokšto stovi medinė tvora, o už jos eina Vytauto gatvė. Šventoriaus ir gatvės vaizdas atkurtas pagal Žemaitės viešosios bibliotekos fotografijas. Dalis jų ankstesnės už tarpukarį. Kiemų ribos, želdiniai ir spalvos apytiksliai.','https://www.infokelme.lt/lankytinos-vietos/kelmes-evangeliku-reformatu-baznycia/route_id-13/'],
 ["sportas","Sporto centras","Kelmės sporto centras","J. Janonio g. 11F",22.91965306,55.62991601,0,96,6.6,"Virš stiklinių įėjimo durų matyti centro pavadinimas. Pažvelkite aukščiau – pro metalinio fasado tinklą išryškėja didžiosios KSC raidės ir geltonos sportininkų figūros.","https://www.kelmesc.lt/apie-mus/"],
 ["bokstas","Vandens bokštas","Kelmės vandens bokštas","Kooperacijos g. 1A",22.921284,55.627005,0,100,27,"Pasirinkite „Nuo gatvės“ ir apžiūrėkite, kaip betoninė atrama viršuje išplatėja į kūgį. Bokšto proporcijos įvertintos pagal gatvės panoramas. Matmenys ir antenų išdėstymas apytiksliai.","https://www.kelmesvanduo.lt/"],
 ["profesine","Profesinio rengimo centras","Kelmės profesinio rengimo centras","J. Janonio g. 11",22.92220652,55.62966162,-1,106,6.8,"Palyginkite senesnėse nuotraukose matomus plytų mūro plotus su šviesia modelio apdaila. Įėjimą dabar žymi aukšta žalia iškaba.","https://www.kprc.lt/"],
 ["malunas","Vandens malūnas","Kelmės vandens malūnas","B. Laucevičiaus g. 37A",22.94188857,55.62844115,17,51,5.9,"Nuo tvenkinio geriausiai matyti trys langų eilės ir aukštai virš žemės įrengtos medinės durys. Dešinėje prie mūro glaudžiasi žemesnis priestatas raudonu stogu.","https://www.infokelme.lt/lankytinos-vietos/kelmes-vandens-malunas/"],
 ["menu-mokykla","Menų mokykla","Kelmės Algirdo Lipeikos menų mokykla","Laisvės Gynėjų a. 1",22.9340967,55.6305615,68.3,80,3,"Iš viršaus matyti, kaip takai jungia mokyklos įėjimą su aikšte. Kitoje pastato pusėje yra kiemas ir automobilių stovėjimo vietos.","https://www.kelmesmenas.lt/struktura-ir-kontaktine-informacija/kontaktai-ir-priimamasis/"],
 ["sodra","„Sodra“","„Sodros“ Kelmės priimamasis","Vytauto Didžiojo g. 88",22.9367882,55.6314501,-22.1,87,3,"Pasukę vaizdą į kiemo pusę pamatysite už gatvės fasado pasislėpusį korpusą, privažiavimą ir želdinius.","https://sodra.lt/kontaktai/skyriai/panevezio-skyrius/klientu-aptarnavimo-skyriaus-kelmes-priimamasis?kam=gyventojams"],
 ["ligonine","Ligoninė","Kelmės ligoninė","Nepriklausomybės g. 2",22.94685602,55.63095777,-45.4,217,5.9,"Iš viršaus geriausiai matyti visas ligoninės kompleksas. Už pagrindinio U formos pastato išsidėstę žemesni korpusai, kuriuos jungia ilgas koridorius. Tarp jų driekiasi takai ir privažiavimai.","https://www.kelmesligonine.lt/struktura-ir-kontaktai/"],
 [
  "savivaldybe",
  "Savivaldybė",
  "Kelmės rajono savivaldybė",
  "Vytauto Didžiojo g. 58",
  22.93008685,
  55.62874703,
  135.7,
  97,
  5,
  "Tarpukariu šiame pastate veikė Šaulių namai. Perjunkite laikotarpį ir palyginkite raudonų plytų fasadą bei už jo išaugusius savivaldybės korpusus.",
  "https://www.kelme.lt/struktura-ir-kontaktai/"
 ],
 [
  "kultura",
  "Kultūros centras",
  "Kelmės kultūros centras ir Žemaitės viešoji biblioteka",
  "Vytauto Didžiojo g. 73",
  22.93559074,
  55.63199042,
  -25,
  99,
  6,
  "Kultūros centro salės stiklinis fasadas platėja į apačią. Kairėje, arčiau gatvės, matyti bibliotekos korpusai su įstrižomis čerpių juostomis ir poromis išdėstytais langais.",
  "https://kelmeskc.lt/apie-mus/"
 ],
 [
  "gimnazija",
  "Gimnazija",
  "Kelmės Jono Graičiūno gimnazija",
  "Raseinių g. 1",
  22.93674409,
  55.62993115,
  72,
  82,
  7,
  "Pagrindinio fasado centre įėjimą žymi keturios kolonos. Du šoniniai korpusai juosia kiemą iš abiejų pusių.",
  "https://www.jggimnazija.lt/"
 ],
 [
  "aukuras",
  "„Aukuro“ mokykla",
  "Kelmės „Aukuro“ pagrindinė mokykla",
  "J. Janonio g. 9",
  22.92449713,
  55.62885605,
  -44,
  115,
  5,
  "Nuo stadiono matyti ilgas trijų aukštų klasių korpusas ir žemesnė sporto salė su aukštai įrengta langų eile. Pasirinkite „Praėjimas“, kad iš kitos mokyklos pusės pamatytumėte atvirą kelią į vidinį kiemą.",
  "https://www.kelmesaukuras.lt/mokykla/istorija/"
 ],
 [
  "rumai",
  "Dvaro rūmai",
  "Kelmės krašto muziejus · Dvaro rūmai",
  "Dvaro g. 15",
  22.93828368,
  55.63828564,
  -138,
  64,
  6,
  "Į apskritą parterį atsuktą fasadą puošia centrinis frontonas. Platūs laiptai veda į pagrindinį įėjimą, o abipus jo stoge įrengti mažieji langai.",
  "https://kelmesmuziejus.lt/muziejaus-istorija/"
 ],
 [
  "vartai",
  "Dvaro vartai",
  "Kelmės krašto muziejus · Vartų pastatas",
  "Kelmės dvaro sodyba",
  22.93756485,
  55.63854905,
  -148,
  31,
  6,
  "Pasukite modelį ir palyginkite abi vartų puses. Iš kiemo matyti atvira galerija, o priešingame fasade – langai.",
  "https://kelmesmuziejus.lt/muziejaus-istorija/"
 ],
 [
  "svirnas",
  "Dvaro svirnas",
  "Kelmės krašto muziejus · Svirnas",
  "Kelmės dvaro sodyba",
  22.93935657,
  55.63945736,
  53,
  57,
  4,
  "Priartinkite fasadą. Prieangio stulpus su viršutine sija jungia įstrižos medinės atramos.",
  "https://kelmesmuziejus.lt/muziejaus-istorija/"
 ]
];
for(const [key,name,full,address,lon,lat,heading,range,z,description,source] of buildings){
 const nav=[[key,'Bendras'],[key+'-fasadas','Fasadas'],[key+'-kiemas','Kita pusė'],[key+'-planas','Iš viršaus']];
 const dy=key==='savivaldybe'?15:key==='gimnazija'?5:0;
 views[key]=[0,dy,z,heading-31,-24,range];
 views[key+'-fasadas']=[0,0,z,heading,-8,range*.83];
 views[key+'-kiemas']=[0,dy,z,heading+151,-22,range];
 views[key+'-planas']=[0,dy,0,heading,-89.8,range*1.14];
 if(key==='ligonine')nav[2][1]='Priėmimas';
 if(key==='evangeliku')nav[2][1]='Apsidė';
 if(key==="aukuras")nav[2][1]="Praėjimas";
 if(key==="bokstas"){nav[1][1]="Nuo gatvės";nav[2][1]="Viršūnė"}
 if(cityCameras[key])nav.forEach(([id],i)=>{views[id]=cityCameras[key][i]});
 sites.push({key,name,full,address,lon,lat,heading,description,source,nav,file:key+'.glb'+(key==='bokstas'?'?v=kugis1':['aukuras','sportas','profesine','malunas','ligonine'].includes(key)?'?v=penki1':cityCameras[key]?'?v=miestas3':'')});
}
const town={key:'centras',name:'Miesto centras',full:'Kelmės centras tarpukariu',address:'Turgaus aikštė ir aplinkinės gatvės',lon:22.93297,lat:55.63079,heading:-23,file:'centras-dabar.glb?v=kelme14',
 nav:[['centras','Panorama'],['centras-aikste','Aikštė'],['centras-vytauto','Vytauto g.'],['centras-sinagogos','Sinagogos'],['centras-krautuves','Krautuvės'],['centras-spauda','Kioskas'],['centras-planas','Planas'],['centras-bokstas','Iš bokšto'],['centras-sventorius','Šventorius'],['centras-kraziu','Kražių g.'],['centras-kataliku','Katalikų bažnyčia'],['centras-rytai','Vytauto gatvės tęsinys']],
 source:'https://www.kelmeszemaitesvb.lt/kelme-senose-fotografijose/',
 description:'Gatvių kryptys ir pastatų išvaizda paremtos šaltiniais. Sklypų ribos, sinagogų vieta, spalvos, iškabos, medžiai ir turgaus įranga interpretuoti. Už modelio ribų matomas šiuolaikinis žemėlapis. Dabarties pastatų kontūrai ir gatvių trasos paimti iš „OpenStreetMap“. Fasadai tikslinti pagal gatvių panoramas ir nuotraukas. Nepavaizduotos pusės, pastatų aukščiai, eismo juostos ir želdiniai apytiksliai.'};
stories.centras=['','Pailga senoji aikštė driekėsi per dabartinę Laisvės Gynėjų aikštę ir Dariaus ir Girėno gatvę katalikų bažnyčios link. Aplink ją telkėsi prekyba. Krautuvių vitrinos atsiverdavo į gatvę, virš jų buvo gyvenamosios patalpos.','Modelis apibendrina XX a. ketvirtojo dešimtmečio pabaigą. Medinė ir mūrinė sinagogos atkurtos pagal 1938 m. J. Lingio fotografiją. Vytauto gatvės užstatymą rodo dvi panoramos iš evangelikų bažnyčios bokšto. Kražių gatvė veda link katalikų bažnyčios. Senesni vaizdai, tarp jų apie 1915 m. darytos fotografijos, padėjo atkurti gatvių perspektyvą. Pastatai iki 1938 m. galėjo pasikeisti.'];
sites.push(town);
const streetViews={
 "maxima-vytauto": [
  "Maxima ir Senukai",
  "Vytauto Didžiojo g. 49",
  [
   -118,
   -45,
   4.35,
   -151,
   -20,
   4.96
  ]
 ],
 "maxima-kooperacijos": [
  "Maxima",
  "Kooperacijos g. 41",
  [
   50,
   113,
   4.15,
   40,
   145,
   3.71
  ]
 ],
 "iki-birutes": [
  "Iki",
  "Birutės g. 7",
  [
   145,
   -143,
   1.53,
   162,
   -119,
   0.67
  ]
 ],
 "norfa-silingo": [
  "Norfa XL",
  "S. Šilingo g. 5",
  [
   -154,
   275,
   0.83,
   -196,
   246,
   -2.05
  ]
 ],
 "norfa-janonio": [
  "Norfa XL",
  "J. Janonio g. 23",
  [
   -522,
   348,
   1.15,
   -553,
   386,
   -2.52
  ]
 ],
 "centras-sankryza": [
  "Sankryža",
  "Vytauto Didžiojo g.",
  [
   -9,
   -5,
   2.7,
   30,
   17,
   3.64
  ]
 ],
 "centras-vitrinos": [
  "Parduotuvės",
  "Vytauto Didžiojo g. 80",
  [
   46,
   6.6,
   3.62,
   65,
   -19,
   4.06
  ]
 ]
};
const townEyes={
 'centras-bokstas':[245.05,24.5,23.6,101,-4,1.2],
 'centras-sventorius':[216,7,3,249,24.6,14],
 'centras-kraziu':[1,121,5.4,12,216,5.5],
 'centras-kataliku':[124,201,23,106,311,31.2],
 'centras-rytai':[331,-133,117,185,19,9],
 'centras-aikste':[5,-70,3.2,7,18,3.4],
 'centras-vytauto':[87,1,3.2,38,10,3.7],
 'centras-sinagogos':[32,76.8,5.25,-13,77.5,6.72],
 'centras-krautuves':[25.88,10,2.4,25.9,42,3.5],
 'centras-spauda':[55,-2,2.25,45,11,2.85]};
const approaches=new Map();
const vytautas=['centras-sauliu-gatve','centras-senkelis','centras-kiemai','centras-prie-turgaus'];
const onVytautas=key=>vytautas.includes(key);
const banks=new Set(["centras-krazante","centras-raseiniu-tiltas","centras-vandens-malunas","centras-kanalas","centras-patvanka"]);
function approachCaption(key){
 if(onVytautas(key))return key==='centras-kiemai'?'Paspauskite namą, kad pamatytumėte vietos šaltinį.':'Vytauto gatvė · kelias į turgų';
 if(banks.has(key))return 'Kražantė · pietinis miesto pakraštys';
 if(['centras-vakarai','centras-pietus','centras-senkelis'].includes(key))return 'Paspauskite namą, kad sužinotumėte jo vietos šaltinį.';
 return 'Miesto rekonstrukcija · dvaras apie 1920 m.';
}
for(const [suffix,label,pose] of [["miesto-planas","Miesto užstatymas",[165,-174,2750,165,-173,0]],
 ["krazante","Kražantės vingiai",[890,-925,478,432,-583,-22]],
 ["raseiniu-tiltas","Tiltas per Kražantę",[296,-664,-8,237,-628,-21.6]],
 ["vandens-malunas","Senasis malūnas",[400,-527,-10,418,-464,-19.8]],
 ["kanalas","Malūno kanalas",[488,-404,-13,421,-461,-19.3]],
 ["patvanka","Malūno užtvanka",[511,-495,-10,470,-531,-23.7]],
 ["dvaro-kelias","Nuo bažnyčios iki dvaro",[231,-352,760,367,315,-5]],
 ["slaitas","Kelias į slėnį",[290,96,60,269,246,-10]],
 ["uztvanka","Vilbėno užtvanka",[520,545,9,482,589,-4.4]],
 ["tiltas","Tiltas į dvarą",[433,580,26,537,644,-3]],
 ["vartai","Dvaro alėja",[574,663,6,604,682,6]],
 ["vakarai","Vakarinės sodybos",[-366,553,-5.7,-348,573,-9.6]],
 ["sauliu-gatve","Nuo Šaulių namų",[-335.28,-109.8,40,-262.25,-114.37,4]],
 ["senkelis","Vytauto gatvė",[-273.14,-111.44,8.35,-215.84,-79.76,7.85]],
 ["kiemai","Gatvės kiemai",[-224.06,-54.07,30,-178.32,-71.18,4]],
 ["prie-turgaus","Prie turgaus",[-117.52,-40.15,6.1,-61.63,-23.64,3.8]],
 ["pietus","Pietiniai kvartalai",[488,-429,75,335,-274,-5]]]){
 const id='centras-'+suffix;
 approaches.set(id,label);town.nav.push([id,label]);townEyes[id]=pose;
}
for(const [id,[name,address,pose]] of Object.entries(streetViews)){
 town.nav.push([id,name]);townEyes[id]=pose;
 $('shops').append(new Option(name+' · '+address,id));
 const link=document.createElement('button');link.dataset.view=id;link.textContent=name+' · '+address;$('list').append(link);
}
views.centras=[6,-15,4,-48,-27,114];
views['centras-planas']=[0,5,0,-23,-89.8,384];
for(const key of Object.keys(townEyes))views[key]=townEyes[key];
const manorKeys=['parkas','rumai','vartai','svirnas'];
const isManor=s=>manorKeys.includes(s.key);
const estateNav=[['parkas','Parkas'],['rumai','Rūmai'],['vartai','Vartai'],['svirnas','Svirnas']];
const palace=sites.find(s=>s.key==='rumai');
sites.push({key:'parkas',name:'Dvaro parkas',full:'Kelmės dvaro sodyba ir parkas',
 lon:palace.lon,lat:palace.lat,heading:0,nav:[['parkas','Parkas'],['parkas-planas','Planas'],['parkas-kiemas','Parteris'],['parkas-tvenkiniai','Tvenkiniai']],
 address:'Rūmai, vartai ir svirnas',file:'parkas.glb',source:'https://kelmesmuziejus.lt/muziejaus-istorija/',
 description:'Nuo vartų sekite taku link rūmų. Kitoje parterio pusėje rasite medinį svirną. Takų, krantų ir želdinių išdėstymas modelyje apytikslis.'});
for(const s of sites.filter(isManor))s.file+='?v=park1920';
Object.assign(views,{
 parkas:[-54,85,2,-33,-56,560],
 'parkas-planas':[-58,83,0,0,-89.8,555],
 'parkas-kiemas':[27,41,9.6,-143,-34,159],
 'parkas-tvenkiniai':[-127,137,3,29,-39,230],
 'vartai-fasadas':[0,0,6,-148,-6,25],
 'svirnas-fasadas':[0,0,3.8,53,-7,47]
});
let focus,photo,streets,countryside;
function syncGround(historical){
 const C=Cesium,sc=viewer.scene;
 streets.show=!historical&&atlas;
 photo.show=!historical&&!atlas;
 $('layer').hidden=historical;
 if(historical&&!countryside){
  // A single, period-neutral apron continues the reconstructed fields across gaps in the meshes.
  const dx=2662.4/62994,dy=2662.4/111338;
  const rectangle=C.Rectangle.fromDegrees(town.lon-dx,town.lat-dy,town.lon+dx,town.lat+dy);
  countryside=C.ImageryLayer.fromProviderAsync(C.SingleTileImageryProvider.fromUrl('scena/aplinka.jpg?v=12',{rectangle}));
  viewer.imageryLayers.add(countryside);
 }
 if(countryside)countryside.show=historical;
 sc.globe.baseColor=C.Color.fromCssColorString(historical?'#7c8d54':'#abb799');
 sc.fog.enabled=historical;
 if(historical){sc.fog.density=.00014;sc.fog.minimumBrightness=.72}
}
function stop(){spinning=false;$('spin').setAttribute('aria-pressed','false')}
function layer(street){
 atlas=street;syncGround(pastRequested);
 $('layer').title=street?'Rodyti palydovinį vaizdą':'Rodyti gatves';
 viewer.scene.requestRender()
}
let pastRequested=false,baseTime;
const periods={manor:{year:'1920',label:'Apie 1920 m.',url:'dvaras-1920.glb'},town:{year:'1938',label:'Tarpukaris',url:'centras-1938.glb?v=kelme11'}};
periods.land={url:'vilbenas-1938.glb?v=kelme16'};
periods.homes={url:'sodybos-1938.glb?v=kelme16'};
periods.hall={url:'sauliu-namai.glb'};
let plotData;
async function describePlot(point){
 if(!point)return;
 const C=Cesium,loc=C.Matrix4.multiplyByPoint(C.Matrix4.inverseTransformation(town.anchor,new C.Matrix4()),point,new C.Cartesian3());
 try{
  plotData??=fetch('data/tarpukaris.json?v=kelme16').then(r=>r.json());
  const {homes}=await plotData;
  if(!pastRequested)return;
  let best=Infinity,plot;
  for(const row of homes){
   const [x,y,a,w,d]=row,t=C.Math.toRadians(a),u=loc.x-x,v=loc.y-y;
   const dist=Math.hypot(Math.max(0,Math.abs(u*Math.cos(t)+v*Math.sin(t))-w/2),Math.max(0,Math.abs(v*Math.cos(t)-u*Math.sin(t))-d/2));
   if(dist<best){best=dist;plot=row}
  }
  if(best>3){
   if(onVytautas(active))showStatus('Gatvės plotis, grindinys, tvoros ir želdiniai atkurti apytiksliai pagal planus ir senas nuotraukas.',5200);
   return;
  }
  const source={GX:'pagal 1944 m. aerofotografiją',P:'pagal nedatuotą archyvinį planą',S:'spėjama pagal sklypus ir gatves'};
  showStatus((plot[5]?'Ūkinis pastatas':'Gyvenamasis namas')+' · apytikslė vieta '+source[plot[6]]+'. Išvaizda ir paskirtis numanomos.',7000);
 }catch(e){plotData=null;showStatus('Vietos duomenų nepavyko įkelti.',3500)}
}
function townTitle(key){
 if(approaches.has(key))return pastRequested?approaches.get(key):'Kelmė šiandien';
 if(streetViews[key])return streetViews[key][0];
 return pastRequested?({ 'centras-aikste':'Turgaus aikštė','centras-vytauto':'Vytauto gatvė','centras-krautuves':'Krautuvės','centras-sinagogos':'Sinagogos','centras-spauda':'Spaudos kioskas','centras-planas':'Centro planas','centras-bokstas':'Iš evangelikų bokšto','centras-sventorius':'Šventorius','centras-kraziu':'Kražių gatvė','centras-kataliku':'Katalikų bažnyčia','centras-rytai':'Vytauto gatvė'}[key]||'Miesto centras'):'Miesto centras';
}
function timeline(){if(['miestas','rajonas','reljefas'].includes(active))return null;return site===town||['evangeliku','kelme','malunas','savivaldybe'].includes(site?.key)?periods.town:isManor(site)?periods.manor:null}
function historicTownRequested(){return !!(pastRequested&&timeline())}
function estatePast(){return !!(pastRequested&&timeline()?.model?.ready)}
function syncViewLink(){
 const comparison=albumKey==='centras'&&!$('comparison').hidden;
 const key=comparison?'centras-foto-'+(slide+1):active;
 const hash=displayedKey()==='sauliu-namai'?key.replace(/^savivaldybe/,'sauliu-namai'):key+(pastRequested&&timeline()?'-'+timeline().year:'');
 history.replaceState(null,'','#'+hash);
}
// Churchyard and trees for 1938 are in the town mesh, in the same frame as the street.
function reformedPeriod(model,past){
 if(!model?.ready||model.oldYard===past)return;
 const names=['baznycia_clock','baznycia_clockd','baznycia_plaque','baznycia_plaque2','krumas','krumas.001',
  'zeme_concrete','zeme_coping','zeme_grass','zeme_gravel','zeme_lbrick','zeme_paver','zeme_soil',
  ...[0,1,2,3].map(i=>'mazoji_akmuo'+i),'medis',...Array.from({length:16},(_,i)=>'medis.'+String(i+1).padStart(3,'0'))];
 for(const name of names){const node=model.getNode(name);if(node)node.show=!past}
 model.oldYard=past;
}
function hallTitle(){
 if(site.key!=='savivaldybe'||!timeline())return;
 $('place').value=displayedKey();
 $('title').textContent=pastRequested?'Šaulių namai':site.name;
 $('label').textContent=pastRequested?'REKONSTRUKCIJA · APIE 1935 M.':'KELMĖ';
 $('subtitle').textContent=site.address;
}
function updatePeriod(){
 const era=timeline(),past=estatePast(),historicCentre=era===periods.town;
 for(const entry of Object.values(periods))if(entry.model)entry.model.show=pastRequested;
 syncGround(pastRequested);
 district.epoch(!!(pastRequested&&periods.land.model?.ready));
 for(const id of ['houses','likely','streets'])$(id).disabled=pastRequested;
 $('era').hidden=!era;
 const oldTown=pastRequested;
 reformedPeriod(sites.find(s=>s.key==='evangeliku').model,oldTown);
 const oldChurch=periods.town.church;
 if(oldChurch?.ready)oldChurch.show=oldTown;
 if(['evangeliku','kelme'].includes(site.key)&&era===periods.town)$('place').value=site.key+(pastRequested?'-1938':'');
 if(site.key==='kelme'){
  $('churchDownload').textContent=oldTown?'Tarpukario bažnyčia su aplinka (GLB, 34,8 MB)':'Kelmės bažnyčia su aplinka (GLB, 28,5 MB)';
 }
 $('oldEstate').setAttribute('aria-pressed',String(pastRequested));
 $('newEstate').setAttribute('aria-pressed',String(!pastRequested));
 if(era){
  $('oldEstate').textContent=era.loading&&pastRequested?'Kraunama…':era.label;
  $('label').textContent=past?(historicCentre?'REKONSTRUKCIJA · 1937–1939 M.':'REKONSTRUKCIJA · APIE 1920 M.'):'KELMĖ';
  if(site.key==='savivaldybe'){
   $('oldEstate').textContent=pastRequested&&periods.hall.loading?'Kraunama…':'Apie 1935 m.';
   hallTitle();
  }
  $('archiveView').hidden=false;
  const hint=site.key==='savivaldybe'?'Pastato nuotraukos ir istorija':site.key==='malunas'?'Malūno nuotraukos ir istorija':historicCentre?'Senosios Kelmės nuotraukos':'Vaizdas nuo tvenkinio';
  $('archiveView').title=hint;$('archiveView').setAttribute('aria-label',hint);
 }
 if(site===town&&approaches.has(active)&&pastRequested){
  $('title').textContent=townTitle(active);
  $('subtitle').textContent=approachCaption(active);
  const south=banks.has(active)||['centras-miesto-planas','centras-pietus'].includes(active);
  const nav=onVytautas(active)?[
   ['centras-sauliu-gatve-1938','Šaulių namai'],
   ['centras-senkelis-1938','Gatvė'],
   ['centras-kiemai-1938','Kiemai'],
   active==='centras-prie-turgaus'?['centras-aikste-1938','Aikštė →']:['centras-prie-turgaus-1938','Krautuvės']
  ]:south?['centras-1938','centras-krazante-1938','centras-raseiniu-tiltas-1938','centras-vandens-malunas-1938']:['centras-1938','centras-miesto-planas-1938','centras-uztvanka-1938','parkas-1920'];
  buttons.forEach((b,i)=>{
   if(onVytautas(active)){[b.dataset.view,b.textContent]=nav[i]}else{b.dataset.view=nav[i];b.textContent=(south?['Centras','Kražantė','Tiltas','Malūnas']:['Centras','Miestas','Užtvanka','Dvaras'])[i]}
   b.setAttribute('aria-current',String(b.dataset.view===active+'-1938'));
  });
 }
 else if(site===town&&streetViews[active]){ $('era').hidden=true;$('title').textContent=townTitle(active);$('subtitle').textContent=streetViews[active][1];$('place').value=active }
 else if(site===town){$('title').textContent=townTitle(active);$('subtitle').textContent=pastRequested?'Turgaus aikštė ir aplinkinės gatvės':'Gatvės, aikštė ir parduotuvės';buttons[0].textContent='Panorama';buttons[0].dataset.view=$('place').value=pastRequested?'centras-1938':'centras';buttons[0].setAttribute('aria-current',String(active==='centras'));(pastRequested?town.nav.slice(1,4):[['centras-sankryza','Sankryža'],['centras-vitrinos','Vitrinos'],['maxima-vytauto','Maxima']]).forEach(([id,label],i)=>{const b=buttons[i+1];b.dataset.view=id;b.textContent=label;b.setAttribute('aria-current',String(active===id))})}
 if(site===town&&pastRequested&&(approaches.has(active)||['centras-bokstas','centras-rytai','centras-kraziu'].includes(active)))$('place').value=active+'-1938';
 syncViewLink();
 viewer.scene.shadowMap.enabled=historicCentre||site.key==='kultura'||!!paired[site.key]?.offset;
 if(baseTime){
  const light=['savivaldybe','sodra'].includes(site.key)?'16:10':site.key==='menu-mokykla'?'14:25':site.key==='ligonine'?'15:40':
   site.key==='evangeliku'||pastRequested?'12:15':'08:20';
  viewer.clock.currentTime=pastRequested||viewer.scene.shadowMap.enabled
   ?Cesium.JulianDate.fromIso8601('2025-06-18T'+light+':00Z'):Cesium.JulianDate.clone(baseTime);
 }
 if(viewer.scene.moon)viewer.scene.moon.show=site!==town;
 if(viewer.scene.skyBox)viewer.scene.skyBox.show=site!==town;
 viewer.scene.backgroundColor=site===town?Cesium.Color.fromCssColorString('#aec6d0'):Cesium.Color.BLACK;
 viewer.scene.requestRender();
}
// Self-contained web replicas. Original downloadable models remain available.
const webCopies=new Set(['savivaldybe','sauliu-namai','menu-mokykla','sodra','ligonine','sventorius','ansamblis','kelme','kelme1938','evangeliku','kultura','dvaras-1920','centras-1938','vilbenas-1938','sodybos-1938']);
async function modelSource(name,original){
 if(!webCopies.has(name)||!window.DecompressionStream)return {url:await original()};
 try{
  const version=name==='sodybos-1938'||name==='vilbenas-1938'?16:12;
  const res=await fetch('scena/'+name+'.glb.gz?v='+version);
  if(!res.ok)throw Error('HTTP '+res.status);
  const bytes=new Uint8Array(await res.arrayBuffer());
  const gltf=bytes[0]===31?new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):bytes;
  const view=new DataView(gltf.buffer);
  if(view.getUint32(0,true)!==0x46546c67||view.getUint32(8,true)!==gltf.length)throw Error('GLB '+name);
  return {gltf,basePath:new URL('scena/'+name+'.glb',location.href).href};
 }catch(error){console.warn('Naudojamas originalus modelis',name,error);return {url:await original()}}
}
async function historicChurch(){
 const era=periods.town;
 if(era.church||era.churchLoading)return;
 era.churchLoading=true;
 const C=Cesium,s=sites.find(s=>s.key==='kelme');
 function fail(error){
  console.error(error);era.churchLoading=false;
  if(era.church)viewer.scene.primitives.remove(era.church);
  era.church=null;
  if(estatePast()&&timeline()===era)showStatus('Tarpukario bažnyčios įkelti nepavyko. Pasirinkite ją dar kartą.',4600);
 }
 try{
  // Cobblestones in the uploaded scene are 2.57 m below the building datum.
  const matrix=C.Matrix4.multiplyByTranslation(s.modelMatrix,new C.Cartesian3(0,0,.475),new C.Matrix4());
  const m=era.church=await C.Model.fromGltfAsync({...await modelSource('kelme1938',()=>pairedUrl('kelme1938')),modelMatrix:matrix,forwardAxis:C.Axis.X,upAxis:C.Axis.Y,shadows:C.ShadowMode.ENABLED,incrementallyLoadTextures:true,lightColor:new C.Cartesian3(2.36,2.29,2.21)});
  m.readyEvent.addEventListener(()=>{era.churchLoading=false;if(site.key==='kelme'&&pastRequested)showStatus('');updatePeriod()});
  m.errorEvent.addEventListener(fail);
  viewer.scene.primitives.add(m);viewer.scene.requestRender();
 }catch(e){fail(e)}
}
async function period(on){
 const era=timeline();
 pastRequested=!!(era&&on);
 if(site.key==='savivaldybe'&&!pastRequested)showStatus('');
 if((site===town||site.key==='malunas'||site.key==='savivaldybe'||isManor(site))&&!pastRequested&&era)loadSite(site);
 if(pastRequested){if(site.key==='kelme')historicChurch();if(site.key==='kelme'&&!era.church?.ready)showStatus('Įkeliama tarpukario bažnyčia…')}else if(site.key==='kelme'&&era===periods.town)loadSite(site);
 if(pastRequested){
  const south=site.key==='malunas'||onVytautas(active)||banks.has(active)||/uztvanka|dvaro-kelias/.test(active);
  if(onVytautas(active)){loadHistorical(periods.homes);loadHistorical(periods.hall)}
  if(site.key==='savivaldybe'){
   if(!periods.hall.model?.ready)showStatus('Įkeliami Šaulių namai…');
   loadHistorical(periods.hall);
  }
  for(const item of [south?periods.land:era,periods.land,periods.town,periods.homes,periods.manor])loadHistorical(item);
  if(site.key!=='kelme')historicChurch();
  if(site.key!=='savivaldybe')loadHistorical(periods.hall);
 }
 updatePeriod();
}
async function loadHistorical(era){
 if(era.loading||era.model)return;
 era.loading=true;
 if(era===periods.town&&site===town)showStatus('Įkeliama tarpukario Kelmė…');
 const C=Cesium,sc=viewer.scene;
 function fail(error){
  console.error(error);
  if(era.model)sc.primitives.remove(era.model);
  era.model=null;era.loading=false;
  if(era===periods.hall&&site.key==='savivaldybe')updatePeriod();
  if(era!==timeline()&&pastRequested)showStatus('Dalis istorinių objektų neįkelta. Pasirinkite laikotarpį dar kartą.',5500);
  if(era===timeline()){
   if(pastRequested)showStatus('Istorinio modelio įkelti nepavyko. Bandykite dar kartą.',4000);
   pastRequested=false;updatePeriod();
  }
 }
 try{
  const city=era!==periods.manor,hall=era===periods.hall;
  // Both GLBs share the same facade origin. Allow for the sloping cobbles and historical road layer.
  const matrix=hall?C.Matrix4.multiplyByTranslation(sites.find(s=>s.key==='savivaldybe').anchor,new C.Cartesian3(0,0,.635),new C.Matrix4()):
   city?town.anchor:sites.find(s=>s.key==='parkas').anchor;
  const source=await modelSource(era.url.split('.')[0],()=>hall?pairedUrl('sauliu-namai'):era.url);
  const model=era.model=await C.Model.fromGltfAsync({...source,modelMatrix:matrix,show:pastRequested,
   forwardAxis:C.Axis.X,upAxis:C.Axis.Y,shadows:era===periods.land?C.ShadowMode.RECEIVE_ONLY:city?C.ShadowMode.ENABLED:C.ShadowMode.DISABLED,incrementallyLoadTextures:true,lightColor:new C.Cartesian3(...(city?[2.48,2.43,2.31]:[1.7,1.65,1.55]))});
  model.readyEvent.addEventListener(()=>{
   if(hall){
    // Ease the rising yard into the flat town surface. Local +Z points towards the street.
    const slope=.0063;
    for(const name of ['zeme_cobb','zeme_grass','zeme_sand','zeme_soil']){
     const ground=model.getNode(name);
     if(!ground)continue;
     const m=C.Matrix4.clone(ground.matrix);
     m[9]+=slope;
     ground.matrix=m;
    }
    for(let i=0;i<12;i++){
     const tree=model.getNode(i?'medis.'+String(i).padStart(3,'0'):'medis');
     if(!tree)continue;
     const m=C.Matrix4.clone(tree.matrix);
     m[13]+=m[14]*slope;
     tree.matrix=m;
    }
   }
   // Clear the gate path and the historical sight lines from the weir and pond.
   if(!city)for(const id of [2,9,10,22,25,32,50,69,124,130,149,150,172,196]){
    const tree=model.getNode('Parkas.'+String(id).padStart(3,'0'));
    if(tree)tree.show=false;
   }
   era.loading=false;
   if(hall&&site.key==='savivaldybe'&&pastRequested)showStatus('');
   if(site===town&&pastRequested){
    const primary=banks.has(active)||/uztvanka|dvaro-kelias/.test(active)?periods.land:periods.town;
    if(primary.model?.ready&&(!onVytautas(active)||periods.homes.model?.ready&&periods.hall.model?.ready))showStatus('');
   }
   updatePeriod();
  });
  model.errorEvent.addEventListener(fail);
  sc.primitives.add(model);sc.requestRender();
 }catch(e){fail(e)}
}
$('oldEstate').onclick=()=>period(true);
$('newEstate').onclick=()=>period(false);
$('archiveView').onclick=()=>{if(site===town||site.key==='malunas'||site.key==='savivaldybe')panel('article');else if(timeline()===periods.town)go(site.key==='kelme'?'centras-foto-13-1938':'centras-foto-11-1938');else{closeComparison();go('parkas-tvenkiniai')}};
$('timeTravel').onclick=()=>{$('settings').close();go('parkas-tvenkiniai-1920')};
function go(key,instant=false){
 if(/^sauliu-namai(?:-(?:fasadas|kiemas|planas))?$/.test(key))key=key.replace('sauliu-namai','savivaldybe')+'-1938';
 if(streetViews[key])pastRequested=false;
 const previous=timeline(),timed=/-19(20|38)$/.test(key);
 if(timed)key=key.slice(0,-5);
 const archiveIndex=Number(/^centras-foto-(\d+)$/.exec(key)?.[1])-1;
 if(townArchive[archiveIndex]){
  go('centras-'+townArchive[archiveIndex][2]+(timed?'-1938':''),true);
  albumKey='centras';slide=archiveIndex;lastTownView=active;
  $('photos').hidden=false;displayPhoto();$('comparePhoto').click();
  if(!timed)period(false);
  return;
 }
 resetPhotoView();
 clearMotion();
 if($('info').open)$('info').close();
 if(!viewer)return;
 const C=Cesium,cam=viewer.camera,panorama=key==='reljefas',region=key==='rajonas'||panorama;
 const city=key==='miestas',overview=city||region;
 if(!overview&&!Object.hasOwn(views,key))key='ansamblis';
 const k=key.startsWith('kelme');
 site=sites.find(s=>s.nav?.some(([id])=>id===key))||sites[k||overview?1:0];
 closeComparison();
 $('place').value=overview?key:site.key;
 const items=streetViews[key]?[['centras','Centras'],['centras-sankryza','Sankryža'],['centras-vitrinos','Vitrinos'],['miestas','Miestas']]:site===town?[[pastRequested||timed?'centras-1938':'centras','Panorama'],...(pastRequested||timed?town.nav.slice(1,4):[['centras-sankryza','Sankryža'],['centras-vitrinos','Vitrinos'],['maxima-vytauto','Maxima']])]:region?[['miestas','Kelmės miestas'],['ansamblis','Tytuvėnai'],['reljefas','Panorama'],['rajonas','Rajonas']]:city?[['savivaldybe','Savivaldybė'],['kultura','Kultūra'],['parkas','Dvaras'],['kelme','Bažnyčia']]:site.key==='parkas'?estateNav:site.nav||(k?kelmeNav:original);
 buttons.forEach((b,i)=>{[b.dataset.view,b.textContent]=items[i]||['',''];b.hidden=!items[i]});
 $('spin').disabled=overview;
 $('poster').hidden=true;showStatus('');
 active=key;stop();cam.cancelFlight();
 if(!overview&&site.key!=='kelme'&&site.key!=='savivaldybe'&&site!==town&&!(site.key==='malunas'&&(timed||pastRequested))&&!(isManor(site)&&(timed||pastRequested)))loadSite(site);

 period(timed||(previous&&timeline()&&pastRequested&&key!=='centras'));
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',String(key===b.dataset.view)));
 $('title').textContent=site===town?townTitle(key):panorama?'Kelmės panorama':region?'Kelmės rajonas':city?'Kelmė':site.name;
 $('label').textContent=pastRequested?(timeline()===periods.town?'REKONSTRUKCIJA · 1937–1939 M.':'REKONSTRUKCIJA · APIE 1920 M.'):panorama?'KELMĖS RAJONAS':region?'LIETUVA':site.full?'KELMĖ':'KELMĖS RAJONAS';
 $('subtitle').textContent=approaches.has(key)&&pastRequested?approachCaption(key):streetViews[key]?streetViews[key][1]:site===town&&!pastRequested?'Gatvės, aikštė ir parduotuvės':panorama?'Vaizdas iš pietų į miesto centrą':region?'Pasirinkite vietovę žemėlapyje.':city?'Pastatai, parduotuvės ir gatvės':site.address||(k?'Švč. Mergelės Marijos Ėmimo į dangų bažnyčia':'Bažnyčia ir bernardinų vienuolynas');
 $('story').textContent=streetViews[key]?'Visi objektai ↗':region?'Kelmės miestas →':city?'Visi objektai ↗':site.key==='parkas'?'Apie parką ↗':site===town?'Nuotraukos ir 3D ↗':site.full?'Apie pastatą ↗':k?'Apie bažnyčią ↗':'Apie ansamblį ↗';
 hallTitle();
 if(overview||atlas&&!pastRequested)layer(overview&&!panorama);
 const duration=instant||matchMedia('(prefers-reduced-motion: reduce)').matches?0:1.35;
 if(overview){
  focus=null;
  if(panorama){
   cam.flyTo({destination:C.Cartesian3.fromDegrees(22.933,55.618,440),orientation:{heading:0,pitch:C.Math.toRadians(-13),roll:0},duration});return;
  }
  cam.flyTo({destination:C.Rectangle.fromDegrees(...(city?[22.9171,55.6248,22.9497,55.6428]:[22.40,55.42,23.41,55.91])),duration});return
 }
 const [x,y,z,hd,pitch,range]=views[key];
 focus=C.Matrix4.multiplyByPoint(site.anchor,new C.Cartesian3(x,y,z),new C.Cartesian3());
 let scale=Math.max(1,Math.min(2.15,1.08/viewer.scene.canvas.clientWidth*viewer.scene.canvas.clientHeight));
 if(site.full)scale=Math.max(1,Math.min(1.7,viewer.scene.canvas.clientWidth/viewer.scene.canvas.clientHeight*.59));
 if(site.key==='parkas')scale=Math.max(1,Math.min(2.6,Math.max(viewer.scene.canvas.clientWidth/viewer.scene.canvas.clientHeight*.8,viewer.scene.canvas.clientHeight/viewer.scene.canvas.clientWidth)));
 if(k)scale=Math.max(1,Math.min(2.4,viewer.scene.canvas.clientWidth/viewer.scene.canvas.clientHeight*.74));
 if(paired[site.key]){
  const ratio=viewer.scene.canvas.clientWidth/viewer.scene.canvas.clientHeight;
  scale=Math.max(scale,site.key==='kultura'?Math.min(1.95,.96/ratio):Math.min(1.59,.66/ratio));
 }
 // Keep the camera inside the line of trees opposite the emergency entrance.
 if(key==='ligonine-kiemas')scale=Math.min(scale,1.14);
 if(key==='menu-mokykla-fasadas'||key==='sodra-fasadas')scale=Math.min(scale,1.08);
 if(townEyes[key]){
  let [a,b,c,u,v,w]=townEyes[key];
  if(approaches.has(key)){
   const aspect=viewer.scene.canvas.clientWidth/viewer.scene.canvas.clientHeight;
   const f=Math.min(onVytautas(key)?1.34:1.75,Math.max(1,.92/aspect,aspect/1.94));
   if(key==='centras-miesto-planas'||key==='centras-krazante'||key==='centras-sauliu-gatve'||key==='centras-kiemai'){
    a=u+(a-u)*f;b=v+(b-v)*f;c=w+(c-w)*f;
   }else if(banks.has(key)&&aspect<1){
    a=u+(a-u)*f;b=v+(b-v)*f;c=w+(c-w)*f;w-=2;
   }
  }
  if(key==='centras-sinagogos'&&viewer.scene.canvas.clientWidth<700){a=59;b=69;c=41;u=-14;v=79;w=5;}
  const world=(x,y,z)=>C.Matrix4.multiplyByPoint(town.anchor,new C.Cartesian3(x,y,z),new C.Cartesian3());
  focus=world(u,v,w);
  cam.flyTo({destination:world(a,b,c),orientation:{heading:Math.atan2(u-a,v-b)-C.Math.toRadians(23),pitch:Math.atan2(w-c,Math.hypot(u-a,v-b)),roll:0},duration});
  return;
 }
 if(key==='parkas-tvenkiniai'){
  const dest=C.Matrix4.multiplyByPoint(site.anchor,new C.Cartesian3(-192,-55,9),new C.Cartesian3());
  focus=C.Matrix4.multiplyByPoint(site.anchor,new C.Cartesian3(-14,3,7),new C.Cartesian3());
  cam.flyTo({destination:dest,orientation:{heading:Math.atan2(178,58),pitch:-.011,roll:0},duration});
  return;
 }
 if(key==='bokstas-fasadas'){
  // Keep the eye near street level and fit both ground and flag on wide screens.
  const canvas=viewer.scene.canvas,angle=C.Math.toRadians(hd);
  const w=canvas.clientWidth,h=Math.max(1,canvas.clientHeight);
  const focal=Math.max(w,h)/(2*Math.tan(cam.frustum.fov/2));
  const top=Math.min(h*.22,w<=900?92:46);
  const bottom=Math.min(h*.33,w<=650&&h>560?212:126);
  const upper=Math.atan((h/2-top)/focal),lower=Math.atan((h/2-bottom)/focal);
  const distance=Math.max(range,56/(upper+lower));
  const eye=new C.Cartesian3(-Math.sin(angle)*distance,-Math.cos(angle)*distance,2.8);
  const destination=C.Matrix4.multiplyByPoint(site.anchor,eye,new C.Cartesian3());
  const tilt=(Math.atan2(56-2.8,distance)-Math.atan2(2.8,distance)+lower-upper)/2;
  cam.flyTo({destination,orientation:{heading:angle,pitch:tilt,roll:0},duration});
  return;
 }
 if(key==='bokstas')scale=Math.max(1,viewer.scene.canvas.clientWidth/Math.max(1,viewer.scene.canvas.clientHeight)*.56);
 const offset=new C.HeadingPitchRange(C.Math.toRadians(hd),C.Math.toRadians(pitch),range*scale);
 cam.flyToBoundingSphere(new C.BoundingSphere(focus,1),{duration,offset});
}
function fallback(){
 $('poster').hidden=site!==sites[0];
 showStatus('3D vaizdo atverti nepavyko. Patikrinkite „WebGL 2“ ir atnaujinkite puslapį.');
 document.querySelectorAll('aside,nav,#place,#article button,#church button').forEach(el=>el.hidden=true);

 $('home').onclick=()=>location.reload();
}
async function start(){
 const C=window.Cesium;
 viewer=new C.Viewer('map',{baseLayer:false,baseLayerPicker:false,geocoder:false,timeline:false,animation:false,homeButton:false,sceneModePicker:false,selectionIndicator:false,infoBox:false,navigationHelpButton:false,fullscreenButton:false,scene3DOnly:true,requestRenderMode:true,maximumRenderTimeChange:Infinity,msaaSamples:2});
 const sc=viewer.scene,cam=viewer.camera;
 sc.globe.baseColor=C.Color.fromCssColorString('#abb799');
 // Hide foundations below the imagery surface when viewed at a low angle.
 sc.globe.depthTestAgainstTerrain=true;
 sc.globe.showGroundAtmosphere=false;sc.fog.enabled=false;
 sc.screenSpaceCameraController.minimumZoomDistance=2;
 sc.screenSpaceCameraController.maximumZoomDistance=350000;
 viewer.resolutionScale=Math.min(devicePixelRatio||1,1.6);
 const aerial=new C.UrlTemplateImageryProvider({url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',maximumLevel:18,credit:new C.Credit('Esri · Vantor · Earthstar Geographics · GIS User Community',true)});
 photo=viewer.imageryLayers.addImageryProvider(aerial);
 streets=viewer.imageryLayers.addImageryProvider(new C.OpenStreetMapImageryProvider({url:'https://tile.openstreetmap.org/',maximumLevel:19,credit:new C.Credit('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',true)}));
 pastRequested=/-19(20|38)$/.test(location.hash)||location.hash.startsWith('#sauliu-namai');
 layer(false);
 let fails=0;aerial.errorEvent.addEventListener(()=>{if(!pastRequested&&++fails===6&&!atlas){layer(true);showStatus('Įjungtas gatvių žemėlapis',3000)}});
 await district.terrain(viewer,sites);
 for(const site of sites){
 const origin=site.origin=C.Cartesian3.fromDegrees(site.lon,site.lat,district.height(site.lon,site.lat)+.14+(['rumai','vartai'].includes(site.key)?6.6:0));
 site.anchor=C.Transforms.eastNorthUpToFixedFrame(origin);
 // Align the midpoint and bearing of the two spires with the previous survey frame.
 if(site.key==='ansamblis'){
  const basis=C.Matrix3.fromRotationZ(.063);
  site.modelMatrix=C.Matrix4.multiply(site.anchor,C.Matrix4.fromRotationTranslation(basis,new C.Cartesian3(5.5,-14.5,1.56)),new C.Matrix4());
 }
 if(site.full||site.key==='kelme'){
  const rot=C.Matrix3.fromRotationZ(C.Math.toRadians(-(site.heading??57)));
  C.Matrix4.multiplyByMatrix3(site.anchor,rot,site.anchor);
  if(site.key==='kelme'){
   // The GLB runs from the portal along +X. Keep camera targets in the original local frame.
   const basis=C.Matrix3.fromRotationZ(Math.PI/2);
   const local=C.Matrix4.fromRotationTranslation(basis,new C.Cartesian3(0,-5.1,2.06));
   site.modelMatrix=C.Matrix4.multiply(site.anchor,local,new C.Matrix4());
  }
 }
 const offset=paired[site.key]?.offset;
 if(offset)C.Matrix4.multiplyByTranslation(site.anchor,new C.Cartesian3(...offset),site.anchor);
 // Both files are in one survey frame. X runs from the tower to the apse.
 if(site.key==='kultura'||site.key==='evangeliku'){
  const portal=C.Cartesian3.fromDegrees(22.93641185,55.63185595,district.height(22.93559074,55.63199042)+1.16);
  site.anchor=C.Transforms.eastNorthUpToFixedFrame(portal);
  C.Matrix4.multiplyByMatrix3(site.anchor,C.Matrix3.fromRotationZ(C.Math.toRadians(27)),site.anchor);
 }
 const far=new C.DistanceDisplayCondition(site.full?180:450,site.full?4800:1e7);
 const shift=site.key==='sodra'?[57,21]:site.key==='menu-mokykla'?[50,24]:site.key==='evangeliku'?[83,-44]:site.key==='sportas'?[-55,-30]:site.key==='profesine'?[53,21]:site.key==='ligonine'?[18,-30]:site.key==='vartai'?[-58,-23]:site.key==='rumai'?[52,20]:site.key==='svirnas'?[45,-36]:site.key==='kultura'?[-61,-20]:[0,-27];
 if(site.key==='parkas'||site===town)continue;
 site.marker=viewer.entities.add({position:origin,point:{pixelSize:15,color:C.Color.fromCssColorString('#ad4326'),outlineColor:C.Color.WHITE,outlineWidth:3,disableDepthTestDistance:Infinity,distanceDisplayCondition:far},label:{text:site.key==='kelme'?'Kelmė':site.name,font:'bold 13px sans-serif',showBackground:true,backgroundColor:C.Color.fromCssColorString('#143b33'),backgroundPadding:new C.Cartesian2(9,6),pixelOffset:new C.Cartesian2(...shift),distanceDisplayCondition:far,disableDepthTestDistance:Infinity}});
 }
 baseTime=C.JulianDate.clone(viewer.clock.currentTime);
 sc.shadowMap.maximumDistance=310;sc.shadowMap.darkness=.62;sc.shadowMap.softShadows=true;
 $('home').onclick=()=>go(site===town&&pastRequested?'centras-1938':site.key);$('place').onchange=e=>{const id=e.target.value;if(!/-19(20|38)$/.test(id))pastRequested=false;go(id);e.target.blur()};
 district.start();bindKeyboard(C,cam,sc);
 window.addEventListener('hashchange',()=>{
  const id=location.hash.slice(1);
  if(/^savivaldybe(?:-|$)/.test(id))pastRequested=false;
  go(id);
 });
 $('layer').onclick=()=>layer(!atlas);
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{
  if(b.dataset.view==='savivaldybe'&&b.closest('#list'))pastRequested=false;
  go(b.dataset.view);
 });
 for(const [id,d] of [['plus',1],['minus',-1]])$(id).onclick=()=>{stop();cam.cancelFlight();cam.zoomIn(d*Math.max(1,cam.positionCartographic.height*.42));sc.requestRender()};
 let frame;
 function rotate(t){
  if(!spinning)return;
  const dt=Math.min(.05,(t-frame)/1000);frame=t;
  const frameMatrix=C.Transforms.eastNorthUpToFixedFrame(focus);
  cam.lookAtTransform(frameMatrix);cam.rotateRight(dt*.13);cam.lookAtTransform(C.Matrix4.IDENTITY);
  sc.requestRender();requestAnimationFrame(rotate)
 }
 $('spin').onclick=()=>{if(spinning)return stop();if(!focus)go('ansamblis',true);cam.cancelFlight();spinning=true;$('spin').setAttribute('aria-pressed','true');frame=performance.now();requestAnimationFrame(rotate)};
 sc.canvas.addEventListener('pointerdown',stop);
 sc.canvas.addEventListener('wheel',stop);
 viewer.screenSpaceEventHandler.setInputAction(e=>{
  const hit=sc.pick(e.position);
  if(pastRequested&&periods.hall.model&&hit?.primitive===periods.hall.model){
   if(site.key==='savivaldybe')panel('article');else go('sauliu-namai');return
  }
  if(pastRequested&&periods.town.church&&hit?.primitive===periods.town.church){if(site.key==='kelme')panel('article');else go('kelme-1938');return}
  if(pastRequested&&hit?.primitive){
   if(hit.primitive===periods.land.model&&hit.detail?.node?.name?.startsWith('Dvaro malūnas')){
    if(site.key==='malunas')panel('article');else go('malunas-1938');return
   }
   if(hit.primitive===periods.homes.model&&sc.pickPositionSupported){describePlot(sc.pickPosition(e.position));return}
   if(hit.primitive===periods.manor.model&&!isManor(site)){go('parkas-1920');return}
   if(hit.primitive===periods.town.model&&site!==town){go('centras-1938');return}
  }
  if(estatePast()&&hit?.primitive===timeline().model){stop();panel('article');return}
  if(hit?.primitive===town.model&&!estatePast()&&sc.pickPositionSupported){
   const point=sc.pickPosition(e.position);
   if(point){
    const loc=C.Matrix4.multiplyByPoint(C.Matrix4.inverseTransformation(town.anchor,new C.Matrix4()),point,new C.Cartesian3());
    for(const [id,x,y,w,d,a] of [['maxima-vytauto',-165,-11,24,24,23],['maxima-kooperacijos',65,159,35,16,1],['iki-birutes',173,-112,36,9,-4],['norfa-silingo',-218,233,24,28,-10],['norfa-janonio',-570,400,21,26,-22],['centras-vitrinos',65,-24,13,8,-1]]){
     const u=loc.x-x,v=loc.y-y,t=C.Math.toRadians(a);
     if(Math.abs(u*Math.cos(t)+v*Math.sin(t))<=w&&Math.abs(v*Math.cos(t)-u*Math.sin(t))<=d){go(id);return}
    }
    if(streetViews[active])return;
   }
  }
  const picked=sites.find(s=>(s.marker&&s.marker===hit?.id)||(s.model&&s.model===hit?.primitive)||(s.yard&&s.yard===hit?.primitive));
  if(pastRequested&&picked?.key==='evangeliku'&&site.key!=='evangeliku'){go('evangeliku-1938');return}
  if(picked?.key==='parkas'&&isManor(site)&&site!==picked)return;
  if(picked){if(active==='miestas'||active==='reljefas'||picked!==site||active==='rajonas'||picked.marker===hit.id)go(picked.key);else{stop();panel('article')}}
 },C.ScreenSpaceEventType.LEFT_CLICK);
 go(location.hash.slice(1)||'miestas',true);
 sc.renderError.addEventListener(fallback);
 }
// Only the map copy is fitted to the ellipsoid. Keep the download byte-for-byte original.
async function fitChurchToMap(parts){
 const source=await new Blob(parts).arrayBuffer();
 const header=new DataView(source);
 const end=20+header.getUint32(12,true);
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(source,20,end-20)));
 // Local X and rim elevation measured on the soil boundary of 59ccef1b.
 const rim=[[-30,2.15],[-15,2.20],[4,2.34],[18,2.48],[35,2.61],[53,2.66],[70,2.70],[81,2.72]];
 function lift(x){
  const i=rim.findIndex(([at])=>at>=x);
  if(i<0)return .57;
  if(!i)return 0;
  const [a,h]=rim[i-1],[b,k]=rim[i];
  return h+(k-h)*(x-a)/(b-a)-2.15;
 }
 const done=new Set();
 for(const node of doc.nodes){
  if(node.mesh===undefined)continue;
  if(node.translation){
   node.translation[1]+=lift(node.translation[0]);
   continue;
  }
  const mesh=doc.meshes[node.mesh];
  // Translate the entire masonry by the same amount to keep all walls vertical.
  if(mesh.name.startsWith('baznycia_')){
   node.translation=[0,lift(28),0];continue;
  }
  for(const p of mesh.primitives){
   const index=p.attributes.POSITION;
   if(done.has(index))continue;
   done.add(index);
   const a=doc.accessors[index],v=doc.bufferViews[a.bufferView];
   const offset=end+8+(v.byteOffset||0)+(a.byteOffset||0);
   // The soil mesh includes a closed display base at Y = -4.60 m.
   // Keep the planting beds, but omit the sides and bottom from the map.
   if(mesh.name==='aplinka_statiniai'&&doc.materials[p.material].name==='soil'){
    const idx=doc.accessors[p.indices],buf=doc.bufferViews[idx.bufferView];
    const faces=new Uint16Array(source,end+8+(buf.byteOffset||0)+(idx.byteOffset||0),idx.count);
    const isBase=i=>header.getFloat32(offset+i*(v.byteStride||12)+4,true)<-4;
    let kept=0;
    for(let i=0;i<faces.length;i+=3){
     if(isBase(faces[i])||isBase(faces[i+1])||isBase(faces[i+2]))continue;
     faces.copyWithin(kept,i,i+3);
     kept+=3;
    }
    idx.count=kept;
   }
   let min=Infinity,max=-Infinity;
   for(let j=0;j<a.count;j++){
    const at=offset+j*(v.byteStride||12);
    let y=header.getFloat32(at+4,true)+lift(header.getFloat32(at,true));
    if(mesh.name==='sventorius_asphalt')y=Math.max(-2.135,y);
    header.setFloat32(at+4,y,true);
    min=Math.min(min,y);max=Math.max(max,y);
   }
   a.min[1]=Math.fround(min);a.max[1]=Math.fround(max);
  }
 }
 return mapGlb(source,header,end,doc);
}
function mapGlb(source,header,end,doc){
 const json=new TextEncoder().encode(JSON.stringify(doc));
 const padding=new Uint8Array((4-json.length%4)%4).fill(32);
 const size=json.length+padding.length;
 header.setUint32(8,20+size+source.byteLength-end,true);
 header.setUint32(12,size,true);
 return URL.createObjectURL(new Blob([new Uint8Array(source,0,20),json,padding,new Uint8Array(source,end)],{type:'model/gltf-binary'}));
}
// The supplied terrain has a closed plinth. Blend its perimeter into the globe
// without changing the buildings or the original downloadable GLB.
async function fitEnsemble(parts){
 const source=await new Blob(parts).arrayBuffer(),header=new DataView(source);
 const end=20+header.getUint32(12,true);
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(source,20,end-20)));
 const offset=a=>end+8+(doc.bufferViews[a.bufferView].byteOffset||0)+(a.byteOffset||0);
 const ground=doc.nodes.filter(n=>n.name.startsWith('zeme_'));
 const primitive=n=>doc.meshes[n.mesh].primitives[0];
 const positions=a=>new Float32Array(source,offset(a),3*a.count);
 const soil=primitive(ground.find(n=>n.name==='zeme_soil'));
 const xyz=positions(doc.accessors[soil.attributes.POSITION]);
 const idx=doc.accessors[soil.indices],faces=new Uint16Array(source,offset(idx),idx.count);
 const rim=[];
 for(let i=0;i<faces.length;i+=3){
  const tri=[3*faces[i],3*faces[i+1],3*faces[i+2]];
  const base=tri.filter(k=>xyz[k+1]<-7);
  if(base.length!==2)continue;
  const [a,b]=base,x=xyz[a],z=xyz[a+2],dx=xyz[b]-x,dz=xyz[b+2]-z;
  if(dx||dz)rim.push({x,z,dx,dz,len:dx*dx+dz*dz});
 }
 function blend(x,z){
  let d=36;
  for(const r of rim){
   const u=x-r.x,v=z-r.z,t=Math.max(0,Math.min(1,(u*r.dx+v*r.dz)/r.len));
   d=Math.min(d,(u-t*r.dx)**2+(v-t*r.dz)**2);
  }
  return Math.sqrt(d)/6;
 }
 for(const n of ground){
  const a=doc.accessors[primitive(n).attributes.POSITION],p=positions(a);
  let min=Infinity,max=-Infinity;
  for(let i=0;i<p.length;i+=3){
   if(p[i+1]>-7)p[i+1]=-1.68+blend(p[i],p[i+2])*(Math.max(-1.64,p[i+1])+1.68);
   min=Math.min(min,p[i+1]);max=Math.max(max,p[i+1]);
  }
  a.min[1]=min;a.max[1]=max;
 }
 for(const n of doc.nodes)if(n.translation){
  const p=n.translation;
  p[1]=-1.68+blend(p[0],p[2])*(p[1]+1.68);
 }
 return mapGlb(source,header,end,doc);
}
// Original downloadable files and fallback when a web replica cannot be fetched.
const paired={
 savivaldybe:{size:35518540,file:'kelmes-savivaldybe.glb',offset:[6.45,-17.86,.13]},
 'sauliu-namai':{size:31979352,file:'kelmes-sauliu-namai-apie-1935.glb'},
 'menu-mokykla':{size:34108580,file:'kelmes-menu-mokykla.glb',offset:[.46,0,.98]},
 sodra:{size:22855956,file:'kelmes-sodra.glb',offset:[0,0,.86]},
 ligonine:{size:28581796,file:'kelmes-ligonine.glb',offset:[1.1,6.8,.075]},
 kelme1938:{size:34798316,file:'kelmes-baznycia-tarpukaris.glb'},
 evangeliku:{size:31717296,file:'kelmes-evangeliku-baznycia.glb'},
 kultura:{size:16630408,file:'kelmes-kulturos-centras.glb'}
};
async function pairedUrl(key){
 const item=paired[key],chunk=6800000;
 if(!item.url)item.url=(async()=>{
  const parts=await Promise.all(Array.from({length:Math.ceil(item.size/chunk)},async(_,i)=>{
   const response=await fetch('objektai/'+key+'-'+i+'.bin?v=8');
   if(!response.ok)throw Error(key+' '+response.status);
   const part=await response.arrayBuffer();
   if(part.byteLength!==Math.min(chunk,item.size-i*chunk))throw Error('Incomplete GLB '+key);
   return part;
  }));
  const header=new DataView(parts[0]);
  if(header.getUint32(0,true)!==0x46546c67||header.getUint32(8,true)!==item.size)throw Error('Invalid GLB '+key);
  return URL.createObjectURL(new Blob(parts,{type:'model/gltf-binary'}));
 })().catch(error=>{item.url=null;throw error});
 return item.url;
}
$('download').addEventListener('click',async e=>{
 const key=displayedKey();
 if(!paired[key])return;
 e.preventDefault();
 try{
  const a=document.createElement('a');
  a.href=await pairedUrl(key);a.download=paired[key].file;a.click();
 }catch(error){console.error(error);showStatus('Atsisiųsti nepavyko. Bandykite dar kartą.',4000)}
});
let ensemblePromise;
async function ensembleUrl(download=false){
 if(!ensemblePromise)ensemblePromise=(async()=>{
  const parts=await Promise.all(Array.from({length:7},async(_,i)=>{
   const response=await fetch('tytuvenai/8fd1151e-'+i+'.bin');
   if(!response.ok)throw Error('GLB '+response.status);
   const part=await response.arrayBuffer();
   if(part.byteLength!==(i===6?7035928:7500000))throw Error('Incomplete GLB');
   return part;
  }));
  return {original:URL.createObjectURL(new Blob(parts,{type:'model/gltf-binary'})),map:await fitEnsemble(parts)};
 })().catch(error=>{ensemblePromise=null;throw error});
 return (await ensemblePromise)[download?'original':'map'];
}
$('ensembleDownload').onclick=async e=>{
 e.preventDefault();
 try{
  const a=document.createElement('a');
  a.href=await ensembleUrl(true);a.download='tytuvenu-ansamblis.glb';a.click();
 }catch(error){console.error(error);$('ensembleDownload').textContent='Nepavyko atsisiųsti. Bandyti dar kartą'}
};
let churchPromise;
async function churchUrl(download=false){
 if(!churchPromise)churchPromise=(async()=>{
  const parts=await Promise.all(Array.from({length:4},async(_,i)=>{
   const response=await fetch('kelme/59ccef1b-'+i+'.bin');
   if(!response.ok)throw Error('GLB '+response.status);
   const part=await response.arrayBuffer();
   if(part.byteLength!==(i===3?5964512:7500000))throw Error('Incomplete GLB');
   return part;
  }));
  return {original:URL.createObjectURL(new Blob(parts,{type:'model/gltf-binary'})),map:await fitChurchToMap(parts)};
 })().catch(error=>{churchPromise=null;throw error});
 return (await churchPromise)[download?'original':'map'];
}
$('churchDownload').onclick=async e=>{
 e.preventDefault();
 try{
  const a=document.createElement('a');
  const old=estatePast()&&timeline()===periods.town;
  a.href=old?await pairedUrl('kelme1938'):await churchUrl(true);a.download=old?paired.kelme1938.file:'kelmes-baznycia-su-aplinka.glb';
  a.click();
 }catch(error){console.error(error);$('churchDownload').textContent='Nepavyko atsisiųsti. Bandyti dar kartą'}
};
// The reformed church is common to both eras. Its modern grounds, clock and signs
// have their own request so an interwar visit never pays to load hidden geometry.
async function loadModernYard(target){
 if(target.yard||target.yardLoading||target.yardFailed||!target.separateYard)return;
 target.yardLoading=true;
 const sc=viewer.scene,C=Cesium;
 const fail=e=>{
  console.error(e);
  if(target.yard)sc.primitives.remove(target.yard);
  target.yard=null;target.yardFailed=true;target.yardLoading=false;
  if(site===target&&!pastRequested)showStatus('Šventoriaus nepavyko įkelti. Atverkite objektą dar kartą.',4000);
 };
 try{
  const source=await modelSource('sventorius',()=>{throw Error('sventorius')});
  const m=target.yard=await C.Model.fromGltfAsync({...source,modelMatrix:target.anchor,forwardAxis:C.Axis.X,upAxis:C.Axis.Y,shadows:C.ShadowMode.ENABLED,lightColor:new C.Cartesian3(2.36,2.29,2.21)});
  m.readyEvent.addEventListener(()=>{target.yardLoading=false;m.show=!!target.model?.show&&!pastRequested;sc.requestRender()});
  m.errorEvent.addEventListener(fail);
  sc.primitives.add(m);sc.requestRender();
 }catch(e){fail(e)}
}
async function loadSite(target,quiet=false){
 if(!quiet)target.yardFailed=false;
 const C=Cesium,sc=viewer.scene;
 if(target.model?.ready||quiet&&target.loading)return;
 target.failed=false;
 if(!quiet)showStatus('Įkeliamas 3D modelis…');
 if(target.loading)return;
 target.loading=true;
 function failed(e){
  console.error(e);target.loading=false;target.failed=true;
  if(target.model)sc.primitives.remove(target.model);
  target.model=null;sc.requestRender();
  if(site===target&&!['rajonas','reljefas','miestas'].includes(active))showStatus('Modelio įkelti nepavyko. Paspauskite vaizdo mygtuką ir bandykite dar kartą.');
 }
 try{
 const source=await modelSource(target.key,()=>paired[target.key]?pairedUrl(target.key):target.key==='kelme'?churchUrl():target.key==='ansamblis'?ensembleUrl():target.file);
 if(target.key==='evangeliku')target.separateYard=!!source.gltf;
 const model=target.model=await C.Model.fromGltfAsync({...source,modelMatrix:target.modelMatrix||target.anchor,forwardAxis:C.Axis.X,upAxis:C.Axis.Y,allowPicking:true,incrementallyLoadTextures:true,shadows:target===town||paired[target.key]?C.ShadowMode.ENABLED:C.ShadowMode.DISABLED,lightColor:new C.Cartesian3(...(target===town||paired[target.key]?[2.36,2.29,2.21]:[1.7,1.65,1.55]))});
 model.readyEvent.addEventListener(()=>{target.loading=false;if(target.key==='evangeliku')reformedPeriod(model,historicTownRequested());if(target===site&&!(historicTownRequested()&&target.key!=='evangeliku')&&!['rajonas','reljefas','miestas'].includes(active))showStatus('');sc.requestRender()});
 model.errorEvent.addEventListener(failed);
 sc.primitives.add(model);sc.requestRender();
 }catch(e){failed(e)}
}

$('visitTown').onclick=()=>{$('settings').close();go('centras-1938')};
$('options').onclick=()=>{clearMotion();$('settings').showModal()};
$('settingsClose').onclick=()=>$('settings').close();
$('past').onchange=()=>{
 const [key,index]=$('past').value.split(':');
 $('timeTravel').hidden=!['parkas','rumai'].includes(key);
 $('timeCompare').textContent=key==='centras'?'Palyginti su tarpukario 3D vaizdu →':'Palyginti su dabartiniu 3D vaizdu →';
 const item=albums[key][+index];
 $('pastPreview').src=item[1];$('pastPreview').alt=item[0];
 $('pastCaption').textContent=item[0];
 $('pastAuthor').textContent=item[2];$('pastAuthor').href=item[3];
 $('pastTerms').textContent=item[4]||'';$('pastTerms').href=item[5]||item[3];
};
$('past').onchange();
$('timeCompare').onclick=()=>{
 const [key,index]=$('past').value.split(':');
 $('settings').close();
 if(key==='centras'){go('centras-foto-'+(+index+1)+'-1938',true);return}
 pastRequested=false;go(key,true);albumKey=key;slide=+index;
 $('photos').hidden=false;displayPhoto();$('comparePhoto').click();
};
start().catch(e=>{console.error(e);fallback()});
