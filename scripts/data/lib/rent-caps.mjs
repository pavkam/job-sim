/** Each fifth uses the combined rent share (including owner-occupied housing) in its upper tenth. */
export function rentCaps(shares, iso3) {
  const limits = [2, 4, 6, 8, 10].map(d => shares.get(iso3 + 'd' + d));
  return limits.every(limit => Number.isFinite(limit) && limit >= 0 && limit <= 1)
    ? limits
    : undefined;
}

/** A read-only rerun must preserve every country, date, category and source. */
export function compareRent(previous, rebuilt) {
  const identity = p=>[p.iso3,p.indicator,p.category??''].join('/');
  const rows=new Map(previous.map(p=>[identity(p),p]));
  if(previous.length!==rows.size){throw new Error('Duplicate rent observation');}
  for(const p of rebuilt){
    const id=identity(p),old=rows.get(id);
    if(!old||[old.value,p.value].some(v=>v===undefined||v===null||String(v).trim()===''||!Number.isFinite(Number(v)))||Number(old.value)!==Number(p.value)||String(old.year)!==String(p.year)||old.source_id!==p.source_id){
      throw new Error('Rent observation changed '+id+' '+old?.value+' to '+p.value);
    }
    rows.delete(id);
  }
  if(rows.size){throw new Error('Rent observation missing '+rows.keys().next().value);}
  console.log(rebuilt.length+' rent observations verified');
}
