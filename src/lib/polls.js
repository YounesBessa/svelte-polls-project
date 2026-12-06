// Pure helpers for the poll list, kept free of Svelte so they are easy to test.

export const STORAGE_KEY = "poll-ninja:polls";

export const samplePolls = () => [
  { id: "sample-1", question: "Python or JavaScript for a first language?", answerA: "Python", answerB: "JavaScript", votesA: 9, votesB: 15 },
  { id: "sample-2", question: "Tabs or spaces?", answerA: "Tabs", answerB: "Spaces", votesA: 12, votesB: 21 },
  { id: "sample-3", question: "Where do you prefer to work?", answerA: "Remote", answerB: "At the office", votesA: 27, votesB: 8 },
  { id: "sample-4", question: "Dark mode or light mode?", answerA: "Dark mode", answerB: "Light mode", votesA: 18, votesB: 6 },
];

export function validatePoll({ question = "", answerA = "", answerB = "" }) {
  return {
    question: question.trim().length < 5 ? "Question must be at least 5 characters long" : "",
    answerA: answerA.trim() ? "" : "Answer A cannot be empty",
    answerB: answerB.trim() ? "" : "Answer B cannot be empty",
  };
}

export function createPoll({ question, answerA, answerB }, id = crypto.randomUUID()) {
  return { id, question: question.trim(), answerA: answerA.trim(), answerB: answerB.trim(), votesA: 0, votesB: 0 };
}

export function vote(polls, id, option) {
  return polls.map((poll) => {
    if (poll.id !== id) return poll;
    return option === "a" ? { ...poll, votesA: poll.votesA + 1 } : { ...poll, votesB: poll.votesB + 1 };
  });
}

export function removePoll(polls, id) {
  return polls.filter((poll) => poll.id !== id);
}

export function percentages({ votesA, votesB }) {
  const total = votesA + votesB;
  if (!total) return { total, a: 0, b: 0 };
  const a = Math.round((votesA / total) * 100);
  return { total, a, b: 100 - a };
}

const isPoll = (p) =>
  p && typeof p.id !== "undefined" && typeof p.question === "string" && typeof p.answerA === "string" &&
  typeof p.answerB === "string" && Number.isInteger(p.votesA) && Number.isInteger(p.votesB);

/** Reads polls saved in storage; falls back to the sample polls when nothing valid is stored. */
export function loadPolls(storage) {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (raw === null || raw === undefined) return samplePolls();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isPoll) : samplePolls();
  } catch {
    return samplePolls();
  }
}

export function savePolls(storage, polls) {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(polls));
  } catch {
    // Storage full or disabled (private mode): polls simply stay in memory.
  }
}
