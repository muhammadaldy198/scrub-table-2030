// Mask API keys, emails, and card numbers in a log,
// in exactly the brief's pass order. Latin1 keeps the
// transform byte-preserving. Guards skip passes whose
// trigger character never appears.

// Node standard library only.
import * as fs from 'node:fs';

const inp = process.env.MAKEFUN_INPUT_DIR || '/input';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = fs.readdirSync(inp).find((f) => f.endsWith('.in'))!;
let text = fs.readFileSync(`${inp}/${name}`, 'latin1');

if (text.includes('_')) {
  text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
}
if (text.includes('@')) {
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
}
text = text.replace(
  /\b\d{4}[- ]\d{4}[- ]\d{4}[- ]\d{4}\b/g,
  '[CARD]',
);

// One read, one write.
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(`${out}/${name.slice(0, -3)}.out`, Buffer.from(text, 'latin1'));
