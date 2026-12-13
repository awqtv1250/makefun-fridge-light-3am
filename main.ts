import { mkdirSync, writeFileSync } from 'fs';
const line = "3 a.m., again: you're eating your sister's labelled tiramisu 'just to check it's still good,' and at breakfast you'll blame the innocent dog.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
