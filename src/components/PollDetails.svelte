<script>
  import Card from "../shared/Card.svelte";
  import Button from "../shared/Button.svelte";
  import { votePoll, deletePoll } from "../stores/PollStore.js";
  import { percentages } from "../lib/polls.js";
  import { Tween } from "svelte/motion";

  let { poll } = $props();

  let stats = $derived(percentages(poll));

  // tweened percentages for the animated bars
  const tweenedA = new Tween(0);
  const tweenedB = new Tween(0);
  $effect(() => {
    tweenedA.target = stats.a;
    tweenedB.target = stats.b;
  });
</script>

<Card>
  <div class="poll">
    <h3>{poll.question}</h3>
    <p class="total">{stats.total} {stats.total === 1 ? "vote" : "votes"}</p>
    <button type="button" class="answer" onclick={() => votePoll(poll.id, "a")} aria-label="Vote {poll.answerA}">
      <span class="percent percent-a" style="width: {tweenedA.current}%;"></span>
      <span class="label">{poll.answerA}</span>
      <span class="count">{stats.a}% · {poll.votesA}</span>
    </button>
    <button type="button" class="answer" onclick={() => votePoll(poll.id, "b")} aria-label="Vote {poll.answerB}">
      <span class="percent percent-b" style="width: {tweenedB.current}%;"></span>
      <span class="label">{poll.answerB}</span>
      <span class="count">{stats.b}% · {poll.votesB}</span>
    </button>
    <div class="delete">
      <Button flat inverse onclick={() => deletePoll(poll.id)}>Delete</Button>
    </div>
  </div>
</Card>

<style>
  h3 {
    margin: 0;
    color: #333;
    font-size: 18px;
    line-height: 1.3;
  }
  .total {
    margin: 4px 0 18px;
    font-size: 14px;
    color: #999;
  }
  .answer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin: 0 0 10px;
    padding: 0;
    border: 1px solid #eee;
    border-radius: 8px;
    background: #fafafa;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    text-align: left;
    transition: border-color 0.15s;
  }
  .answer:hover {
    border-color: #ccc;
  }
  .answer:focus-visible {
    outline: 2px solid #45c496;
    outline-offset: 2px;
  }
  .label,
  .count {
    position: relative;
    padding: 11px 14px;
  }
  .label {
    font-weight: 600;
    color: #444;
  }
  .count {
    font-size: 14px;
    color: #777;
    font-variant-numeric: tabular-nums;
  }
  .percent {
    position: absolute;
    inset: 0 auto 0 0;
    box-sizing: border-box;
  }
  .percent-a {
    border-left: 4px solid #d91b42;
    background: rgba(217, 27, 66, 0.15);
  }
  .percent-b {
    border-left: 4px solid #45c496;
    background: rgba(69, 196, 150, 0.18);
  }
  .delete {
    margin-top: 16px;
    text-align: right;
  }
</style>
