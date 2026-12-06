<script>
  import Header from "./components/Header.svelte";
  import Footer from "./components/Footer.svelte";
  import PollList from "./components/PollList.svelte";
  import CreatePollForm from "./components/CreatePollForm.svelte";
  import Tabs from "./shared/Tabs.svelte";

  const items = ["Current Polls", "Add New Poll"];
  let activeItem = $state("Current Polls");
  const tabChange = (item) => {
    activeItem = item;
  };
</script>

<Header />
<main>
  <Tabs {activeItem} {items} ontabchange={tabChange} />
  {#if activeItem === "Current Polls"}
    <PollList oncreate={() => tabChange("Add New Poll")} />
  {:else}
    <CreatePollForm onadd={() => tabChange("Current Polls")} />
  {/if}
</main>
<Footer />

<style>
  main {
    flex: 1;
    width: 100%;
    max-width: 960px;
    margin: 0 auto;
    padding: 32px 20px 16px;
    box-sizing: border-box;
  }
</style>
