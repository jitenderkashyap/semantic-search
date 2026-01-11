<template>
  <div class="max-w-5xl mx-auto px-4 py-10 space-y-8">

    <!-- Title -->
    <section>
      <h1 class="text-3xl font-bold mb-2">
        🔍 Elasticsearch Installation Guide
      </h1>
      <p class="text-gray-500">
        Install and run Elasticsearch locally without HTTPS or authentication.
      </p>
    </section>

    <!-- Overview -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">📘 Overview</h2>
      <p class="text-gray-600">
        This guide shows how to install Elasticsearch and run it locally on
        <span class="font-mono">http://localhost:9200</span>
        with all security features disabled. This setup is ideal for
        <strong>local development</strong> and
        <strong>semantic search experiments</strong>.
      </p>
    </section>

    <!-- Step 1 -->
    <section class="space-y-3">
      <h2 class="text-xl font-semibold">📦 Step 1: Download Elasticsearch</h2>

      <p class="text-gray-600">Download Elasticsearch from the official website:</p>

      <ul class="list-disc list-inside text-gray-600">
        <li>Choose your OS (Linux / macOS / Windows)</li>
        <li>Download the ZIP or TAR archive</li>
      </ul>
    </section>

    <!-- Step 2 -->
    <section class="space-y-3">
      <h2 class="text-xl font-semibold">📁 Step 2: Extract Files</h2>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code># Linux / macOS
tar -xzf elasticsearch-*.tar.gz
cd elasticsearch-*</code>
      </pre>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code># Windows
# Extract the ZIP file and open the extracted folder</code>
      </pre>
    </section>

    <!-- Step 3 -->
    <section class="space-y-3">
      <h2 class="text-xl font-semibold">🔓 Step 3: Disable Security</h2>

      <p class="text-gray-600">
        Open the Elasticsearch configuration file:
      </p>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4">
<code>config/elasticsearch.yml</code>
      </pre>

      <p class="text-gray-600">
        Add or update the following settings:
      </p>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
<code>xpack.security.enabled: false
xpack.security.http.ssl.enabled: false
xpack.security.transport.ssl.enabled: false</code>
      </pre>

      <p class="text-yellow-600 text-sm">
        ⚠️ Warning: This configuration is for local development only.
      </p>
    </section>

    <!-- Step 4 -->
    <section class="space-y-3">
      <h2 class="text-xl font-semibold">▶️ Step 4: Start Elasticsearch</h2>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code># Linux / macOS
./bin/elasticsearch</code>
      </pre>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code># Windows
bin\elasticsearch.bat</code>
      </pre>
    </section>

    <!-- Step 5 -->
    <section class="space-y-3">
      <h2 class="text-xl font-semibold">✅ Step 5: Verify Installation</h2>

      <p class="text-gray-600">
        Open your browser or use curl:
      </p>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4">
<code>http://localhost:9200</code>
      </pre>

      <p class="text-gray-600">Expected response:</p>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
<code>{
  "name": "your-node-name",
  "cluster_name": "elasticsearch",
  "cluster_uuid": "...",
  "version": {
    "number": "9.x.x"
  },
  "tagline": "You Know, for Search"
}</code>
      </pre>
    </section>

    <!-- Usage -->
    <section class="space-y-3">
      <h2 class="text-xl font-semibold">🔗 Usage with Semantic Search</h2>

      <p class="text-gray-600">
        You can now store embeddings generated from your Python API
        and perform semantic search using cosine similarity.
      </p>

      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code>POST http://localhost:9200/your_index/_search</code>
      </pre>
    </section>

    <!-- Notes -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">📝 Notes</h2>
      <ul class="list-disc list-inside text-gray-600">
        <li>No username or password required</li>
        <li>No HTTPS or SSL enabled</li>
        <li>Recommended only for local development</li>
      </ul>
    </section>

  </div>
</template>
