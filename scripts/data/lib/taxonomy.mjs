// Render refreshed classifications back into the typed files. Normal readers never write files.
import { mkdirSync,writeFileSync } from 'node:fs';
import {toCsv} from './csv.mjs';
import { format, resolveConfig } from 'prettier';

const types={countries:'Place',groups:'LabourGroup',occupations:'Work',sectors:'Sector',cohorts:'People',isco08:'Isco',isic4:'Isic',spending_kinds:'Purchase'};
function typed(name,field,value){
  if(field==='share'||field==='sort'||(field==='level'&&name==='occupations')){
    if(value===''||!Number.isFinite(Number(value))){throw new Error('Invalid '+name+' '+field);}
    return Number(value);
  }
  if(field==='big_own'){
    if(value!=='1'&&value!=='0'){throw new Error('Invalid big_own flag');}
    return value==='1';
  }
  if(['isco08','isic4','isic4_sections','occupations'].includes(field)){return value.split(';');}
  if(field==='coicop'){return value.split(' ');}
  return value;
}

export async function listSource(name,rows){
  if(!Object.hasOwn(types,name)||!rows.length){throw new Error('Missing list or empty classification '+name);}
  const shaped=rows.map(row=>Object.fromEntries(Object.entries(row).map(([field,value])=>[field,typed(name,field,value)])));
  const file='model/kit/taxonomy/'+name+'.ts';
  const text="import type {"+types[name]+"} from './types.ts';\n\nexport const "+name+'='+JSON.stringify(shaped)+' as const satisfies readonly '+types[name]+'[];\n';
  return format(text,{...await resolveConfig(file),filepath:file});
}

export async function writeList(name,rows){
  const text=await listSource(name,rows);
  writeFileSync('model/kit/taxonomy/'+name+'.ts',text);
  if(name==='occupations'){
    // Downloaded directly from the public tree. Only the typed list is ever read as input.
    writeOccupations(rows);
  }
}

export function writeOccupations(rows){
  mkdirSync('data/taxonomy',{recursive:true});
  writeFileSync('data/taxonomy/occupations.csv',toCsv(Object.keys(rows[0]),rows));
}
