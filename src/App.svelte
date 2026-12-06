<script>
  import Header from "./components/Header.svelte";
  import Footer from "./components/Footer.svelte";
	import PollList from "./components/PollList.svelte";
  import CreatePollForm from "./components/CreatePollForm.svelte";
  import Tabs from "./shared/Tabs.svelte";

  // tabs
  let items = ["Current Polls", "Add New Poll"];
  let activeItem = $state("Current Polls");
  const tabChange = (item) => {
    activeItem = item;
  };

	const handleAdd = () => {
		activeItem = "Current Polls";
	};
</script>

<Header />
<main>
  <Tabs {activeItem} {items} ontabchange={tabChange} />
  {#if activeItem === "Current Polls"}
    <PollList />
  {:else if activeItem === "Add New Poll"}
    <CreatePollForm onadd={handleAdd} />
  {/if}
</main>
<Footer />

<style>
  main {
    max-width: 960px;
    margin: 40px auto;
  }
</style>
