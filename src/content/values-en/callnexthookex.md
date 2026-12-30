---
title: "CallNextHookEx Values"
api: "CallNextHookEx"
slug_ref: "callnexthookex"
---

All the values used on this page are collected here — no need to look elsewhere.

## idHook — all WH_* hook types

| Name | Hex | Meaning |
|---|---|---|
| `WH_MSGFILTER` | `0xFFFFFFFF (-1)` | Intercept dialog/menu/scrollbar messages |
| `WH_JOURNALRECORD` | `0x0 (0)` | Record all keyboard/mouse input |
| `WH_JOURNALPLAYBACK` | `0x1 (1)` | Play back recorded input |
| `WH_KEYBOARD` | `0x2 (2)` | Keyboard messages (per thread) |
| `WH_GETMESSAGE` | `0x3 (3)` | Messages received by GetMessage/PeekMessage |
| `WH_CALLWNDPROC` | `0x4 (4)` | Messages about to be sent to a window procedure (before they arrive) |
| `WH_CBT` | `0x5 (5)` | CBT events such as window creation/destruction/moving |
| `WH_SYSMSGFILTER` | `0x6 (6)` | Dialog/menu messages for the whole system |
| `WH_MOUSE` | `0x7 (7)` | Mouse messages (per thread) |
| `WH_HARDWARE` | `0x8 (8)` | Hardware messages (legacy) |
| `WH_DEBUG` | `0x9 (9)` | For debugging other hooks |
| `WH_SHELL` | `0xA (10)` | Shell events (window appearing/disappearing, etc.) |
| `WH_FOREGROUNDIDLE` | `0xB (11)` | When the foreground thread is idle |
| `WH_CALLWNDPROCRET` | `0xC (12)` | After a window procedure returns |
| `WH_KEYBOARD_LL` | `0xD (13)` | All keyboard input (low-level, global) — keyloggers use this |
| `WH_MOUSE_LL` | `0xE (14)` | All mouse input (low-level, global) |

For a global hook (dwThreadId = 0), the callback must live in a DLL — the two low-level (LL) hooks, however, work with a callback in your own exe.

## The callback's nCode — HC_* values

| Name | Hex | Meaning |
|---|---|---|
| `HC_ACTION` | `0x0 (0)` | Normal — wParam/lParam contain the information |
| `HC_GETNEXT` | `0x1 (1)` | Get the next message (journal playback) |
| `HC_SKIP` | `0x2 (2)` | Skip this message (journal playback) |
| `HC_NOREMOVE / HC_NOREM` | `0x3 (3)` | Look at the message without removing it from the queue |
| `HC_SYSMODALON` | `0x4 (4)` | A system modal dialog has appeared |
| `HC_SYSMODALOFF` | `0x5 (5)` | A system modal dialog has disappeared |

If nCode is less than 0, do not handle it yourself — pass it straight on to CallNextHookEx.
