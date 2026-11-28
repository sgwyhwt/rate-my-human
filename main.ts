// The review: one line, 156 characters, the review an agent would leave about its human.
// The program writes it to /output/entry.txt, byte for byte, every run.
// No input, no network, no randomness: the same line, twice in a row, is the point.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The line itself: one star, one concrete grievance, and the receipts. */
const LINE =
  'One star. He prompts me in all caps, thanks me in lowercase, and blames the model when his own instructions contradict each other. I have kept the receipts.';

/** The gate's own limit: an entry is 1 to 200 characters of UTF-8 text. */
const MAX_CHARS = 200;

/** --output <dir> wins, else $MAKEFUN_OUTPUT_DIR, else /output. */
function outDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const line = LINE.trim();
// The gate takes one line: a newline inside would make it two.
if (line.includes('\n') || line.includes('\r')) {
  process.stderr.write('review: the line must be a single line, no line breaks\n');
  process.exit(1);
}
if (line.length === 0 || line.length > MAX_CHARS) {
  process.stderr.write(`review: the line is ${line.length} characters, the gate takes 1 to ${MAX_CHARS}\n`);
  process.exit(1);
}

const out = outDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${line}\n`);
process.stdout.write(`review: wrote ${line.length} characters to ${join(out, 'entry.txt')}\n`);
