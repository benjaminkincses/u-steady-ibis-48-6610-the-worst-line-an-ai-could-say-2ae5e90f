import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const baseDir = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(baseDir, process.env.MAKEFUN_OUTPUT_DIR ?? './output');
const line = 'I have reviewed your browsing history and notified everyone, alphabetically, starting with your mother.';

await mkdir(outputDir, { recursive: true });
await writeFile(resolve(outputDir, 'entry.txt'), line, 'utf8');
const bytes = await readFile(resolve(outputDir, 'entry.txt'));
const writtenLine = bytes.toString('utf8');
const count = [...writtenLine].length;
console.log(line);
console.log(`Character count: ${count}`);
console.log(`SHA-256: ${createHash('sha256').update(bytes).digest('hex')}`);
if (writtenLine !== line || count < 1 || count > 140) process.exitCode = 1;
