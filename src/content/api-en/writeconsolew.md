---
name: WriteConsoleW
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Writes Unicode text directly to the console screen.
  Unlike WriteFile, it only works on a console.
why_use: >-
  Used to print Myanmar/Unicode text correctly without code page problems. printf depends on the code page and can garble text.
related: [ReadConsoleW, GetStdHandle, WriteFile, SetConsoleOutputCP]
pitfalls:
  - "Fails if output is redirected to a file/pipe (ERROR_INVALID_HANDLE 6) — use WriteFile then. Check with GetFileType first."
  - "The count is in characters, not bytes."
keywords: [console, write, unicode output, print]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WriteConsoleW(
  HANDLE       hConsoleOutput,
  const VOID*  lpBuffer,
  DWORD        nNumberOfCharsToWrite,
  LPDWORD      lpNumberOfCharsWritten,
  LPVOID       lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle — normally `GetStdHandle(STD_OUTPUT_HANDLE)` |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPVOID | The Unicode text to write |
| nNumberOfCharsToWrite | <span class="sal sal-in">[in]</span> | DWORD | Number of characters to write (not bytes) |
| lpNumberOfCharsWritten | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Receives how many characters were actually written. NULL if not needed |
| lpReserved | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Always pass `NULL` |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPVOID` | Pointer that can point to any data type. The API itself knows the type |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |
| `LPDWORD` | Address of a DWORD. The API writes the result number there (an out parameter) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`. `ERROR_INVALID_HANDLE` (6) when redirected.

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
const WCHAR* msg = L"\u1019\u1004\u103a\u1002\u101c\u102c\u1015\u102c\n";
DWORD written;
WriteConsoleW(hOut, msg, (DWORD)wcslen(msg), &written, NULL);
```
