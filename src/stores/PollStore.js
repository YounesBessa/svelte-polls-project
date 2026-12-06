import { writable } from "svelte/store";
import { createPoll, loadPolls, removePoll, samplePolls, savePolls, vote } from "../lib/polls.js";

const storage = typeof localStorage !== "undefined" ? localStorage : undefined;

// Polls are saved in the browser (localStorage) so they survive a reload.
const PollStore = writable(loadPolls(storage));
PollStore.subscribe((polls) => savePolls(storage, polls));

export const addPoll = (fields) => PollStore.update((polls) => [createPoll(fields), ...polls]);
export const votePoll = (id, option) => PollStore.update((polls) => vote(polls, id, option));
export const deletePoll = (id) => PollStore.update((polls) => removePoll(polls, id));
export const resetPolls = () => PollStore.set(samplePolls());

export default PollStore;
