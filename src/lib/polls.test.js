import { describe, expect, it } from "vitest";
import { STORAGE_KEY, createPoll, loadPolls, percentages, removePoll, samplePolls, savePolls, validatePoll, vote } from "./polls.js";

const memoryStorage = () => {
  const data = new Map();
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => data.set(k, String(v)) };
};

describe("validatePoll", () => {
  it("requires a 5+ character question and both answers", () => {
    expect(validatePoll({ question: " Hi ", answerA: "", answerB: "  " })).toEqual({
      question: "Question must be at least 5 characters long",
      answerA: "Answer A cannot be empty",
      answerB: "Answer B cannot be empty",
    });
    expect(validatePoll({ question: "Cats or dogs?", answerA: "Cats", answerB: "Dogs" })).toEqual({ question: "", answerA: "", answerB: "" });
  });
});

describe("voting and deleting", () => {
  it("only changes the targeted poll", () => {
    const polls = [createPoll({ question: "Q one?", answerA: "a", answerB: "b" }, "1"), createPoll({ question: "Q two?", answerA: "a", answerB: "b" }, "2")];
    const after = vote(vote(polls, "2", "a"), "2", "b");
    expect(after[0]).toBe(polls[0]);
    expect(after[1]).toMatchObject({ votesA: 1, votesB: 1 });
    expect(removePoll(after, "1").map((p) => p.id)).toEqual(["2"]);
  });

  it("computes percentages that add up to 100", () => {
    expect(percentages({ votesA: 1, votesB: 2 })).toEqual({ total: 3, a: 33, b: 67 });
    expect(percentages({ votesA: 0, votesB: 0 })).toEqual({ total: 0, a: 0, b: 0 });
  });
});

describe("persistence", () => {
  it("starts with sample polls and round-trips saved polls", () => {
    const storage = memoryStorage();
    expect(loadPolls(storage)).toEqual(samplePolls());
    const polls = [createPoll({ question: "Saved poll?", answerA: "Yes", answerB: "No" }, "x")];
    savePolls(storage, polls);
    expect(loadPolls(storage)).toEqual(polls);
  });

  it("keeps an empty list once the user deleted everything", () => {
    const storage = memoryStorage();
    savePolls(storage, []);
    expect(loadPolls(storage)).toEqual([]);
  });

  it("ignores corrupted storage", () => {
    const storage = memoryStorage();
    storage.setItem(STORAGE_KEY, "{not json");
    expect(loadPolls(storage)).toEqual(samplePolls());
    storage.setItem(STORAGE_KEY, JSON.stringify([{ id: 1, question: "ok?" }]));
    expect(loadPolls(storage)).toEqual([]);
  });
});
