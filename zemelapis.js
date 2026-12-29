'use strict';
const $=id=>document.getElementById(id);
let viewer,model,spinning=false,active='',timer,atlas=false;
function showStatus(text,time=0){
 clearTimeout(timer);$('status').textContent=text;$('status').hidden=!text;
 if(time)timer=setTimeout(()=>showStatus(''),time);
}
function panel(mode){
 for(const id of ['article','guide','credits'])$(id).hidden=mode!==id&&!(mode==='article'&&id==='credits');
 $('info').setAttribute('aria-label',mode==='guide'?'Valdymas':mode==='credits'?'Šaltiniai':'Ansamblio istorija');
 $('info').showModal();$('info').scrollTop=0;
}
$('story').onclick=()=>active==='rajonas'?go('ansamblis'):panel('article');
$('help').onclick=()=>panel('guide');$('sources').onclick=()=>panel('credits');
$('share').onclick=async()=>{
 const url=location.href;
 try{
  if(navigator.share)await navigator.share({title:document.title,url});
  else{await navigator.clipboard.writeText(url);showStatus('Nuoroda nukopijuota',2400)}
 }catch(e){if(e.name!=='AbortError')prompt('Nukopijuokite nuorodą',url)}
};
const sites=[{name:'Tytuvėnai',lon:23.20048571,lat:55.59688034,file:'tytuvenai.glb?v=4'}];
const views={
 ansamblis:[0,-4,5,64,-37,172],
 fasadas:[7,-14,17,87,-6,57],
 kiemas:[-6,-10,6,74,-16,48],
 planas:[0,0,0,0,-89.8,154]
};
let anchor,focus,marker,photo,streets;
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
 if(!region&&!views[key])key='ansamblis';
 active=key;stop();cam.cancelFlight();
 history.replaceState(null,'','#'+key);
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',String(key===b.dataset.view)));
 $('title').textContent=region?'Kelmės rajonas':'Tytuvėnai';
 $('label').textContent=region?'LIETUVA':'KELMĖS RAJONAS';
 $('subtitle').textContent=region?'Pasirinkite Tytuvėnus žemėlapyje.':'Bažnyčia ir bernardinų vienuolynas';
 $('story').textContent=region?'Atverti Tytuvėnus →':'Apie ansamblį ↗';
 $('region').setAttribute('aria-pressed',String(region));
 if(region||atlas)layer(region);
 const duration=instant||matchMedia('(prefers-reduced-motion: reduce)').matches?0:1.35;
 if(region){
  focus=null;
  cam.flyTo({destination:C.Rectangle.fromDegrees(22.40,55.42,23.41,55.91),duration});return
 }
 const [x,y,z,hd,pitch,range]=views[key];
 focus=C.Matrix4.multiplyByPoint(anchor,new C.Cartesian3(x,y,z),new C.Cartesian3());
 let scale=Math.max(1,Math.min(2.15,1.08/viewer.scene.canvas.clientWidth*viewer.scene.canvas.clientHeight));
 const offset=new C.HeadingPitchRange(C.Math.toRadians(hd),C.Math.toRadians(pitch),range*scale);
 cam.flyToBoundingSphere(new C.BoundingSphere(focus,1),{duration,offset});
}
function fallback(){
 $('poster').hidden=false;
 showStatus('3D vaizdo atverti nepavyko. Rodoma modelio iliustracija. Patikrinkite „WebGL 2“ ir atnaujinkite puslapį.');
 document.querySelectorAll('aside,nav,#region,#article button').forEach(el=>el.hidden=true);
 $('home').onclick=()=>location.reload();
}
async function start(){
 const C=window.Cesium,site=sites[0];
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
 const origin=C.Cartesian3.fromDegrees(site.lon,site.lat,.14);
 anchor=C.Transforms.eastNorthUpToFixedFrame(origin);
 const far=new C.DistanceDisplayCondition(600,1e7);
 marker=viewer.entities.add({position:origin,point:{pixelSize:15,color:C.Color.fromCssColorString('#ad4326'),outlineColor:C.Color.WHITE,outlineWidth:3,disableDepthTestDistance:Infinity,distanceDisplayCondition:far},label:{text:site.name,font:'bold 16px sans-serif',showBackground:true,backgroundColor:C.Color.fromCssColorString('#143b33'),backgroundPadding:new C.Cartesian2(9,6),pixelOffset:new C.Cartesian2(0,-29),distanceDisplayCondition:far,disableDepthTestDistance:Infinity}});
 $('home').onclick=()=>go('ansamblis');$('region').onclick=()=>go('rajonas');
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
  if(hit?.id===marker)go('ansamblis');
  else if(model&&hit?.primitive===model){stop();panel('article')}
 },C.ScreenSpaceEventType.LEFT_CLICK);
 go(location.hash.slice(1),true);
 sc.renderError.addEventListener(fallback);
 model=await C.Model.fromGltfAsync({url:site.file,modelMatrix:anchor,forwardAxis:C.Axis.X,upAxis:C.Axis.Y,allowPicking:true,incrementallyLoadTextures:false,lightColor:new C.Cartesian3(1.7,1.65,1.55)});
 model.readyEvent.addEventListener(()=>{$('poster').hidden=true;showStatus('');sc.requestRender()});
 model.errorEvent.addEventListener(fallback);
 sc.primitives.add(model);sc.requestRender();
}
start().catch(e=>{console.error(e);fallback()});
