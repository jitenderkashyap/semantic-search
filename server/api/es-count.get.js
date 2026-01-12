export default defineEventHandler(async (event) => {
    const query = getQuery(event);
    const index = query.index;

    if (!index) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Index name is required',
        });
    }

    const ES_HOST = 'http://localhost:9200';

    const esUrl = `${ES_HOST}/${index}/_count`;

    try {
        const res = await fetch(esUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!res.ok) {
            throw new Error('Failed to fetch count');
        }

        const data = await res.json();

        return {
            count: data.count,
        };
    } catch (err) {
        throw createError({
            statusCode: 500,
            statusMessage: 'Elasticsearch count failed',
        });
    }
});
