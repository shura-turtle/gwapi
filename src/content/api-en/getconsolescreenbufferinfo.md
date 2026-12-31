---
name: GetConsoleScreenBufferInfo
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Fills a struct with console screen buffer info — size, cursor
  position, current color, and the visible window rectangle.
why_use: >-
  Used to learn the terminal width for centering text, save the old color, or remember the cursor position.
related: [SetConsoleTextAttribute, SetConsoleCursorPosition, FillConsoleOutputCharacterW]
pitfalls:
  - "dwSize is the whole buffer (including scrollback); srWindow is the visible part — for width use srWindow.Right-Left+1."
  - "Fails if the handle is not a console (redirected)."
keywords: [console, screen buffer, cursor, size, width]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetConsoleScreenBufferInfo(
  HANDLE                        hConsoleOutput,
  PCONSOLE_SCREEN_BUFFER_INFO    lpConsoleScreenBufferInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hConsoleOutput | <span class="sal sal-in">[in]</span> | HANDLE | Console output handle |
| lpConsoleScreenBufferInfo | <span class="sal sal-out">[out]</span> | PCONSOLE_SCREEN_BUFFER_INFO | Address of the struct that receives the info |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### CONSOLE_SCREEN_BUFFER_INFO field များ / fields

| Name | Hex | Meaning |
|---|---|---|
| `dwSize` | `COORD` | Whole buffer size (columns x rows) |
| `dwCursorPosition` | `COORD` | Current cursor position (0-based) |
| `wAttributes` | `WORD` | Current text/background color |
| `srWindow` | `SMALL_RECT` | Visible window rectangle (Left/Top/Right/Bottom) |
| `dwMaximumWindowSize` | `COORD` | Largest possible window size |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the object itself — a number saying "I will use this". Types cannot be mixed even if numbers match. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `PCONSOLE_SCREEN_BUFFER_INFO` | Address of a struct holding console screen buffer info (size, cursor position, colors) |

## Return value

`TRUE` on success, `FALSE` on failure — check `GetLastError()`.

## Example

```c
CONSOLE_SCREEN_BUFFER_INFO info;
HANDLE hOut = GetStdHandle(STD_OUTPUT_HANDLE);
if (GetConsoleScreenBufferInfo(hOut, &info)) {
    int width = info.srWindow.Right - info.srWindow.Left + 1;
    printf("width=%d cursor=(%d,%d)\n", width,
           info.dwCursorPosition.X, info.dwCursorPosition.Y);
}
```
