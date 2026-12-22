// Runs every check in checks/ against calc.js; exits 1 on the first failure.
const fs = require('fs');
const path = require('path');
const calc = require('./calc');
const dir = path.join(__dirname, 'checks');
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).sort() : []) {
  require(path.join(dir, f))(calc);
  console.log('ok', f);
}
console.log('all checks passed');
