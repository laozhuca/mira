// Rooms and outfits are kept on disk (the browser's Cache Storage), so that only the ones in use need
// to be in memory. A new version (?v=) of a file replaces the old one. Where a browser offers no such
// storage, or it is full, files simply come from the network.
const NAME='mira-agent-files',busy=new Map();
const open=async()=>{try{return await globalThis.caches?.open(NAME)}catch{return null}};
async function get(url){
 const r=await fetch(url);if(!r.ok)throw Error('Download '+r.status+' '+url);return r;
}
// Download a file straight to disk, unless it is there already.
export function save(url){
 if(!busy.has(url))busy.set(url,(async()=>{
  const disk=await open();if(!disk)return false;
  if(await disk.match(url))return true;
  const response=await get(url);
  try{await disk.put(url,response)}catch{return false}
  const {pathname}=new URL(url);
  for(const old of await disk.keys())if(old.url!==url&&new URL(old.url).pathname===pathname)await disk.delete(old);
  return true;
 })().finally(()=>busy.delete(url)));
 return busy.get(url);
}
const kept=async url=>{try{return await (await open())?.match(url)}catch{return null}};
export async function load(url){return (await save(url)&&await kept(url))||get(url)}
// From disk if it is there, or else straight from the network: for what the visitor is waiting for. save() it later.
export async function quick(url){return await kept(url)||get(url)}
