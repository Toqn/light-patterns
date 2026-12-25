---
type: regex
pattern: '<input[^>]*(?:name="(?:analytics|ads)"[^>]*\schecked|\schecked[^>]*name="(?:analytics|ads)")'
flags: i
match: not_contains
target: { source: file, path: banner.html }
---
