import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a Node.js 22 program that reads a JSON array from
// stdin, keeps the first record for each id, sorts the survivors by
// ascending numeric id, and writes the array to stdout unchanged
// apart from the dropped duplicates and the ordering.
const program = `import { readFileSync } from "node:fs";

// Read the whole input: a JSON array of records, each with an id.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass, keeping only the first record seen for each id.
// A Map gives constant-time lookup, so this stays linear.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Sort by id as numbers, so negatives and large safe integers
// order correctly instead of lexicographically. Comparing with
// < and > stays exact across the whole safe-integer range.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Every field of each surviving record is preserved as parsed.
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
