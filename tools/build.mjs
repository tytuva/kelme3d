import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
import {fromFile} from 'geotiff'
const save=(name,data)=>{const bytes=gzipSync(data,{level:9});fs.writeFileSync('data/'+name+'.gz',bytes);console.log(name,bytes.length)}
const tiles=[]
for(const x of [22,23]){
 const image=await (await fromFile(x+'.tif')).getImage()
 if(image.getWidth()!==2400||image.getHeight()!==3600)throw Error('Unexpected DEM grid')
 tiles.push((await image.readRasters())[0])
}
// 22.40–23.40 E, 55.94–55.44 N. Store horizontal differences in half metres.
const dem=new Int16Array(2401*1801)
for(let j=0;j<=1800;j++){
 let prev=0
 for(let i=0;i<=2400;i++){
  const x=i+960,y=j+216,t=tiles[+(x>=2400)],at=y*2400+x%2400
  const h=Math.round(t[at]*2)
  if(h<0||h>600)throw Error('Unexpected elevation '+h)
  dem[j*2401+i]=h-prev;prev=h
 }
}
save('reljefas',Buffer.from(dem.buffer))
const {houses,boundaries}=JSON.parse(fs.readFileSync('raw.json'))
const edges=boundaries[0].flatMap(line=>line.slice(1).map((b,i)=>[...line[i],...b]))
const rows=Array.from({length:1000},(_,i)=>edges.filter(([,a,,b])=>Math.min(a,b)<55+(i+1)/1000&&Math.max(a,b)>=55+i/1000))
function inside([x,y]){
 let hit=false
 for(const [a,b,c,d] of rows[Math.floor((y-55)*1000)]||[])if((b>y)!==(d>y)&&x<a+(c-a)*(y-b)/(d-b))hit=!hit
 return hit
}
const result=[]
for(const [id,t,p] of houses){
 if(!inside(p[0])||t.amenity||t.shop||t.industrial||t.office||t.tourism||t.man_made||t.leisure||t.religion||t.ruins)continue
 const area=Math.abs(p.slice(1).reduce((s,[x,y],i)=>s+(x-p[0][0])*(p[i][1]-p[0][1])-(y-p[0][1])*(p[i][0]-p[0][0]),0))*63000*111300/2
 const inferred=t.building==='yes'
 if(inferred&&(area<52||area>320||!t['addr:housenumber']&&!t['building:levels']&&area<84))continue
 if(area<15||area>5500)continue
 const levels=parseFloat(t['building:levels'])||(area>380?3:1)
 const height=parseFloat(t.height)||levels*3+0.6
 const coords=p.slice(0,-1).flatMap(([x,y])=>[Math.round((x-22)*1e6),Math.round((y-55)*1e6)])
 result.push([id,Math.min(440,Math.max(25,Math.round(height*10))),+inferred,...coords])
}
console.log(result.length,result.filter(p=>!p[2]).length)
save('namai',JSON.stringify(result))
