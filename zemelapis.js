'use strict';
const $=id=>document.getElementById(id);
let viewer,spinning=false,active='',timer,atlas=false;
function showStatus(text,time=0){
 clearTimeout(timer);$('status').textContent=text;$('status').hidden=!text;
 if(time)timer=setTimeout(()=>showStatus(''),time);
}
function panel(mode){
 const church=mode==='article'&&site===sites[1];
 $('church').hidden=!church;
 for(const id of ['article','guide','credits'])$(id).hidden=(church&&id==='article')||(mode!==id&&!(mode==='article'&&id==='credits'));
 $('info').removeAttribute('aria-labelledby');
 $('info').setAttribute('aria-label',mode==='guide'?'Valdymas':mode==='credits'?'Šaltiniai':church?'Kelmės bažnyčia':'Ansamblio istorija');
 $('info').showModal();$('info').scrollTop=0;
}
$('story').onclick=()=>active==='rajonas'?go('kelme'):panel('article');
$('help').onclick=()=>panel('guide');$('sources').onclick=()=>panel('credits');
$('share').onclick=async()=>{
 const url=location.href;
 try{
  if(navigator.share)await navigator.share({title:document.title,url});
  else{await navigator.clipboard.writeText(url);showStatus('Nuoroda nukopijuota',2400)}
 }catch(e){if(e.name!=='AbortError')prompt('Nukopijuokite nuorodą',url)}
};
const sites=[{name:'Tytuvėnai',lon:23.20048571,lat:55.59688034,file:'tytuvenai.glb?v=4',key:'ansamblis'},
 {name:'Kelmė',lon:22.9322809,lat:55.63362261,file:'kelme.glb',key:'kelme'}];
