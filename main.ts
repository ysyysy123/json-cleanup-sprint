import { mkdirSync, writeFileSync } from 'node:fs';

// The entry text: a Node.js 22 program solving the JSON cleanup task.
const program = `// Keep the first record for each id, then sort by numeric id.
// Reads a JSON array of objects from stdin, writes the result to stdout.
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  const records = JSON.parse(input);
  // One pass: index the first record seen for each id.
  // A Map keyed by the numeric id keeps every field of that record
  // intact and drops later duplicates, whatever data they carry.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) firstById.set(record.id, record);
  }
  // Numeric comparison, so negatives and large safe integers
  // order by value, not as strings. An empty array stays empty.
  const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
  process.stdout.write(JSON.stringify(cleaned));
});
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
