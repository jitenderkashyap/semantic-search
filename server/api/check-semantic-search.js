export default defineEventHandler(async () => {
  const SEMANTIC_SEARCH_URL = 'http://localhost:8000/health'

  try {
    const response = await fetch(SEMANTIC_SEARCH_URL)

    if (!response.ok) {
      return {
        running: false,
        message: `Semantic Search responded with status ${response.status}`
      }
    }

    return {
      running: true,
      message: 'Semantic Search service is running'
    }
  } catch (error) {
    return {
      running: false,
      message: 'Semantic Search service is not reachable',
      details: error.message
    }
  }
})
