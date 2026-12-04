import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
export function inspect({pkg, lock, nodeVersion, trackedFiles, gitAvailable = true, manifestOnly = false}) {
  const checks = [];
  const add = (id, pass) => checks.push({id, status: pass ? 'PASS' : 'FAIL'});
  const sorted = obj => JSON.stringify(Object.entries(obj ?? {}).sort(([a],[b]) => a.localeCompare(b)));
  const root = lock.packages?.[''];
  add('NODE-24', /^v?24\./.test(nodeVersion));
  add('LOCK-V3', lock.lockfileVersion === 3 && !!root);
  add('LOCK-VERSION', pkg.version === lock.version && pkg.version === root?.version);
  for (const key of ['dependencies','devDependencies','optionalDependencies','peerDependencies','engines']) {
    add('LOCK-'+key, !!root && sorted(pkg[key]) === sorted(root[key]));
  }
  if (!manifestOnly) {
    add('GIT-AVAILABLE', gitAvailable);
    const env = trackedFiles.filter(path => /(^|\/)\.env(?:\.[^/]+)?$/.test(path) && !/(^|\/)\.env\.example$/.test(path));
    add('NO-TRACKED-ENV', gitAvailable && env.length === 0);
  }
  return checks;
}
export function run(root = process.cwd(), manifestOnly = false) {
  const pkg = JSON.parse(readFileSync(resolve(root,'package.json'),'utf8'));
  const lock = JSON.parse(readFileSync(resolve(root,'package-lock.json'),'utf8'));
  const git = manifestOnly ? {} : spawnSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'});
  const checks = inspect({pkg,lock,nodeVersion:process.version,trackedFiles:(git.stdout ?? '').split('\0').filter(Boolean),gitAvailable:git.status===0,manifestOnly});
  if (manifestOnly) console.log('NOT RUN Git index checks (build environment); verify exact candidate tree separately.');
  for (const c of checks) console.log(c.status+' '+c.id);
  return checks.every(c=>c.status==='PASS') ? 0 : 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { process.exitCode = run(process.cwd(),process.argv.includes('--manifest-only')); }
  catch { console.error('FAIL PREFLIGHT: required manifest or lockfile unavailable/invalid'); process.exitCode = 1; }
}
