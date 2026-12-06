<script>
  import { addPoll } from "../stores/PollStore.js";
  import { validatePoll } from "../lib/polls.js";
  import Button from "../shared/Button.svelte";
  import Card from "../shared/Card.svelte";

  let { onadd } = $props();
  let fields = $state({ question: "", answerA: "", answerB: "" });
  let errors = $state({ question: "", answerA: "", answerB: "" });

  const submitHandler = (event) => {
    event.preventDefault();
    errors = validatePoll(fields);
    if (Object.values(errors).some(Boolean)) return;
    addPoll(fields);
    onadd?.();
  };
</script>

<div class="wrap">
<Card>
  <form onsubmit={submitHandler} novalidate>
    <h2>Create a poll</h2>
    <div class="form-field">
      <label for="question">Question</label>
      <input type="text" id="question" placeholder="e.g. Coffee or tea?" bind:value={fields.question} aria-invalid={!!errors.question} />
      {#if errors.question}<p class="error">{errors.question}</p>{/if}
    </div>
    <div class="answers">
      <div class="form-field">
        <label for="answer-a">Answer A</label>
        <input type="text" id="answer-a" placeholder="Coffee" bind:value={fields.answerA} aria-invalid={!!errors.answerA} />
        {#if errors.answerA}<p class="error">{errors.answerA}</p>{/if}
      </div>
      <div class="form-field">
        <label for="answer-b">Answer B</label>
        <input type="text" id="answer-b" placeholder="Tea" bind:value={fields.answerB} aria-invalid={!!errors.answerB} />
        {#if errors.answerB}<p class="error">{errors.answerB}</p>{/if}
      </div>
    </div>
    <Button type="secondary" submit>Add poll</Button>
  </form>
</Card>
</div>

<style>
  .wrap {
    max-width: 540px;
    margin: 0 auto;
  }
  h2 {
    margin: 0 0 8px;
    font-size: 20px;
    color: #333;
  }
  .form-field {
    margin: 16px 0;
  }
  .answers {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 16px;
  }
  label {
    font-size: 14px;
    font-weight: 600;
    color: #555;
    margin-bottom: 6px;
  }
  input {
    width: 100%;
    margin: 0;
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid #d6d6d6;
  }
  input:focus {
    outline: none;
    border-color: #45c496;
    box-shadow: 0 0 0 3px rgba(69, 196, 150, 0.2);
  }
  input[aria-invalid="true"] {
    border-color: #d91b42;
  }
  .error {
    margin: 6px 0 0;
    font-size: 13px;
    font-weight: 600;
    color: #d91b42;
  }
  @media (max-width: 520px) {
    .answers {
      grid-template-columns: 1fr;
    }
  }
</style>
