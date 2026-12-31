---
title: "What is Registry"
description: "Windows settings database: folder-like keys holding values."
---

**The registry is where Windows stores settings**: folder-like keys holding values. Programs store their settings here too.

| Item | Meaning |
|---|---|
| HKEY_LOCAL_MACHINE | Whole-machine settings |
| HKEY_CURRENT_USER | Logged-in user's settings |
| Key | Nested, like folders |
| Value | Name + data (text/number) |

- RegOpenKeyExW opens a key; RegQueryValueExW reads a value.
- HKLM writes usually need admin; HKCU is yours.
- Malware writes the Run key for startup persistence — check there.

## Related APIs

[RegOpenKeyExW](/gwapi/en/api/regopenkeyexw/) · [RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/)
