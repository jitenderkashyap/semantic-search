<template>
  <UModal title="Create a new Search" :dismissible="false" class="mt-2">
    <UButton label="Create a new Search" size="xl" icon="i-lucide-plus" color="info" variant="subtle" />

    <template #body>
      <div class="p-1">
        <UInput type="file" size="xl" class="w-100" @change="getColumns" accept=".csv"
          :disabled="colsLoading || loading" />
      </div>
      <div class="p-1" v-if="columns.length > 0">
        <USelect class="w-100" size="xl" placeholder="Title Column in CSV File" :items="columns" v-model="title" :disabled="colsLoading || loading" />
      </div>
      <div class="p-1" v-if="columns.length > 0">
        <UInput class="w-100" size="xl" placeholder="Your Data Set Name" v-model="setName" :disabled="colsLoading || loading" />
      </div>
      <div class="p-1" v-if="columns.length > 0">
        <UButton size="xl" @click="uploadCsv" :disabled="!file || loading">
          {{ loading ? 'Processing...' : 'Upload CSV' }}
        </UButton>
      </div>
      <p v-if="message" :style="{ color: isError ? 'red' : 'green' }">
        {{ message }}
      </p>
      <p v-if="elMessage">
        {{  elMessage }}
      </p>
    </template>
  </UModal>

</template>

<script setup>
import { ref } from 'vue';

const file = ref(null);
const loading = ref(false);
const message = ref('');
const isError = ref(false);
const title = ref(null);
const columns = ref([]);
const colsLoading = ref(false);
const setName=ref(null);
const esCount = ref(0);
let countInterval = null;
const elMessage = ref('');

async function getColumns(event) {
  file.value = event.target.files[0];
  colsLoading.value = true;

  const formData = new FormData();
  formData.append('file', file.value);

  try {
    const response = await $fetch('/api/csv-columns', {
      method: 'POST',
      body: formData
    });
    columns.value = response.columns || [];
  } catch (err) {
    console.error(err);
    alert('Failed to read columns');
  } finally {
    colsLoading.value = false;
  }
}

const uploadCsv = async () => {
  if (!file.value || !title.value || !setName.value){
    message.value = 'Please Select File And Searchable Column And DataSet Name';
    isError.value = true;
    return;
  };

  let indexName=setName.value?.toString()
    .trim()
    .toLowerCase()
    // replace spaces & invalid chars with hyphen
    .replace(/[^a-z0-9-_]/g, '-')
    // collapse multiple hyphens
    .replace(/-+/g, '-')
    // remove leading/trailing hyphens
    .replace(/^-+|-+$/g, '');

  const formData = new FormData();
  formData.append('file', file.value);
  formData.append("title", title.value);
  formData.append("setName", indexName);
  loading.value = true;
  isError.value = false;
  message.value = 'Starting upload...';

   // 🔁 Start polling ES count every 2 seconds
  countInterval = setInterval(async () => {
    try {
      const res = await $fetch('/api/es-count', {
        query: { index: indexName },
      });
      esCount.value = res.count;
      elMessage.value = `Uploading... ${esCount.value} rows indexed`;
    } catch (e) {
    }
  }, 5000);

  try {
    const res = await $fetch('/api/upload-csv', {
      method: 'POST',
      body: formData,
    });

    message.value = `Successfully processed ${res.totalRows} rows!`;
    file.value = null; // Clear file after success
    navigateTo(`/search/${indexName}`);
  } catch (err) {
    file.value = null; // Clear file after success
    isError.value = true;
    message.value = err.data?.statusMessage || 'An error occurred during upload.';
    console.error('Upload failed', err);
  } finally {
    loading.value = false;
    // 🛑 Stop polling
    if (countInterval) {
      clearInterval(countInterval);
      countInterval = null;
      elMessage.value ='';
      esCount.value = 0;
    }
  }
};
</script>