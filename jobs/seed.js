// One-time background task: seed initial votes into the running app.
const base = process.env.APP_URL || 'http://localhost:3000';
const cats = Number(process.env.SEED_CATS || 5);
const dogs = Number(process.env.SEED_DOGS || 3);

async function vote(animal, n) {
  for (let i = 0; i < n; i++) {
    const r = await fetch(`${base}/vote/${animal}`, { method: 'POST', headers: { accept: 'application/json' } });
    if (!r.ok) throw new Error(`vote ${animal} failed: ${r.status}`);
  }
}

(async () => {
  console.log(`[seed-job] seeding ${cats} cat and ${dogs} dog votes into ${base}`);
  await vote('cats', cats);
  await vote('dogs', dogs);
  const totals = await (await fetch(`${base}/api/votes`)).json();
  console.log(`[seed-job] done. current totals: cats=${totals.cats} dogs=${totals.dogs}`);
})().catch((e) => {
  console.error('[seed-job] failed:', e.message);
  process.exit(1);
});
