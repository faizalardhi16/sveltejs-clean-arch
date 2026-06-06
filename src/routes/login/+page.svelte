<script lang="ts">
  import { goto } from "$app/navigation";
  import { authStore } from "../../presentation/stores/auth";

  let email = "";
  let password = "";

  function handleLogin() {
    authStore.login("demo-token");
    goto("/dashboard");
  }
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-100">
  <form on:submit|preventDefault={handleLogin} class="bg-white p-8 rounded-lg shadow-md w-96">
    <h1 class="text-2xl font-bold mb-6">Login</h1>
    <div class="mb-4">
      <label class="block text-sm font-medium mb-1">Email</label>
      <input bind:value={email} type="email" class="w-full border rounded p-2" />
    </div>
    <div class="mb-6">
      <label class="block text-sm font-medium mb-1">Password</label>
      <input bind:value={password} type="password" class="w-full border rounded p-2" />
    </div>
    <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Sign In</button>
  </form>
</div>
