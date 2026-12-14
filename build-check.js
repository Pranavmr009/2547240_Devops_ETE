// "Build" step for a plain Node.js app: syntax-check every source file and make sure modules load.
const { execFileSync } = require('child_process');
const files = ['src/app.js', 'src/store.js', 'src/server.js', 'jobs/seed.js', 'jobs/cleanup.js'];
for (const f of files) execFileSync(process.execPath, ['--check', f], { stdio: 'inherit' });
require('./src/app');
require('./src/store');
console.log(`build OK: ${files.length} files checked`);
