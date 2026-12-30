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
  if(distance<152)return town.base;
  for(const s of sites){
   if(s===town)continue;
   if(Math.abs(x-s.lon)>.008||Math.abs(y-s.lat)>.004)continue;
   const d=Math.hypot((x-s.lon)*63000,(y-s.lat)*111300);
   if(d<s.pad+55){
    const t=Math.max(0,(d-s.pad)/55);
    h=s.base+(h-s.base)*t*t*(3-2*t);break;
   }
  }
  return distance<196?town.base+(h-town.base)*(distance-152)/44:h;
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
   viewer.terrainProvider=new C.CustomHeightmapTerrainProvider({width:n,height:n,tilingScheme,
    credit:new C.Credit('Copernicus DEM GLO-30'),
    callback(x,y,level){
     const result=new Float32Array(n*n);
     const span=180/2**level,w=x*span-180,north=90-y*span;
     if(w>23.4||w+span<22.4||north<55.44||north-span>55.94)return result;
     for(let j=0;j<n;j++)for(let i=0;i<n;i++)
      result[j*n+i]=height(w+i*span/(n-1),north-j*span/(n-1));
     return result;
    }});
  }catch(e){dem=null;console.error(e);$('demStatus').textContent='Reljefo įkelti nepavyko. Rodomas lygus paviršius.'}
 }
 // OSM coordinates are stored as millionths of a degree relative to 22°E, 55°N.
 function group(rows){
  const cells=new Map();
  for(const row of rows){
   const pts=[];
   for(let i=3;i<row.length;i+=2)pts.push([22+row[i]/1e6,55+row[i+1]/1e6]);
   const x=pts.reduce((a,p)=>a+p[0],0)/pts.length,y=pts.reduce((a,p)=>a+p[1],0)/pts.length;
   if(sites.some(s=>Math.hypot((x-s.lon)*63000,(y-s.lat)*111300)<({centras:132,ansamblis:95,kelme:74,parkas:182,rumai:45,vartai:26,svirnas:31,bokstas:15,malunas:23}[s.key]||45)))continue;
   const a=Math.floor(x*150),b=Math.floor(y*260),key=a+':'+b;
   if(!cells.has(key))cells.set(key,{center:V.fromDegrees((a+.5)/150,(b+.5)/260,raw(x,y)),rows:[]});
   cells.get(key).rows.push({pts,id:row[0],roof:row[1]/10,guess:row[2],base:height(x,y)});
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
   const h=Math.max(base,...pts.map(p=>height(...p)))+roof;
   const top=pts.map(p=>V.fromDegrees(...p,h)),bottom=pts.map(p=>V.fromDegrees(...p,Math.min(base,height(...p))-1.3));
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
 function refresh(){
  const eye=viewer.camera.positionWC,queue=[];
  for(const cell of grid){
   const d=V.distance(eye,cell.center);
   const lod=estatePast()||!enabled||d>4200?0:d<850?2:1;
   if(lod===cell.lod)continue;
   if(!lod)clear(cell);else queue.push({cell,d,lod});
  }
  queue.sort((a,b)=>a.d-b.d);
  for(const {cell,lod} of queue.slice(0,5)){
   clear(cell);cell.lod=lod;cell.primitive=build(cell,lod===2);
  }
  if(queue.length>5)viewer.scene.requestRender();
  for(const s of sites){
   const d=V.distance(eye,s.origin),show=(!estatePast()||site===town&&s.key==='kelme')&&d<(active==='reljefas'?2800:s.key==='ansamblis'?2400:1600);
   if(show&&!s.model&&!s.loading&&!s.failed)loadSite(s,true);
   if(s.model)s.model.show=show;
   if(s.marker)s.marker.show=site!==town&&active!=='parkas-tvenkiniai'&&!estatePast()&&active!=='reljefas'&&$('comparison').hidden;
  }
 }
 function start(){
  const scene=viewer.scene;
  scene.preUpdate.addEventListener(refresh);
  $('houses').onchange=e=>{enabled=e.target.checked;scene.requestRender()};
  $('likely').onchange=e=>{inferred=e.target.checked;grid.forEach(clear);scene.requestRender()};
  data('namai').then(bytes=>{
   group(JSON.parse(new TextDecoder().decode(bytes)));
   viewer.creditDisplay.addStaticCredit(new C.Credit('© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',true));
   scene.requestRender();
  }).catch(e=>{console.error(e);$('houseStatus').textContent='Namų duomenų įkelti nepavyko.'});
 }
 return {terrain,start,height};
})();
