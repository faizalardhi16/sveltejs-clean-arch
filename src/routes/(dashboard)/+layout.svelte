<script lang="ts">
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { authStore } from "../../presentation/stores/auth";
  import { get } from "svelte/store";

  onMount(() => {
    if (!get(authStore.isAuthenticated)) goto("/login");
  });

  function handleLogout() {
    authStore.logout();
    goto("/login");
  }
</script>

<div class="flex h-screen">
  <aside class="w-64 bg-gray-900 text-white p-4 flex flex-col">
    <h1 class="text-xl font-bold mb-8">App</h1>
    <nav class="flex flex-col gap-2 flex-1">
      <a href="/dashboard" class="p-2 rounded hover:bg-gray-800">Dashboard</a>
      <a href="/dashboard/users" class="p-2 rounded hover:bg-gray-800">Users</a>
    </nav>
    <button on:click={handleLogout} class="p-2 rounded hover:bg-red-700 text-left">Logout</button>
  </aside>
  <main class="flex-1 overflow-auto p-6 bg-gray-50">
    <slot />
  </main>
</div>
