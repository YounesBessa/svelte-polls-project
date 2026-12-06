<script>
  let { items, activeItem, ontabchange } = $props();
</script>

<div class="tabs" role="tablist">
  {#each items as item}
    <button type="button" role="tab" aria-selected={item === activeItem} class:active={item === activeItem} onclick={() => ontabchange?.(item)}>
      {item}
    </button>
  {/each}
</div>

<style>
  .tabs {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-bottom: 32px;
  }
  button {
    margin: 0;
    padding: 8px 4px;
    border: 0;
    border-bottom: 2px solid transparent;
    border-radius: 0;
    background: none;
    font-size: 17px;
    color: #666;
    cursor: pointer;
  }
  button:hover {
    color: #333;
  }
  .active {
    color: #d91b42;
    border-bottom-color: #d91b42;
  }
</style>
