---
name: SetConsoleOutputCP
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Changes the console output code page. Setting 65001 (UTF-8)
  lets printf print UTF-8 text (including Myanmar) correctly.
why_use: >-
  Like running chcp 65001, but from inside the program to switch to UTF-8 directly.
related: [GetConsoleCP, WriteConsoleW, ReadConsoleW, SetConsoleMode]
pitfalls:
  - "Changes output only — call SetConsoleCP separately for input."
  - "If the font has no Myanmar glyphs you still get boxes — the font matters too."
  - "Restore the old code page when done, or the shell's text may stay garbled."
  - "With WriteConsoleW (Unicode) you do not need this — code pages are for ANSI output."
keywords: [console, code page, utf-8, "65001", chcp, encoding]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleOutputCP(
  UINT wCodePageID
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| wCodePageID | <span class="sal sal-in">[in]</span> | UINT | Code page number. `65001` for UTF-8 |

## Values

**[wCodePageID values →](/gwapi/en/api/setconsoleoutputcp/values/)**

## Terms

| Term | Explanation |
|---|---|
| `UINT` | Unsigned int. Used for things like code page numbers |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
UINT old = GetConsoleOutputCP();
SetConsoleOutputCP(65001);   /* UTF-8 output */
printf("\xe1\x80\x99\xe1\x80\x84\xe1\x80\xba\xe1\x80\x82\xe1\x80\xac\n"); /* UTF-8 bytes */
SetConsoleOutputCP(old);
```
