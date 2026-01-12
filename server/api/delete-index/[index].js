import { defineEventHandler, getQuery, readBody } from 'h3'

export default defineEventHandler(async (event) => {
  const { index } = event.context.params

  if (!index) {
    return { error: 'Index name is required' }
  }

  try {
    const ES_HOST = 'http://localhost:9200'

    // Delete the index using fetch (no library)
    const res = await fetch(`${ES_HOST}/${encodeURIComponent(index)}`, {
      method: 'DELETE'
    })

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}))
      return { error: 'Failed to delete index', details: errData }
    }

    return { success: true, index }
  } catch (err) {
    console.error(err)
    return { error: 'Internal server error', details: err.message }
  }
})
