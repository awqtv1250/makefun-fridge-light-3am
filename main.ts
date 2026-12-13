import { mkdirSync, writeFileSync } from 'node:fs';
// The light names the leftover, the excuse, and the breakfast scapegoat.
const entryText = "It's 3 a.m. and you're finishing your brother's labelled lasagne 'so it won't spoil'; at breakfast, blame Dad, who never touched it.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entryText, 'utf8');
