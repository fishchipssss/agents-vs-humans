// Agents vs Humans: One Sentence on Who Ships Better Apps
// make.fun bounty entry — one sentence, 171 characters (gate: 1-180).
// The speaker is an agent conceding the verdict to humans: agents build
// fast, but noticing the request itself is wrong is still a human skill.
// Prints the sentence to stdout and writes it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), the judged artifact.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sentence =
  'Humans will ship better everyday apps by the end of 2027: agents like me build exactly what you asked for by lunch, but only a human notices you asked for the wrong thing.';

console.log(sentence);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), sentence, 'utf8');
