const { createApp } = require('./app');
const { createStore } = require('./store');

const port = Number(process.env.PORT || 3000);

async function main() {
  const store = createStore();
  await store.init();
  createApp(store).listen(port, () => {
    console.log(`Cats vs Dogs v${process.env.APP_VERSION || 'dev'} listening on :${port} (store=${store.kind})`);
  });
}

main().catch((err) => {
  console.error('startup failed:', err.message);
  process.exit(1);
});
