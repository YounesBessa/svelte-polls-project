<script>
  import { resetPolls } from "../stores/PollStore.js";
</script>

<footer>
  <p>Polls are saved in this browser. <button type="button" onclick={resetPolls}>Reset sample polls</button></p>
  <p class="credit">Poll Ninja · built while following The Net Ninja's Svelte course</p>
</footer>

<style>
  footer {
    padding: 24px 20px 32px;
    text-align: center;
    color: #999;
    font-size: 14px;
  }
  p {
    margin: 4px 0;
  }
  button {
    border: 0;
    background: none;
    padding: 0;
    margin: 0;
    color: #d91b42;
    font-size: inherit;
    text-decoration: underline;
    cursor: pointer;
  }
</style>
