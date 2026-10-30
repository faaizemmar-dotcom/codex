'use strict';
// Project-scoped portable copies. Refuse to overwrite files not owned by the previous manifest.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname,'..');
const manifestPath = path.join(__dirname,'native-manifest.json');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
function synchronize(check = false) {
  const previous = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath,'utf8')) : {files:{}};
  const files = {}, writes = [];
  const source = path.join(root,'skills');
  for (const entry of fs.readdirSync(source,{withFileTypes:true}).filter(e=>e.isDirectory())) {
    const canonical = fs.readFileSync(path.join(source,entry.name,'SKILL.md'));
    for (const host of ['.agents','.claude']) {
      const relative = `${host}/skills/${entry.name}/SKILL.md`;
      const destination = path.join(root,relative);
      const digest = hash(canonical);
      files[relative] = digest;
      if (fs.existsSync(destination)) {
        const existing = hash(fs.readFileSync(destination));
        if (existing === digest) continue;
        if (existing !== previous.files[relative]) throw Error(`Unmanaged/edited destination: ${relative}`);
      }
      if (check) throw Error(`Native skill out of sync: ${relative}`);
      writes.push({destination,canonical});
    }
  }
  for (const relative of Object.keys(previous.files)) if (!files[relative]) throw Error(`Removed source requires deliberate migration: ${relative}`);
  // Validate every target before changing any target; never delete unrelated packages.
  for (const {destination,canonical} of writes) {
    fs.mkdirSync(path.dirname(destination),{recursive:true}); fs.writeFileSync(destination,canonical);
  }
  if (check) {
    if (JSON.stringify(files) !== JSON.stringify(previous.files)) throw Error('Native manifest differs');
  } else fs.writeFileSync(manifestPath,JSON.stringify({version:1,files},null,2)+'\n');
  return {packages:Object.keys(files).length,changed:writes.length};
}
if (require.main === module) {
  try { console.log(JSON.stringify(synchronize(process.argv.includes('--check')))); }
  catch(error) { console.error(error.message); process.exitCode=1; }
}
module.exports={synchronize};
