---
title: "SetConsoleTextAttribute values"
api: "SetConsoleTextAttribute"
slug_ref: "setconsoletextattribute"
---

All the values used on this page are collected here — no need to look elsewhere.

## wAttributes color flags

| Name | Hex | Meaning |
|---|---|---|
| `FOREGROUND_BLUE` | `0x0001` | Text color blue |
| `FOREGROUND_GREEN` | `0x0002` | Text color green |
| `FOREGROUND_RED` | `0x0004` | Text color red |
| `FOREGROUND_INTENSITY` | `0x0008` | Text color bright/intense |
| `BACKGROUND_BLUE` | `0x0010` | Background blue |
| `BACKGROUND_GREEN` | `0x0020` | Background green |
| `BACKGROUND_RED` | `0x0040` | Background red |
| `BACKGROUND_INTENSITY` | `0x0080` | Background bright/intense |
| `COMMON_LVB_LEADING_BYTE` | `0x0100` | DBCS leading byte (rarely used) |
| `COMMON_LVB_TRAILING_BYTE` | `0x0200` | DBCS trailing byte (rarely used) |
| `COMMON_LVB_GRID_HORIZONTAL` | `0x0400` | Top grid line (LVB) |
| `COMMON_LVB_GRID_LVERTICAL` | `0x0800` | Left grid line (LVB) |
| `COMMON_LVB_GRID_RVERTICAL` | `0x1000` | Right grid line (LVB) |
| `COMMON_LVB_REVERSE_VIDEO` | `0x4000` | Swap text/background colors |
| `COMMON_LVB_UNDERSCORE` | `0x8000` | Underline |

Combining — bright red text = `FOREGROUND_RED | FOREGROUND_INTENSITY`. Yellow = `FOREGROUND_RED | FOREGROUND_GREEN`. White = `FOREGROUND_RED | FOREGROUND_GREEN | FOREGROUND_BLUE`. Default gray = `0x07`.
