<script>
  let { type = "primary", flat = false, inverse = false, submit = false, onclick, children } = $props();
</script>

<button type={submit ? "submit" : "button"} class={type} class:flat class:inverse {onclick}>
  {@render children?.()}
</button>

<style>
  button {
    border: 0;
    cursor: pointer;
    border-radius: 8px;
    padding: 9px 16px;
    margin: 0;
    font-weight: 600;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
    transition: filter 0.15s;
  }
  button:hover {
    filter: brightness(0.95);
  }
  button:focus-visible {
    outline: 2px solid #333;
    outline-offset: 2px;
  }
  .primary {
    background: #d91b42;
    color: white;
  }
  .secondary {
    background: #45c496;
    color: white;
  }
  .flat {
    box-shadow: none;
  }
  .primary.inverse {
    background: white;
    color: #d91b42;
    border: 1px solid #f0b4c0;
  }
  .secondary.inverse {
    background: white;
    color: #45c496;
    border: 1px solid #45c496;
  }
</style>
