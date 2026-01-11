export default defineEventHandler(async (event) => {
  const ELASTIC_URL = 'http://localhost:9200'

  try {
    const response = await fetch(ELASTIC_URL)

    if (!response.ok) {
      return {
        running: false,
        message: `Elasticsearch responded with status ${response.status}`
      }
    }

    const data = await response.json()

    const versionString = data?.version?.number
    if (!versionString) {
      return {
        running: false,
        message: 'Unable to determine Elasticsearch version'
      }
    }

    // Compare versions (e.g. "9.1.0")
    const isVersionGreaterThan9 = compareVersions(versionString, '9.0.0') > 0

    return {
      running: true,
      version: versionString,
      versionValid: isVersionGreaterThan9,
      message: isVersionGreaterThan9
        ? 'Elasticsearch is running and version is greater than 9.0.0'
        : 'Elasticsearch is running but version is NOT greater than 9.0.0'
    }
  } catch (error) {
    return {
      running: false,
      message: 'Elasticsearch is not reachable',
      details: error.message
    }
  }
})

/**
 * Compares two semantic versions
 * @returns 1 if v1 > v2, -1 if v1 < v2, 0 if equal
 */
function compareVersions(v1, v2) {
  const a = v1.split('.').map(Number)
  const b = v2.split('.').map(Number)

  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const diff = (a[i] || 0) - (b[i] || 0)
    if (diff !== 0) return diff > 0 ? 1 : -1
  }
  return 0
}
