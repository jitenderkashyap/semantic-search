<template>
  <div style="padding: 20px; font-family: sans-serif;">
    <h3>Upload CSV File And Create Semantic Search</h3>
    
    <div style="margin-bottom: 10px;">
      <UInput type="file" @change="handleFile" accept=".csv" :disabled="loading" />
    </div>

    <div style="margin-bottom: 10px;" >
      <UInput placeholder="Title Column in CSV File" v-model="title"/>
    </div>


    <UButton 
      @click="uploadCsv" 
      :disabled="!file || loading"
      style="cursor: pointer; padding: 8px 16px;"
    >
      {{ loading ? 'Processing...' : 'Upload CSV' }}
    </UButton>

    <p v-if="message" :style="{ color: isError ? 'red' : 'green' }">
      {{ message }}
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const file = ref(null);
const loading = ref(false);
const message = ref('');
const isError = ref(false);
const title=ref(null);

const handleFile = (event) => {
  file.value = event.target.files[0];
  message.value = '';
};

const uploadCsv = async () => {
  if (!file.value) return;

  const formData = new FormData();
  formData.append('file', file.value);
  formData.append("title",title.value);

  loading.value = true;
  isError.value = false;
  message.value = 'Starting upload...';

  try {
    const res = await $fetch('/api/upload-csv', {
      method: 'POST',
      body: formData,
    });
    
    message.value = `Successfully processed ${res.totalRows} rows!`;
    file.value = null; // Clear file after success
    navigateTo('/search');
  } catch (err) {
    isError.value = true;
    message.value = err.data?.statusMessage || 'An error occurred during upload.';
    console.error('Upload failed', err);
  } finally {
    loading.value = false;
  }
};
</script>