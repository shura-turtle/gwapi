---
name: SetConsoleTitleW
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Changes the text in the console window's title bar.
why_use: >-
  Used to show program status (e.g. progress %) in the title, or to tell your window apart from many others.
related: [GetConsoleTitleW, GetConsoleWindow, AllocConsole]
pitfalls:
  - "This changes only the window title — not the process name or command line."
  - "Under Windows Terminal the terminal itself may own the title — the change may not show."
keywords: [console, title, window title]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleTitleW(
  LPCWSTR lpConsoleTitle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpConsoleTitle | <span class="sal sal-in">[in]</span> | LPCWSTR | The new title text. E.g. `L"My App - 50%"` |

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it. The string must end with `\0` |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
SetConsoleTitleW(L"Backup - 50% done");
```
