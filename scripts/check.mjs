import {readdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
async function scripts(directory) {
  const entries=await readdir(directory,{withFileTypes:true});
  return (await Promise.all(entries.map(entry=>entry.isDirectory()?scripts(`${directory}/${entry.name}`):/\.(m?js)$/.test(entry.name)?[`${directory}/${entry.name}`]:[]))).flat();
}
const files=[...await scripts('dist'),...await scripts('src'),...await scripts('scripts')];
for(const file of files){const result=spawnSync(process.execPath,['--check',file],{stdio:'inherit'});if(result.status!==0)process.exit(result.status||1);}
console.log(`Syntax checked ${files.length} JavaScript files.`);
