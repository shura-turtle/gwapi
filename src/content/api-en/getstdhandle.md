---
name: GetStdHandle
dll: kernel32.dll
header: processenv.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Gets the process's standard input/output/error handle.
  Most console APIs start from this handle.
why_use: >-
  Whenever WriteConsoleW/ReadConsoleW/SetConsoleMode need a console handle, you get it here.
related: [SetStdHandle, WriteConsoleW, ReadConsoleW, GetFileType]
pitfalls:
  - "Do not CloseHandle the returned handle — you do not own it; the whole process shares it."
  - "If redirected, the handle is a file/pipe, not a console — console APIs will fail. Check with GetFileType."
  - "Returns INVALID_HANDLE_VALUE on failure, and can return NULL if there is no std device — check both."
keywords: [console, stdin, stdout, stderr, standard handle]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE GetStdHandle(
  DWORD nStdHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| nStdHandle | <span class="sal sal-in">[in]</span> | DWORD | Which standard handle — one of the values below |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### nStdHandle တန်ဖိုးများ / values

| Name | Hex | Meaning |
|---|---|---|
| `STD_INPUT_HANDLE` | `-10 (0xFFFFFFF6)` | Keyboard input (stdin) |
| `STD_OUTPUT_HANDLE` | `-11 (0xFFFFFFF5)` | Screen output (stdout) |
| `STD_ERROR_HANDLE` | `-12 (0xFFFFFFF4)` | Error output (stderr) |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

Returns the handle. `INVALID_HANDLE_VALUE` on failure; may be `NULL` if there is no std device.

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
HANDLE hIn  = GetStdHandle(STD_INPUT_HANDLE);
HANDLE hErr = GetStdHandle(STD_ERROR_HANDLE);
```
