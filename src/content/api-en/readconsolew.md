---
name: ReadConsoleW
dll: kernel32.dll
header: consoleapi.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Reads Unicode text typed by the user from the console.
  In normal line mode it returns only after Enter is pressed.
why_use: >-
  Used to read Myanmar/Unicode input without code page corruption. scanf/gets depend on the code page.
related: [WriteConsoleW, GetStdHandle, ReadFile, SetConsoleMode]
pitfalls:
  - "In line mode the returned text includes \r\n — strip it yourself."
  - "Fails if input is redirected (from a file/pipe) — use ReadFile then."
  - "Buffer size is in characters, not bytes."
keywords: [console, read, unicode input, keyboard]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReadConsoleW(
  HANDLE                        hConsoleInput,
  LPVOID                        lpBuffer,
  DWORD                         nNumberOfCharsToRead,
  LPDWORD                       lpNumberOfCharsRead,
  PCONSOLE_READCONSOLE_CONTROL   pInputControl
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleInput | <span class="sal sal-in">[in]</span> | HANDLE | Console input handle — normally `GetStdHandle(STD_INPUT_HANDLE)` |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Buffer that receives the text read |
| nNumberOfCharsToRead | <span class="sal sal-in">[in]</span> | DWORD | Buffer size in characters |
| lpNumberOfCharsRead | <span class="sal sal-out">[out]</span> | LPDWORD | How many characters were actually read (including \r\n) |
| pInputControl | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PCONSOLE_READCONSOLE_CONTROL | Special settings. Normally `NULL` |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPVOID` | Pointer that can point to any data type. The API itself knows the type |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |
| `LPDWORD` | Address of a DWORD. The API writes the result number there (an out parameter) |
| `PCONSOLE_READCONSOLE_CONTROL` | Address of a special-settings struct for ReadConsole. Normally just NULL |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
WCHAR buf[256];
DWORD read;
ReadConsoleW(GetStdHandle(STD_INPUT_HANDLE),
             buf, 255, &read, NULL);
buf[read] = L'\0';  /* strip \r\n yourself */
```
