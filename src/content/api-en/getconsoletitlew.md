---
name: GetConsoleTitleW
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Copies the console window's current title text into your buffer.
why_use: >-
  Used to save the old title and restore it when done.
related: [SetConsoleTitleW, GetConsoleWindow]
pitfalls:
  - "A small buffer truncates the title — give a generous size like MAX_PATH (260)."
  - "The return value is the number of characters copied (excluding \0). 0 means failure or an empty title."
keywords: [console, title, get title]
last_updated: "2026-12-31"
---

## Prototype

```c
DWORD GetConsoleTitleW(
  LPWSTR lpConsoleTitle,
  DWORD  nSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpConsoleTitle | <span class="sal sal-out">[out]</span> | LPWSTR | Buffer that receives the title |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer size in characters, not bytes |

## Terms

| Term | Explanation |
|---|---|
| `LPWSTR` | Address of a writable Unicode string buffer. The API writes text into it |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

Returns the number of characters copied. `0` on failure — check `GetLastError()`.

## Example

```c
WCHAR title[MAX_PATH];
DWORD n = GetConsoleTitleW(title, MAX_PATH);
if (n) wprintf(L"title: %s\n", title);
```
