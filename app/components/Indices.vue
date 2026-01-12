<script setup>
import { ref } from 'vue'
import { useFetch, useRouter } from '#app'

const router = useRouter()
const { data, pending, error, refresh } = await useFetch('/api/all-index')

// For delete state
const deleting = ref(null)

// Random border color generator
const colors = ['border-red-400', 'border-green-400', 'border-blue-400', 'border-yellow-400', 'border-purple-400', 'border-pink-400']

const deleteIndex = async (indexName) => {
  if (!confirm(`Are you sure you want to delete "${indexName}"?`)) return

  try {
    deleting.value = indexName
    await $fetch(`/api/delete-index/${indexName}`, {
      method: 'DELETE'
    })
    alert(`Index "${indexName}" deleted successfully!`)
    refresh()
  } catch (err) {
    console.error(err)
    alert(`Failed to delete index "${indexName}"`)
  } finally {
    deleting.value = null
  }
}
</script>

<template>
  <div class="mb-2 pb-3">
    <h1 class="text-3xl font-bold my-3 text-gray-800">Your DataSet</h1>

    <!-- Loading -->
    <div v-if="pending" class="text-center py-10 text-gray-500">
      Loading...
    </div>

    <!-- Error -->
    <UAlert v-else-if="error" color="red" variant="soft" title="Failed to load indices" />

    <!-- Grid -->
    <div v-else class="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
      <div
        v-for="index in data"
        :key="index.name"
        @click="router.push('/search/' + index.name)"
        class="relative cursor-pointer rounded-xl shadow hover:shadow-lg transition p-4 flex items-center justify-between border-4"
        :class="colors[Math.floor(Math.random() * colors.length)]"
      >
        <!-- Index Info -->
        <div>
          <h2 class="text-lg font-semibold truncate text-gray-900">{{ index.name }}</h2>
          <p class="text-sm text-gray-500">{{ index.docsCount.toLocaleString() }} docs</p>
        </div>

        <!-- Delete Button -->
        <button
          @click.stop="deleteIndex(index.name)" 
          :disabled="deleting === index.name"
          class="ml-4 text-red-500 hover:text-red-700 transition"
          title="Delete index"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none"
               viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round"
                  d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <!-- Spinner while deleting -->
        <div v-if="deleting === index.name" class="absolute inset-0 bg-white bg-opacity-70 flex items-center justify-center rounded-xl">
          <div class="loader border-4 border-gray-300 border-t-gray-500 rounded-full w-6 h-6 animate-spin"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.loader {
  border-top-color: #3498db;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
