---
title: "SetConsoleMode values"
api: "SetConsoleMode"
slug_ref: "setconsolemode"
---

All the values used on this page are collected here — no need to look elsewhere.

## Input handle mode flags

| Name | Hex | Meaning |
|---|---|---|
| `ENABLE_PROCESSED_INPUT` | `0x0001` | System handles Ctrl+C (becomes a signal) |
| `ENABLE_LINE_INPUT` | `0x0002` | ReadConsole returns only after Enter (line mode) |
| `ENABLE_ECHO_INPUT` | `0x0004` | Typed characters echo on screen (needs LINE_INPUT) |
| `ENABLE_WINDOW_INPUT` | `0x0008` | Receive window-resize events |
| `ENABLE_MOUSE_INPUT` | `0x0010` | Receive mouse events |
| `ENABLE_INSERT_MODE` | `0x0020` | Insert mode (takes effect with EXTENDED_FLAGS) |
| `ENABLE_QUICK_EDIT_MODE` | `0x0040` | Select/copy text with the mouse (with EXTENDED_FLAGS) |
| `ENABLE_EXTENDED_FLAGS` | `0x0080` | Required for INSERT/QUICK_EDIT flags to take effect |
| `ENABLE_AUTO_POSITION` | `0x0100` | Auto-position the window (with EXTENDED_FLAGS) |
| `ENABLE_VIRTUAL_TERMINAL_INPUT` | `0x0200` | Keys arrive as VT escape sequences |

## Output handle mode flags

| Name | Hex | Meaning |
|---|---|---|
| `ENABLE_PROCESSED_OUTPUT` | `0x0001` | Control characters like \b, \t, \n are interpreted |
| `ENABLE_WRAP_AT_EOL_OUTPUT` | `0x0002` | Wrap to the next line at end of line |
| `ENABLE_VIRTUAL_TERMINAL_PROCESSING` | `0x0004` | ANSI/VT escape sequences (colors, cursor) work |
| `DISABLE_NEWLINE_AUTO_RETURN` | `0x0008` | No automatic carriage return on wrap (with VT_PROCESSING) |
| `ENABLE_LVB_GRID_WORLDWIDE` | `0x0010` | LVB grid attributes work (with VT_PROCESSING) |

Example ANSI colors — read the old output mode and write back `mode | ENABLE_VIRTUAL_TERMINAL_PROCESSING`. Password — clear `ENABLE_ECHO_INPUT` from the input mode with `mode & ~ENABLE_ECHO_INPUT`.
