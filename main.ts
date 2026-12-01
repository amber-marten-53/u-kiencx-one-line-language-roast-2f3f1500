import { mkdirSync, writeFileSync } from 'node:fs';

// A mutable default keeps state from previous calls, like a reused amenity.
const roast = "Python's mutable defaults are hotel soap that remembers the previous guest.";

if (roast.length < 1 || roast.length > 160 || /[\r\n]/.test(roast) || !roast.trim()) {
  throw new Error('The roast must be one nonblank line of at most 160 characters.');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', roast, 'utf8');
