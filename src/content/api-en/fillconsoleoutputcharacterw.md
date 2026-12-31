---
name: FillConsoleOutputCharacterW
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Fills a run of console cells starting at a position with one
  repeated character. Commonly used to clear the screen.
why_use: >-
  Used to clear the whole screen by filling with spaces (like cls), or to draw lines.
related: [GetConsoleScreenBufferInfo, SetConsoleCursorPosition, WriteConsoleW]
pitfalls:
  - "Does not change colors (attributes) — also call FillConsoleOutputAttribute to clear colors."
  - "Does not move the cursor — after clearing, reset it to (0,0) with SetConsoleCursorPosition."
keywords: [console, clear screen, fill, cls]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL FillConsoleOutputCharacterW(
  HANDLE  hConsoleOutput,
  WCHAR   cCharacter,
  DWORD   nLength,
  COORD   dwWriteCoord,
  LPDWORD lpNumberOfCharsWritten
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| cCharacter | <span class="sal sal-in">[in]</span> | WCHAR | Character to fill with. `L' '` (space) to clear |
| nLength | <span class="sal sal-in">[in]</span> | DWORD | Number of cells to fill |
| dwWriteCoord | <span class="sal sal-in">[in]</span> | COORD | Starting position (X column, Y row) |
| lpNumberOfCharsWritten | <span class="sal sal-out">[out]</span> | LPDWORD | Receives how many cells were actually filled |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `WCHAR` | One Unicode character (2 bytes). E.g. `L' '` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Used for flags, sizes, and error codes |
| `COORD` | Struct giving a position in the console (X = column, Y = row), two SHORTs. Counting starts at 0 |
| `LPDWORD` | Address of a DWORD. The API writes the result number there (an out parameter) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
CONSOLE_SCREEN_BUFFER_INFO info;
GetConsoleScreenBufferInfo(hOut, &info);
DWORD cells = info.dwSize.X * info.dwSize.Y;
COORD home = {0, 0};
DWORD done;
FillConsoleOutputCharacterW(hOut, L' ', cells, home, &done);
SetConsoleCursorPosition(hOut, home);
```
