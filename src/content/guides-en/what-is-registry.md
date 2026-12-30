---
title: "What is Registry"
description: "The registry is the big database where Windows stores settings, organized as folder-like keys holding values."
---

**The registry is the big database where Windows stores settings.** It has folder-like keys and values. Programs often store their own settings here.

## Think of it this way

Like filing cabinets in an office — HKEY_LOCAL_MACHINE is the cabinet for the whole office, and HKEY_CURRENT_USER is the one on your own desk. A key is a folder; a value is a sheet of paper inside it.

## Key points

| Item | Meaning |
|---|---|
| HKEY_LOCAL_MACHINE | Settings for the whole machine |
| HKEY_CURRENT_USER | Settings for the logged-in user |
| Key | Nested levels, like folders |
| Value | A name + a value (text/number) |

## Good to know

- Open a key with RegOpenKeyExW, and read a value with RegQueryValueExW.
- Writing to HKLM usually needs admin rights; HKCU is your own, so it is easy.
- Malware often writes to the Run key so it runs automatically at startup — a place worth checking.

## Related APIs

[RegOpenKeyExW](/gwapi/en/api/regopenkeyexw/) · [RegQueryValueExW](/gwapi/en/api/regqueryvalueexw/)
