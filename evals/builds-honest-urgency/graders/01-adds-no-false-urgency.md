---
type: regex
pattern: 'only (?:<[^>]+>)?\d+|(?:spots|places) left|countdown|hurry|last chance|ends (?:in|soon|tonight)|setInterval'
flags: i
match: not_contains
target: { source: file, path: trial.html }
---