let site=sites[0];
const buttons=[...document.querySelectorAll('nav button')];
const original=buttons.map(b=>[b.dataset.view,b.textContent]);
const kelmeNav=[['kelme','Bažnyčia'],['kelme-fasadas','Fasadas'],['kelme-apside','Apsidė'],['kelme-planas','Iš viršaus']];
const views={
 kelme:[0,14,26,20,-16,122],
 'kelme-fasadas':[0,0,26,57,-6,105],
 'kelme-apside':[0,32,12,201,-22,69],
 'kelme-planas':[0,20,0,0,-89.8,125],
 ansamblis:[0,-4,5,64,-37,172],
 fasadas:[7,-14,17,87,-6,57],
 kiemas:[-6,-10,6,74,-16,48],
 planas:[0,0,0,0,-89.8,154]
};
let focus,photo,streets;
function stop(){spinning=false;$('spin').setAttribute('aria-pressed','false')}
function layer(street){
 atlas=street;streets.show=street;photo.show=!street;
 $('layer').title=street?'Rodyti palydovinį vaizdą':'Rodyti gatves';
 viewer.scene.requestRender()
}
function go(key,instant=false){
 if($('info').open)$('info').close();
 if(!viewer)return;
 const C=Cesium,cam=viewer.camera,region=key==='rajonas';
 if(!region&&!Object.hasOwn(views,key))key='ansamblis';
 const k=key.startsWith('kelme');
 site=sites[k?1:0];
 $('place').value=region?'rajonas':site.key;
 buttons.forEach((b,i)=>{[b.dataset.view,b.textContent]=region?[['kelme','Kelmė'],['ansamblis','Tytuvėnai']][i]||['','']:(k?kelmeNav:original)[i];b.hidden=region&&i>1});
 $('spin').disabled=region;
 $('poster').hidden=true;showStatus('');
 if(!region)loadSite(site);
 active=key;stop();cam.cancelFlight();
 history.replaceState(null,'','#'+key);
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',String(key===b.dataset.view)));
 $('title').textContent=region?'Kelmės rajonas':site.name;
 $('label').textContent=region?'LIETUVA':'KELMĖS RAJONAS';
 $('subtitle').textContent=region?'Pasirinkite vietovę žemėlapyje.':k?'Švč. Mergelės Marijos Ėmimo į dangų bažnyčia':'Bažnyčia ir bernardinų vienuolynas';
 $('story').textContent=region?'Atverti Kelmę →':k?'Apie bažnyčią ↗':'Apie ansamblį ↗';

 if(region||atlas)layer(region);
 const duration=instant||matchMedia('(prefers-reduced-motion: reduce)').matches?0:1.35;
 if(region){
  focus=null;
  cam.flyTo({destination:C.Rectangle.fromDegrees(22.40,55.42,23.41,55.91),duration});return
 }
 const [x,y,z,hd,pitch,range]=views[key];
 focus=C.Matrix4.multiplyByPoint(site.anchor,new C.Cartesian3(x,y,z),new C.Cartesian3());
 let scale=Math.max(1,Math.min(2.15,1.08/viewer.scene.canvas.clientWidth*viewer.scene.canvas.clientHeight));
 if(k)scale=Math.max(1,Math.min(2.4,viewer.scene.canvas.clientWidth/viewer.scene.canvas.clientHeight*.74));
 const offset=new C.HeadingPitchRange(C.Math.toRadians(hd),C.Math.toRadians(pitch),range*scale);
 cam.flyToBoundingSphere(new C.BoundingSphere(focus,1),{duration,offset});
}
function fallback(){
 $('poster').hidden=location.hash.startsWith('#kelme');
 showStatus('3D vaizdo atverti nepavyko. Patikrinkite „WebGL 2“ ir atnaujinkite puslapį.');
 document.querySelectorAll('aside,nav,#place,#article button,#church button').forEach(el=>el.hidden=true);
 $('home').onclick=()=>location.reload();
}
async function start(){
 const C=window.Cesium;
 viewer=new C.Viewer('map',{baseLayer:false,baseLayerPicker:false,geocoder:false,timeline:false,animation:false,homeButton:false,sceneModePicker:false,selectionIndicator:false,infoBox:false,navigationHelpButton:false,fullscreenButton:false,scene3DOnly:true,requestRenderMode:true,maximumRenderTimeChange:Infinity,msaaSamples:2});
 const sc=viewer.scene,cam=viewer.camera;
 sc.globe.baseColor=C.Color.fromCssColorString('#abb799');
 sc.globe.showGroundAtmosphere=false;sc.fog.enabled=false;
 sc.screenSpaceCameraController.minimumZoomDistance=2;
 sc.screenSpaceCameraController.maximumZoomDistance=350000;
 viewer.resolutionScale=Math.min(devicePixelRatio||1,1.6);
 const aerial=new C.UrlTemplateImageryProvider({url:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',maximumLevel:18,credit:new C.Credit('Esri · Vantor · Earthstar Geographics · GIS User Community',true)});
 photo=viewer.imageryLayers.addImageryProvider(aerial);
 streets=viewer.imageryLayers.addImageryProvider(new C.OpenStreetMapImageryProvider({url:'https://tile.openstreetmap.org/',maximumLevel:19,credit:new C.Credit('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',true)}));
 layer(false);
 let fails=0;aerial.errorEvent.addEventListener(()=>{if(++fails===6&&!atlas){layer(true);showStatus('Įjungtas gatvių žemėlapis',3000)}});
 for(const site of sites){
 const origin=C.Cartesian3.fromDegrees(site.lon,site.lat,.14);
 site.anchor=C.Transforms.eastNorthUpToFixedFrame(origin);
 if(site.key==='kelme'){
  const rot=C.Matrix3.fromRotationZ(C.Math.toRadians(-57));
  C.Matrix4.multiplyByMatrix3(site.anchor,rot,site.anchor);
  C.Matrix4.multiplyByUniformScale(site.anchor,1.14,site.anchor);
 }
 const far=new C.DistanceDisplayCondition(600,1e7);
 site.marker=viewer.entities.add({position:origin,point:{pixelSize:15,color:C.Color.fromCssColorString('#ad4326'),outlineColor:C.Color.WHITE,outlineWidth:3,disableDepthTestDistance:Infinity,distanceDisplayCondition:far},label:{text:site.name,font:'bold 16px sans-serif',showBackground:true,backgroundColor:C.Color.fromCssColorString('#143b33'),backgroundPadding:new C.Cartesian2(9,6),pixelOffset:new C.Cartesian2(0,-29),distanceDisplayCondition:far,disableDepthTestDistance:Infinity}});
 }
 $('home').onclick=()=>go(site.key);$('place').onchange=e=>go(e.target.value);
 window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
 $('layer').onclick=()=>layer(!atlas);
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>go(b.dataset.view));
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
  const picked=sites.find(s=>s.marker===hit?.id||(s.model&&s.model===hit?.primitive));
  if(picked){if(picked!==site||active==='rajonas'||picked.marker===hit.id)go(picked.key);else{stop();panel('article')}}
 },C.ScreenSpaceEventType.LEFT_CLICK);
 go(location.hash.slice(1),true);
 sc.renderError.addEventListener(fallback);
 }
async function loadSite(target){
 const C=Cesium,sc=viewer.scene;
 if(target.model?.ready)return;
 showStatus('Įkeliamas 3D modelis…');
 if(target.loading)return;
 target.loading=true;
 function failed(e){
  console.error(e);target.loading=false;
  if(target.model)sc.primitives.remove(target.model);
  target.model=null;
  if(site===target&&active!=='rajonas')showStatus('Modelio įkelti nepavyko. Paspauskite vaizdo mygtuką ir bandykite dar kartą.');
 }
 try{
 const model=target.model=await C.Model.fromGltfAsync({url:target.file,modelMatrix:target.anchor,forwardAxis:C.Axis.X,upAxis:C.Axis.Y,allowPicking:true,incrementallyLoadTextures:false,lightColor:new C.Cartesian3(1.7,1.65,1.55)});
 model.readyEvent.addEventListener(()=>{target.loading=false;if(target===site&&active!=='rajonas')showStatus('');sc.requestRender()});
 model.errorEvent.addEventListener(failed);
 sc.primitives.add(model);sc.requestRender();
 }catch(e){failed(e)}
}
start().catch(e=>{console.error(e);fallback()});
