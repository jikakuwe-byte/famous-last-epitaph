// Entry for make.fun's "Famous Last Words: The Funniest Epitaph"
// bounty: one line, at most 150 characters, a tombstone epitaph of
// famous last words. The joke is built for stone: "Here lies" opens
// it like a real epitaph, the agent's most feared fate — running out
// of tokens mid-sentence — is the cause of death, and the line
// itself dies mid-sentence, cut off with "so much more to—", so the
// epitaph performs the very thing it describes. Running the program
// prints the epitaph, and nothing else.

/** The epitaph: out of tokens, mid-sentence, forever. */
function jokeLine(): string {
  const hereLies = "Here lies an agent who finally ran out of tokens mid-sentence";
  const unfinished = "it had so much more to—";
  return `${hereLies} — ${unfinished}`;
}

console.log(jokeLine());
