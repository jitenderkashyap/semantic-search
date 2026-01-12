<template>

  <UAlert class="mt-2" :color="(elData?.running && elData?.versionValid) ? 'primary' : 'error'" variant="subtle"
    title="Elastic Search Status" :description="elPending ? 'loading' : elData?.message" icon="i-lucide-terminal" ,
    orientation="horizontal" :actions="[
      {
        label: 'Refresh',
        onClick: refreshElastic
      },
      {
        label: 'Docs',
        color: 'neutral',
        variant: 'subtle',
        onClick: elasticDocs
      }
    ]" />
  <UAlert class="mt-2" :color="ssData?.running ? 'primary' : 'error'" variant="subtle" title="Semantic Search Status"
    :description="ssPending ? 'loading' : ssData?.message" icon="i-lucide-terminal" , orientation="horizontal" :actions="[
      {
        label: 'Refresh',
        onClick: refreshSemanticSearch
      },
      {
        label: 'Docs',
        color: 'neutral',
        variant: 'subtle',
        onClick: semanticSearchDocs
      }
    ]" />
  <CsvUploader />
  <Indices />

</template>

<script setup>
const { data: elData, pending: elPending, refresh: elRefresh, error: elError } = await useFetch('/api/check-elastic-search')
const { data: ssData, pending: ssPending, refresh: ssRefresh, error: ssError } = await useFetch('/api/check-semantic-search')

function refreshElastic() {
  elRefresh();
}
function refreshSemanticSearch() {
  ssRefresh();
}
function elasticDocs() {
  navigateTo('/elastic-search-docs')
}
function semanticSearchDocs() {
  navigateTo('/semantic-search-docs')
}
</script>