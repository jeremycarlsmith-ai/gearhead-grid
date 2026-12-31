import { buildCatalog, verifyEntry } from '../../engine/catalog';
const entries=buildCatalog(1,20261231);
if(entries.length!==6||new Set(entries.map(e=>e.id)).size!==6)throw new Error('Incomplete catalog');
for(const e of entries)verifyEntry(e);
let rejected=false;
try{verifyEntry({...entries[0],score:entries[0].score+1});}catch{rejected=true;}
if(!rejected)throw new Error('Incorrect score accepted');
console.log('Catalog smoke test passed');
