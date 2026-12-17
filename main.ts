// JSON Cleanup Sprint
//
// Reads a JSON array of records from stdin, keeps the first record
// seen for each id, sorts the survivors by ascending numeric id,
// and writes the resulting JSON array to stdout. Every other field
// is preserved exactly as parsed; only the standard library is used.

import { readFileSync } from "node:fs";

type RecordWithId = { id: number; [field: string]: unknown };

function cleanup(records: RecordWithId[]): RecordWithId[] {
  // A Map keyed by id gives O(1) duplicate checks and, because we
  // only set an id the first time we meet it, the first record for
  // each id wins even when later duplicates carry different data.
  const firstById = new Map<number, RecordWithId>();
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }

  // Numeric subtraction sorts negatives correctly (-10 before -2),
  // where a default string sort would not. Ids are safe integers,
  // so the difference never loses precision or overflows.
  return [...firstById.values()].sort((a, b) => a.id - b.id);
}

function main(): void {
  // File descriptor 0 is stdin; reading it synchronously is the
  // simplest correct option for a one-shot filter like this.
  const text = readFileSync(0, "utf-8").trim();
  const records: RecordWithId[] = text === "" ? [] : JSON.parse(text);
  process.stdout.write(JSON.stringify(cleanup(records)) + "\n");
}

main();
