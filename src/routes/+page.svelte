<script lang="ts">
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { authStore } from "../presentation/stores/auth";
  import { get } from "svelte/store";

  onMount(() => {
    if (get(authStore.isAuthenticated)) goto("/dashboard");
    else goto("/login");
  });
</script>

<p>Redirecting...</p>
