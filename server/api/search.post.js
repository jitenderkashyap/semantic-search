export default defineEventHandler(async (event) => {
  try {
    const { query,indexName } = await readBody(event);

    if (!query) {
      throw createError({ statusCode: 400, statusMessage: 'Query is required' });
    }

    /* ---------- 1. GET EMBEDDING ---------- */
    const embedResponse = await $fetch('http://127.0.0.1:8000/embed', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { sentences: [query] }
    });

    const queryVector = embedResponse.embeddings[0];

    /* ---------- 2. KNN SEARCH ---------- */
    const esResponse = await $fetch(
      `http://localhost:9200/${indexName}/_search`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: {
          knn: {
            field: 'text_vector',
            query_vector: queryVector,
            k: 5,
            num_candidates: 100
          }
        }
      }
    );

    return {
      hits: esResponse.hits.hits.map(hit => ({
        id: hit._id,
        score: hit._score,
        ...hit._source
      }))
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message
    });
  }
});
