<script lang="ts">
  import { onMount } from "svelte";
  import type { User } from "../../../domain/entities/user";
  import { UserRepositoryImpl } from "../../../infrastructure/repositories/user.repository.impl";

  const repo = new UserRepositoryImpl();
  let users: User[] = [];
  let loading = true;

  onMount(async () => {
    users = await repo.findAll();
    loading = false;
  });
</script>

<div>
  <h1 class="text-3xl font-bold">Users</h1>
  {#if loading}
    <p>Loading...</p>
  {:else}
    <table class="mt-4 w-full border">
      <thead><tr class="bg-gray-100"><th class="p-2 text-left">Name</th><th class="p-2 text-left">Email</th><th class="p-2 text-left">Status</th></tr></thead>
      <tbody>{#each users as u (u.id)}
        <tr class="border-t"><td class="p-2">{u.name}</td><td class="p-2">{u.email}</td><td class="p-2">{u.isActive ? "Active" : "Inactive"}</td></tr>
      {/each}</tbody>
    </table>
  {/if}
</div>
