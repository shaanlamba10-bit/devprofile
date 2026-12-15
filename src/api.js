const cache = new Map();
async function get(path) {
 const hit=cache.get(path);
 if(hit && Date.now()-hit.time<600000) return hit.data;
 const r=await fetch('https://api.github.com'+path);
 if(!r.ok) throw new Error(r.status===404?'User not found':r.status===403||r.status===429?'API rate limit or access restriction':'GitHub request failed');
 const data=await r.json(); cache.set(path,{time:Date.now(),data}); return data;
}
export async function analyze(name) {
 const path='/users/'+encodeURIComponent(name);
 const profile=await get(path);
 const repos=[];
 for(let page=1;;page++){const batch=await get(path+'/repos?per_page=100&page='+page);repos.push(...batch);if(batch.length<100)break;}
 return {profile,repos};
}