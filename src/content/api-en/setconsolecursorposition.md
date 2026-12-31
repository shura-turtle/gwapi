---
name: SetConsoleCursorPosition
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Moves the cursor to a position (column, row) in the console.
  Text written next starts there.
why_use: >-
  Used to redraw a progress bar in place, or draw menus/TUIs.
related: [GetConsoleScreenBufferInfo, FillConsoleOutputCharacterW, WriteConsoleW]
pitfalls:
  - "Positions are 0-based — (0,0) is the top-left corner. Outside the buffer it fails."
  - "Y is a buffer row (including scrollback), which may differ from the visible window row. Account for srWindow.Top."
keywords: [console, cursor, position, move cursor]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetConsoleCursorPosition(
  HANDLE hConsoleOutput,
  COORD  dwCursorPosition
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| dwCursorPosition | <span class="sal sal-in">[in]</span> | COORD | Where to put the cursor (X column, Y row, 0-based) |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `COORD` | Struct giving a position in the console (X = column, Y = row), two SHORTs. Counting starts at 0 |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`. `ERROR_INVALID_PARAMETER` (87) outside the buffer.

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
COORD pos = {0, 0};
SetConsoleCursorPosition(hOut, pos);  /* back to top-left */
```
