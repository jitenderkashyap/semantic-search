// Use the direct path to the minified distribution file
import Papa from 'papaparse/papaparse.min.js';

export default defineEventHandler(async (event) => {
  try {
    /* ------------------ READ FORM DATA ------------------ */
    const formData = await readMultipartFormData(event);
    const fileItem = formData?.find((i) => i.name === 'file');

    const title = formData.find(p => p.name === 'title')?.data?.toString();
    const indexName =formData.find(p => p.name === 'setName')?.data?.toString();

    if (!fileItem) {
      throw createError({ statusCode: 400, statusMessage: 'No file uploaded' });
    }

    const ES_HOST = 'http://localhost:9200';

    /* ------------------ DELETE INDEX IF EXISTS ------------------ */
    let indexExists = false;
    try {
      await $fetch(`${ES_HOST}/${indexName}`, { method: 'HEAD' });
      indexExists = true;
    } catch (e) { }

    if (indexExists) {
      await $fetch(`${ES_HOST}/${indexName}`, { method: 'DELETE' });
    }

    /* ------------------ CREATE INDEX ------------------ */
    const indexConfig = {
      mappings: {
        properties: {
          text: { type: 'text' },
          text_vector: {
            type: 'dense_vector',
            dims: 768,
            index: true,
            similarity: 'cosine'
          }
        }
      }
    };

    await $fetch(`${ES_HOST}/${indexName}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: indexConfig
    });

    /* ------------------ PARSE CSV ------------------ */
    const csvString = fileItem.data.toString('utf-8');

    const { data: records } = Papa.parse(csvString, {
      header: true,
      skipEmptyLines: true
    });

    /* ------------------ BATCH PROCESSING ------------------ */
    const BATCH_SIZE = 100;
    let totalProcessed = 0;

    for (let i = 0; i < records.length; i += BATCH_SIZE) {
      const batch = records.slice(i, i + BATCH_SIZE);

      const embeddings = await processMyBatch(batch, title);

      if (!embeddings?.length) continue;

      await bulkInsertVectors(
        indexName,
        extractColumn(batch, title),
        embeddings
      );

      totalProcessed += batch.length;
    }

    return { success: true, totalRows: totalProcessed };

  } catch (error) {
    return createError({
      statusCode: 500,
      statusMessage: error.message
    });
  }
});

/* ================== HELPERS ================== */

async function processMyBatch(batch, title) {
  const sentences = extractColumn(batch, title);

  if (!sentences.length) return [];

  const response = await $fetch('http://127.0.0.1:8000/embed', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: { sentences }
  });

  // ✅ IMPORTANT: return embeddings
  return response.embeddings;
}

function extractColumn(data, title) {
  return data
    .map(row => row[title])
    .filter(Boolean)
    .map(String);
}

async function bulkInsertVectors(indexName, texts, embeddings) {
  const bulkBody = buildBulkPayload(indexName, texts, embeddings);

  const response = await $fetch('http://localhost:9200/_bulk', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-ndjson' },
    body: bulkBody
  });

  if (response.errors) {
    console.error('Bulk insert errors:', response.items);
  }

  return response;
}

function buildBulkPayload(indexName, texts, embeddings) {
  let body = '';

  texts.forEach((text, i) => {
    body += JSON.stringify({
      index: { _index: indexName }
    }) + '\n';

    body += JSON.stringify({
      text,
      text_vector: embeddings[i]
    }) + '\n';
  });

  return body;
}
