<template>
  <div class="container">
    <h1>🔍 Semantic Search For {{ slug }}</h1>

    <form @submit.prevent="search">
      <UInput
        size="xl"
        v-model="query"
        type="text"
        placeholder="Type your search..."
        class="search-input"
      />
      <UButton size="xl" color="primary" :disabled="loading">Search</UButton>
    </form>

    <p v-if="loading">Searching...</p>

    <div v-if="results.length">
      <h3>Results</h3>
      <ul>
        <li v-for="item in results" :key="item.id">
          <strong>{{ item.text }}</strong>
          <br />
          <small>Score: {{ item.score.toFixed(4) }}</small>
        </li>
      </ul>
    </div>

    <p v-if="!loading && searched && !results.length">
      No results found
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const slug = route.params.slug;

const query = ref('');
const results = ref([]);
const loading = ref(false);
const searched = ref(false);

const search = async () => {
  if (!query.value) return;

  loading.value = true;
  searched.value = true;

  try {
    const res = await $fetch('/api/search', {
      method: 'POST',
      body: { query: query.value , indexName:slug }
    });

    results.value = res.hits;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: 40px auto;
  font-family: Arial, sans-serif;
}

.search-input {
  width: 70%;
  padding: 10px;
  margin-right: 10px;
}

button {
  padding: 10px 15px;
}

ul {
  margin-top: 20px;
}

li {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}
</style>
