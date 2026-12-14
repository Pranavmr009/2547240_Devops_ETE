// Scheduled maintenance: remove vote records older than RETENTION_MINUTES.
const base = process.env.APP_URL || 'http://localhost:3000';
const minutes = Number(process.env.RETENTION_MINUTES || 60);

(async () => {
  console.log(`[cleanup] ${new Date().toISOString()} removing votes older than ${minutes} min`);
  const r = await fetch(`${base}/admin/cleanup?olderThanMinutes=${minutes}`, { method: 'POST' });
  if (!r.ok) throw new Error(`cleanup failed: ${r.status}`);
  const body = await r.json();
  console.log(`[cleanup] removed ${body.removed} old vote records`);
})().catch((e) => {
  console.error('[cleanup] failed:', e.message);
  process.exit(1);
});
