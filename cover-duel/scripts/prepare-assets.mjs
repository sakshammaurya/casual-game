import {mkdir,copyFile} from 'node:fs/promises';
await mkdir(new URL('../public/assets/',import.meta.url),{recursive:true});
for(const name of ['soldier.glb','ATTRIBUTION.md']) await copyFile(new URL('../assets/'+name,import.meta.url),new URL('../public/assets/'+name,import.meta.url));
