---
name: GetConsoleCP
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Returns the current code page number for console input.
  The code page decides how bytes are interpreted as characters.
why_use: >-
  Used to check whether garbled input is a code page problem, and whether it is UTF-8 (65001).
related: [SetConsoleOutputCP, WriteConsoleW, ReadConsoleW, GetConsoleMode]
pitfalls:
  - "This is the input code page — output has its own GetConsoleOutputCP. They can differ."
  - "Unicode APIs (ReadConsoleW) have no code page problem — code pages only affect ANSI (A) APIs."
keywords: [console, code page, utf-8, "65001", encoding]
last_updated: "2026-12-31"
---

## Prototype

```c
UINT GetConsoleCP(void);
```

## Parameters

No parameters.

## Values

All the values used on this page are collected here — no need to look elsewhere.

### အသုံးများတဲ့ code page များ / common code pages

| Name | Hex | Meaning |
|---|---|---|
| `65001` | `0xFDE9` | UTF-8 (recommended) |
| `437` | `0x01B5` | US English OEM (old default) |
| `1252` | `0x04E4` | Western European Windows |
| `874` | `0x036A` | Thai |
| `932` | `0x03A4` | Japanese Shift-JIS |
| `936` | `0x03A8` | Simplified Chinese GBK |
| `949` | `0x03B5` | Korean |
| `950` | `0x03B6` | Traditional Chinese Big5 |

## Terms

| Term | Explanation |
|---|---|
| `UINT` | Unsigned int. Used for things like code page numbers |

## Return value

Returns the code page number (e.g. `65001` for UTF-8).

## Example

```c
UINT cp = GetConsoleCP();
printf("input code page: %u\n", cp);
```
