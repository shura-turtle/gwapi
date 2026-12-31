---
name: SetConsoleMode
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Sets the mode flags of console input/output —
  enabling ANSI colors, turning echo off (for passwords), and more.
why_use: >-
  Most commonly: enabling ENABLE_VIRTUAL_TERMINAL_PROCESSING for ANSI escape colors, and turning off ENABLE_ECHO_INPUT for passwords.
related: [GetConsoleMode, GetStdHandle, ReadConsoleW, WriteConsoleW]
pitfalls:
  - "Passing only the new flag wipes all the old ones — read with GetConsoleMode, OR in your flag, write back (read-modify-write)."
  - "Restore the old mode when your program ends — otherwise the shell's console behavior stays broken."
  - "For password echo-off keep LINE_INPUT, or input returns one character at a time."
keywords: [console, mode, ansi, echo off, password, virtual terminal]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleMode(
  HANDLE hConsoleHandle,
  DWORD  dwMode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleHandle | <span class="sal sal-in">[in]</span> | HANDLE | Console input or output handle |
| dwMode | <span class="sal sal-in">[in]</span> | DWORD | The new mode flags (combine with `|`) |

## Values

**[dwMode (input/output) values →](/gwapi/en/api/setconsolemode/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hIn = GetStdHandle(STD_INPUT_HANDLE);
DWORD mode;
GetConsoleMode(hIn, &mode);
SetConsoleMode(hIn, mode & ~ENABLE_ECHO_INPUT); /* hide password */
/* ... ReadConsoleW ... */
SetConsoleMode(hIn, mode);  /* restore */
```
