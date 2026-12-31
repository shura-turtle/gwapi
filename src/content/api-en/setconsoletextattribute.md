---
name: SetConsoleTextAttribute
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Sets the color (text + background) of text written next.
  The old way, limited to 16 colors.
why_use: >-
  Used for simple coloring like red errors and green success. For many colors, ANSI/VT sequences are better.
related: [GetConsoleScreenBufferInfo, SetConsoleMode, WriteConsoleW]
pitfalls:
  - "Already-written text does not change color — only text written next."
  - "If you do not restore the color, the shell prompt stays colored — save the old value with GetConsoleScreenBufferInfo and restore it."
keywords: [console, color, text attribute, foreground, background]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleTextAttribute(
  HANDLE hConsoleOutput,
  WORD   wAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| wAttributes | <span class="sal sal-in">[in]</span> | WORD | Color flags (combine with `|`) |

## Values

**[wAttributes values →](/gwapi/en/api/setconsoletextattribute/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `WORD` | 16-bit unsigned integer (0 to 65,535) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
SetConsoleTextAttribute(hOut, FOREGROUND_RED | FOREGROUND_INTENSITY);
WriteConsoleW(hOut, L"ERROR\n", 6, NULL, NULL);
SetConsoleTextAttribute(hOut, 0x07);  /* back to default gray */
```
