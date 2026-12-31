'use strict';
// The elevation grid and OSM footprints are local snapshots. No map API key required.
const district=(()=>{
 const V=Cesium.Cartesian3,C=Cesium;
 let dem,sites,viewer,grid=[],enabled=true,inferred=true;
 async function data(name){
  const r=await fetch('data/'+name+'.gz?v=1');
  if(!r.ok)throw Error(name+' '+r.status);
  const bytes=new Uint8Array(await r.arrayBuffer());
  return bytes[0]===31?new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():bytes.buffer;
 }
 function raw(x,y){
  if(!dem)return 0;
  const u=(x-22.40)*2400,v=(55.94-y)*3600;
  if(u<0||u>=2400||v<0||v>=1800)return 0;
  const a=Math.floor(u),b=Math.floor(v),i=b*2401+a,dx=u-a,dy=v-b;
  const line=k=>dem[k]*(1-dx)+dem[k+1]*dx;
  return (line(i)*(1-dy)+line(i+2401)*dy)*.5*Math.min(1,u/70,(2400-u)/70,v/70,(1800-v)/70);
 }
 function height(x,y){
  let h=raw(x,y);
  if(!h)return 0;
  const distance=Math.hypot((x-town.lon)*63000,(y-town.lat)*111300);
  // Small level sites for the paired retail blocks, blending into the same DEM as the road mesh.
  const e=(x-town.lon)*63000,n=(y-town.lat)*111300;
  const u=e*.920505+n*.390731,v=n*.920505-e*.390731;
  if(distance<152)return town.base;
  for(const s of sites){
   if(s===town||s.key==='evangeliku'||s.key==='sodra'||s.key==='menu-mokykla')continue;
   if(Math.abs(x-s.lon)>.008||Math.abs(y-s.lat)>.004)continue;
   const d=Math.hypot((x-s.lon)*63000,(y-s.lat)*111300);
   if(d<s.pad+55){
    const t=Math.max(0,(d-s.pad)/55);
    h=s.base+(h-s.base)*t*t*(3-2*t);break;
   }
  }
  if(distance<196)h=town.base+(h-town.base)*(distance-152)/44;
  if(distance<850)for(const [a,b,w,d,z,r] of [[-167,-10,33,36,0,29],[65,153,43,27,0,27],[-207,234,43,42,-5.7,30],[-586,388,49,49,-6.5,30],[177,-115,40,13,-5,18]]){
   const t=Math.max(0,1-Math.hypot(Math.max(0,Math.abs(a-u)-w),Math.max(0,Math.abs(b-v)-d))/r);
   h+=(town.base+z-h)*t*t*(3-2*t);
  }
  return h;
 }
 // Coordinates are in metres in the city-centre frame, also used to build gatves.glb.
 // Blend the three GLB courtyards into the modern DEM only.
 function courtyard(u,v,h){
  let x,y,edge,level,blend;
  if(u>710&&u<1010&&v> -540&&v< -180){
   x=.92455*(u-812.57)+.38107*(v+324.63)-1.1;
   y=.92455*(v+324.63)-.38107*(u-812.57)-6.8;
   edge=Math.max(-62-x,x-95,-142-y,y-52);
   level=-9.2;blend=24;
  }else if(u>199&&u<375&&v> -95&&v<40){
   x=.99988*(u-250.13)-.01571*(v+26.36);
   y=.99988*(v+26.36)+.01571*(u-250.13);
   edge=Math.max(-13-x,x-78,-27-y,y-15.5);
   const rear=Math.min(1,Math.max(0,(8-y)/23));
   const drop=.018*Math.max(0,x-14)+.00092*Math.max(0,x-36)**2;
   level=-.73-drop-rear*(1.22+.012*Math.max(0,x))-.034*Math.max(0,-15-y);
   level+=Math.min(.33,Math.max(0,(x-41)*.021));
   blend=30;
  }else if(u>0&&u<100&&v> -130&&v< -24){
   x=-.02269*(u-55.4)-.99974*(v+51.15)-.46;
   y=.99974*(u-55.4)-.02269*(v+51.15);
   edge=Math.max(-11-x,x-48.6,-44.2-y,y-23.5);
   level=-Math.max(0,Math.min(1,y*.11))-.00068*Math.max(0,-y-10)**2-Math.min(.85,.082*Math.max(0,x-36));
   // Extra fall at the southern end of the school square, beside the pavement.
   level-=Math.min(.35,Math.max(0,(x-34)*.052))*Math.min(1,Math.max(0,(16-y)*.13));
   blend=8+Math.min(11,Math.max(0,x-39));
  }else return h;
  const t=Math.min(1,Math.max(0,(edge-2)/blend));
  return level+(h-level)*t*t*(3-2*t);
 }
 function todayHeight(x,y){
  const h=height(x,y);
  if(!dem||x<22.932||x>22.951||y<55.628||y>55.633)return h;
  const e=(x-town.lon)*63000,n=(y-town.lat)*111300;
  return town.base+courtyard(e*.920505+n*.390731,n*.920505-e*.390731,h-town.base);
 }
 let modernSurface,oldSurface;
 function epoch(old){
  const next=old?oldSurface:modernSurface;
  if(next&&viewer.terrainProvider!==next)viewer.terrainProvider=next;
 }
 // Only beneath the historical pond and stream mesh, leave room for the spillway.
 function pastHeight(x,y){
  const h=height(x,y);
  if(x<22.932||x>22.960||y<55.618||y>55.641)return h;
  const e=(x-town.lon)*63000,n=(y-town.lat)*111300;
  const u=e*.920505+n*.390731,v=n*.920505-e*.390731;
  // Lower only inside the custom floodplain. Keep both DEM providers identical outside it.
  if(v<0){
   const edge=Math.min(u-56,1080-u,v+1368,-224-v);
   return h-16*Math.max(0,Math.min(1,edge/30));
  }
  const d=Math.min(u-376,714-u,v-366,590-v,Math.max(529-u,579-v),Math.max(578-u,553-v),Math.max(675-u,464-v));
  return h-7.9*Math.max(0,Math.min(1,d/12));
 }
 async function terrain(v,list){
  viewer=v;sites=list;
  try{
   dem=new Int16Array(await data('reljefas'));
   if(dem.length!==2401*1801)throw Error('DEM');
   for(let i=0;i<dem.length;i++)if(i%2401)dem[i]+=dem[i-1];
   const radii={parkas:300,rumai:300,vartai:300,svirnas:300,ansamblis:140,kelme:119,bokstas:22,malunas:35};
   for(const s of sites){
    s.pad=radii[s.key]||74;
    const origin=isManor(s)?palace:s;
    s.base=raw(origin.lon,origin.lat);
   }
   const n=33,tilingScheme=new C.GeographicTilingScheme();
   const makeTerrain=old=>new C.CustomHeightmapTerrainProvider({width:n,height:n,tilingScheme,
    credit:new C.Credit('Copernicus DEM GLO-30'),
    callback(x,y,level){
     const result=new Float32Array(n*n);
     const span=180/2**level,w=x*span-180,north=90-y*span;
     if(w>23.4||w+span<22.4||north<55.44||north-span>55.94)return result;
     for(let j=0;j<n;j++)for(let i=0;i<n;i++)
      result[j*n+i]=(old?pastHeight:todayHeight)(w+i*span/(n-1),north-j*span/(n-1));
     return result;
    }});
   modernSurface=viewer.terrainProvider=makeTerrain(false);
   oldSurface=makeTerrain(true);
  }catch(e){dem=null;console.error(e);$('demStatus').textContent='Reljefo įkelti nepavyko. Rodomas lygus paviršius.'}
 }
 // OSM coordinates are stored as millionths of a degree relative to 22°E, 55°N.
 const detailed=new Set([220382874,224985778,180706194,180707793,181298326,181298328,181298331,224942361,224942380,386447028,182533382,182559859,182559940,182560240,182560344,182560389,182560844,182561041,182563411,182563412,182566199,182566201,182566202,183472331,183474540,183474543,183474720,183476830,183476831,183477641,220443856,224498852,224498922,224499042,224842577,224842641,224842677,224842696,224842704,224842720,224842723,224842734,224842740,224842816,224842856,224842918,224842927,224940149,224940237,224985723,224985727,224985735,224985745,224985790,224985804,224985816,224985821,224985830,224985835,224985838,224985841,224985847,224985859,224985862,260286087,260723415,260723416,260723417,418125476,783588618,783588619,1288420395]);
 function group(rows){
  const cells=new Map();
  for(const row of rows){
   if(detailed.has(row[0]))continue;
   const pts=[];
   for(let i=3;i<row.length;i+=2)pts.push([22+row[i]/1e6,55+row[i+1]/1e6]);
   const x=pts.reduce((a,p)=>a+p[0],0)/pts.length,y=pts.reduce((a,p)=>a+p[1],0)/pts.length;
   if(sites.some(s=>Math.hypot((x-s.lon)*63000,(y-s.lat)*111300)<({centras:0,'menu-mokykla':1,sodra:1,evangeliku:25,ansamblis:95,kelme:74,parkas:182,rumai:45,vartai:26,svirnas:31,bokstas:15,malunas:23}[s.key]||45)))continue;
   const a=Math.floor(x*150),b=Math.floor(y*260),key=a+':'+b;
   if(!cells.has(key))cells.set(key,{center:V.fromDegrees((a+.5)/150,(b+.5)/260,raw(x,y)),rows:[]});
   cells.get(key).rows.push({pts,id:row[0],roof:row[1]/10,guess:row[2],base:todayHeight(x,y)});
  }
  grid=[...cells.values()];
 }
 function build(cell,near){
  const positions=[],colors=[];
  function tri(a,b,c,rgb,f=1){
   for(const p of [a,b,c]){
    positions.push(p.x,p.y,p.z);
    colors.push(...rgb.map(v=>Math.round(v*f)),255);
   }
  }
  for(const {pts,id,roof,guess,base} of cell.rows){
   if(guess&&!inferred)continue;
   const xy=pts.map(([x,y])=>new C.Cartesian2((x-pts[0][0])*63000,(y-pts[0][1])*111300));
   const indices=C.PolygonPipeline.triangulate(xy);
   const h=Math.max(base,...pts.map(p=>todayHeight(...p)))+roof;
   const top=pts.map(p=>V.fromDegrees(...p,h)),bottom=pts.map(p=>V.fromDegrees(...p,Math.min(base,todayHeight(...p))-1.3));
   const wall=[[223,211,183],[207,201,187],[221,201,161],[213,180,147]][id%4];
   const tile=[[125,73,55],[92,93,91],[143,94,69],[90,99,106],[124,113,102]][id%5];
   const n=pts.length;
   const ccw=xy.reduce((sum,p,i)=>sum+p.x*xy[(i+1)%n].y-p.y*xy[(i+1)%n].x,0)>0;
   for(let i=0;i<n;i++){
    const j=(i+1)%n,shade=.72+.26*Math.abs(Math.sin(Math.atan2(xy[j].y-xy[i].y,xy[j].x-xy[i].x)+.5));
    tri(bottom[i],bottom[j],top[i],wall,shade);tri(top[i],bottom[j],top[j],wall,shade);
    if(near){
     const u=xy[j].x-xy[i].x,v=xy[j].y-xy[i].y,len=Math.hypot(u,v);
     if(len<3.2)continue;
     const offset=(ccw?1:-1)*.075/len;
     const point=(t,z)=>V.fromDegrees(pts[i][0]+(t*u+v*offset)/63000,pts[i][1]+(t*v-u*offset)/111300,h-z);
     const cols=Math.min(18,Math.floor(len/3.1)),levels=Math.min(12,Math.max(1,Math.round((roof-.6)/3)));
     for(let k=0;k<cols;k++)for(let l=0;l<levels;l++){
      const t=(k+.5)/cols,z=.75+l*roof/levels,w=.65/len;
      const a=point(t-w,z),b=point(t+w,z),c=point(t+w,z+1.24),d=point(t-w,z+1.24);
      const glass=[72,95,103];
      tri(a,b,c,glass,shade);tri(a,c,d,glass,shade);
     }
    }
   }
   if(near&&n===4&&roof<9&&indices.length===6){
    const k=C.Cartesian2.distance(xy[0],xy[1])<C.Cartesian2.distance(xy[1],xy[2])?0:1;
    const [a,b,c,d]=[0,1,2,3].map(i=>top[(i+k)%4]);
    const pitch=Math.min(3,V.distance(a,b)*.24);
    function ridge(p,q){const mid=V.midpoint(p,q,new V());return V.add(mid,V.multiplyByScalar(V.normalize(mid,new V()),pitch,new V()),mid)}
    const e=ridge(a,b),f=ridge(c,d);
    tri(a,b,e,wall,.85);tri(c,d,f,wall,.85);
    tri(b,c,e,tile);tri(c,f,e,tile);tri(a,d,e,tile,.73);tri(d,f,e,tile,.73);
   }else for(let i=0;i<indices.length;i+=3)tri(top[indices[i]],top[indices[i+1]],top[indices[i+2]],tile);
  }
  if(!positions.length)return null;
  const geometry=new C.Geometry({attributes:{
   position:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.DOUBLE,componentsPerAttribute:3,values:new Float64Array(positions)}),
   color:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.UNSIGNED_BYTE,componentsPerAttribute:4,normalize:true,values:new Uint8Array(colors)})
  },primitiveType:C.PrimitiveType.TRIANGLES,boundingSphere:C.BoundingSphere.fromVertices(positions)});
  return viewer.scene.primitives.add(new C.Primitive({geometryInstances:new C.GeometryInstance({geometry}),
   appearance:new C.PerInstanceColorAppearance({flat:true,translucent:false,closed:false}),asynchronous:false,allowPicking:false,compressVertices:false}));
 }
 function clear(cell){
  if(cell.primitive)viewer.scene.primitives.remove(cell.primitive);
  cell.primitive=null;cell.lod=0;
 }
 let streetModel,streetLoading=false;
 function streetLayer(eye){
  const show=$('streets').checked&&!(historicTownRequested()||estatePast())&&V.distance(eye,town.origin)<4400;
  if(streetModel){streetModel.show=show;return}
  if(!show||streetLoading)return;
  streetLoading=true;
  const fail=error=>{
   console.error(error);
   if(streetModel)viewer.scene.primitives.remove(streetModel);
   streetModel=null;streetLoading=false;$('streets').checked=false;
   showStatus('Gatvių įkelti nepavyko. Sluoksnį galite įjungti iš naujo.',4500);
  };
  C.Model.fromGltfAsync({url:'gatves.glb?v=kelme14',modelMatrix:town.anchor,forwardAxis:C.Axis.X,upAxis:C.Axis.Y,allowPicking:false,shadows:C.ShadowMode.RECEIVE_ONLY,lightColor:new V(2.07,2.04,2.01)}).then(m=>{
   m.errorEvent.addEventListener(fail);m.show=!historicTownRequested()&&$('streets').checked;streetModel=viewer.scene.primitives.add(m);viewer.scene.requestRender();
  }).catch(fail);
 }
 function refresh(){
  const eye=viewer.camera.positionWC,queue=[];
  streetLayer(eye);
  if(!historicTownRequested()&&enabled)requestHouses();
  for(const cell of grid){
   const d=V.distance(eye,cell.center);
   const lod=(historicTownRequested()||estatePast())||!enabled||d>4200?0:d<850?2:1;
   if(lod===cell.lod)continue;
   if(!lod)clear(cell);else queue.push({cell,d,lod});
  }
  queue.sort((a,b)=>a.d-b.d);
  for(const {cell,lod} of queue.slice(0,5)){
   clear(cell);cell.lod=lod;cell.primitive=build(cell,lod===2);
  }
  if(queue.length>5)viewer.scene.requestRender();
  // Prioritize the selected object and nearby buildings inside the camera frustum.
  const camera=viewer.camera,frustum=camera.frustum.computeCullingVolume(eye,camera.directionWC,camera.upWC);
  const upcoming=[];
  const closeUp=site?.origin&&paired[site.key]?.offset&&V.distance(eye,site.origin)<395;
  let pending=sites.filter(s=>s.loading).length;
  for(const s of sites){
   const d=V.distance(eye,s.origin),show=(!(historicTownRequested()||estatePast())||s.key==='evangeliku')&&((pastRequested&&s.key==='evangeliku')||d<(active==='reljefas'?2800:s.key==='ansamblis'?2400:1600));
   if(show&&!s.model&&!s.loading&&!s.failed){
    const visible=frustum.computeVisibility(s.bounds)!==C.Intersect.OUTSIDE;
    if(s===site||pastRequested||d<350||visible)upcoming.push({s,d:s===site?-1:d});
   }
   if(s.model)s.model.show=show;
   if(s.separateYard){
    if(show&&!pastRequested&&!s.yard)loadModernYard(s);
    if(s.yard)s.yard.show=show&&!pastRequested;
   }
   if(s.marker)s.marker.show=!closeUp&&site!==town&&active!=='parkas-tvenkiniai'&&!(historicTownRequested()||estatePast())&&active!=='reljefas'&&$('comparison').hidden;
  }
  upcoming.sort((a,b)=>a.d-b.d);
  for(const {s} of upcoming){
   if(s!==site&&pending>=3)break;
   loadSite(s,true);pending++;
  }
 }
 function start(){
  for(const s of sites)s.bounds=new C.BoundingSphere(s.origin,s===town?740:isManor(s)?400:s.key==='ligonine'?182:155);
  const scene=viewer.scene;
  scene.preUpdate.addEventListener(refresh);
  $('streets').onchange=()=>scene.requestRender();
  $('houses').onchange=e=>{enabled=e.target.checked;scene.requestRender()};
  $('likely').onchange=e=>{inferred=e.target.checked;grid.forEach(clear);scene.requestRender()};
 }
 let houseRequested=false;
 function requestHouses(){
  if(houseRequested)return;
  houseRequested=true;
  data('namai').then(bytes=>{
   group(JSON.parse(new TextDecoder().decode(bytes)));
   viewer.creditDisplay.addStaticCredit(new C.Credit('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',true));
   viewer.scene.requestRender();
  }).catch(e=>{console.error(e);$('houseStatus').textContent='Namų duomenų įkelti nepavyko.'});
 }
 return {terrain,start,height,epoch};
})();
