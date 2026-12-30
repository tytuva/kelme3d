const fs=require('fs'),parse=require('osm-pbf-parser'),nodes=new Map,ways=new Map,houses=[],boundaries=[]
const stream=fs.createReadStream('lt.pbf').pipe(parse())
stream.on('data',batch=>{for(let obj of batch){
if(obj.type==='node'){if(obj.lon>22.29&&obj.lon<23.55&&obj.lat>55.32&&obj.lat<55.98)nodes.set(obj.id,[obj.lon,obj.lat]);continue}
if(obj.type==='way'){
if(!nodes.has(obj.refs[0]))continue
const t=obj.tags||{}
if(t.boundary||!t.building&&obj.refs.length>1&&obj.refs[0]!==obj.refs.at(-1))ways.set(obj.id,obj.refs)
if(!/^(house|residential|apartments|detached|semidetached_house|terrace|bungalow|farm|cabin|dormitory|yes)$/.test(t.building))continue
const p=obj.refs.map(k=>nodes.get(k));if(p.every(Boolean)&&p.length>=4&&obj.refs[0]===obj.refs.at(-1))houses.push([obj.id,t,p])
}else if(obj.type==='relation'&&obj.tags?.boundary==='administrative'&&/Kelmės rajono/.test(obj.tags.name)){console.log(obj.id,obj.tags.name);boundaries.push(obj.members.filter(m=>m.role==='outer').map(m=>ways.get(m.id)?.map(k=>nodes.get(k))))}
}})
stream.on('end',()=>{console.log(nodes.size,houses.length,boundaries.map(b=>[b.length,b.filter(Boolean).length]));fs.writeFileSync('raw.json',JSON.stringify({houses,boundaries}))})
