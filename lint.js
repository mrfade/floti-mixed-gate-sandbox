// Lint stand-in: every file in checks/ exports a function. A machine-local marker ~/.e2e-markers/LINT_RED_<sha> fails
// it for that one head sha only, on the machine that has the marker (Floti's agent), never on the forge runners.
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
let sha = '';
try { sha = cp.execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim(); } catch { /* not a git checkout */ }
if (sha && fs.existsSync(path.join(os.homedir(), '.e2e-markers', `LINT_RED_${sha}`))) {
  console.error(`lint: local red marker for ${sha}`);
  process.exit(1);
}
const dir = path.join(__dirname, 'checks');
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
  if (typeof require(path.join(dir, f)) !== 'function') throw new Error(`lint: ${f} exports no function`);
}
console.log('lint ok', sha.slice(0, 7));
