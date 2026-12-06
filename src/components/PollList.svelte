<script>
  import { fade, scale } from "svelte/transition";
  import { flip } from "svelte/animate";
  import PollStore from "../stores/PollStore.js";
  import PollDetails from "./PollDetails.svelte";
  import Button from "../shared/Button.svelte";

  let { oncreate } = $props();
</script>

{#if $PollStore.length === 0}
  <div class="empty" in:fade>
    <p>No polls yet.</p>
    <Button onclick={oncreate}>Create the first poll</Button>
  </div>
{:else}
  <div class="poll-list">
    {#each $PollStore as poll (poll.id)}
      <div in:fade out:scale animate:flip={{ duration: 500 }}>
        <PollDetails {poll} />
      </div>
    {/each}
  </div>
{/if}

<style>
  .poll-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
    gap: 20px;
  }
  .empty {
    text-align: center;
    padding: 48px 20px;
    color: #888;
  }
  .empty p {
    margin: 0 0 16px;
    font-size: 18px;
  }
</style>
