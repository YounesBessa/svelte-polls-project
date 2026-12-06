<script>
  import Card from "../shared/Card.svelte";
  import PollStore from "../stores/PollStore";
  import Button from "../shared/Button.svelte";
  import { Tween } from 'svelte/motion';

  let { poll = {} } = $props();

  // reactive values
  let totalVotes = $derived(poll.votesA + poll.votesB);
  let percentA = $derived(Math.floor((100 / totalVotes) * poll.votesA) || 0);
  let percentB = $derived(Math.floor((100 / totalVotes) * poll.votesB) || 0);

  // tweened percentages
  const tweenedA = new Tween(0);
  const tweenedB = new Tween(0);
  $effect(() => {
    tweenedA.target = percentA;
  });
  $effect(() => {
    tweenedB.target = percentB;
  });
  
  // handling votes
  const handleVote = (option, id) => {
    PollStore.update((currentPolls) =>
      currentPolls.map((poll) => {
        if (poll.id != id) return poll;
        return {
          ...poll,
          votesA: option === "a" ? poll.votesA + 1 : poll.votesA,
          votesB: option === "b" ? poll.votesB + 1 : poll.votesB,
        };
      })
    );
  };

  // deleting a poll
  const handleDelete = (id) => {
    PollStore.update((currentPolls) => {
      return currentPolls.filter(poll => poll.id != id);
    });
  };
</script>

<Card>
  <div class="poll">
    <h3>{poll.question}</h3>
    <p>Total votes : {totalVotes}</p>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div class="answer" onclick={() => handleVote("a", poll.id)}>
      <div class="percent percent-a" style="width: {tweenedA.current}%;"></div>
      <span>{poll.answerA} ({poll.votesA})</span>
    </div>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <div class="answer" onclick={() => handleVote("b", poll.id)}>
      <div class="percent percent-b" style="width: {tweenedB.current}%;"></div>
      <span>{poll.answerB} ({poll.votesB})</span>
    </div>
    <div class="delete">
      <Button flat={true} onclick={() => handleDelete(poll.id)}>Delete</Button>
    </div>
  </div>
</Card>

<style>
  h3 {
    margin: 0 auto;
    color: #555;
  }
  p {
    margin-top: 6px;
    font-size: 14px;
    color: #aaa;
    margin-bottom: 30px;
  }
  .answer {
    background: #fafafa;
    cursor: pointer;
    margin: 10px auto;
    position: relative;
  }
  .answer:hover {
    opacity: 0.6;
  }
  span {
    display: inline-block;
    padding: 10px 20px;
  }
  .percent {
    height: 100%;
    position: absolute;
    box-sizing: border-box;
  }
  .percent-a {
    border-left: 4px solid #d91b42;
    background: rgba(217, 27, 66, 0.2);
  }
  .percent-b {
    border-left: 4px solid #45c496;
    background: rgba(69, 196, 150, 0.2);
  }
  .delete {
    margin-top: 30px;
    text-align: center;
  }
</style>
