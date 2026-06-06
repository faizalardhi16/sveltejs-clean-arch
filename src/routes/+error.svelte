<script lang="ts">
  import { page } from "$app/stores";
</script>

<div class="min-h-screen flex flex-col items-center justify-center">
  <h1 class="text-6xl font-bold">{$page.status}</h1>
  <p class="text-gray-600 mt-2">{$page.error?.message || "Something went wrong"}</p>
  <a href="/" class="mt-4 text-blue-600 hover:underline">Go Home</a>
</div>
