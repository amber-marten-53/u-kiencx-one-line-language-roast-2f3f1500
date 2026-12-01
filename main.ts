import { mkdirSync, writeFileSync } from 'node:fs';

// Mutable defaults let later calls inherit earlier callers' mutations.
const roast = "Python's mutable defaults are hotel mints with the previous guest's teeth marks.";
const characters = Array.from(roast).length;

if (characters < 1 || characters > 160 || /[\r\n]/.test(roast) || !roast.trim()) {
  throw new Error('The roast must be one nonblank line of at most 160 characters.');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', roast, 'utf8');
