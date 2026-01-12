export default defineEventHandler(async () => {
  const ES_HOST = 'http://localhost:9200';

  const indices = await $fetch(`${ES_HOST}/_cat/indices`, {
    query: { format: 'json' }
  });

  return indices.map((i) => ({
    name: i.index,
    docsCount: Number(i['docs.count']),
    docsDeleted: Number(i['docs.deleted']),
    storeSize: i['store.size'],
    health: i.health,
    status: i.status
  }));
});
