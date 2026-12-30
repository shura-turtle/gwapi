---
title: "MessageBoxW values"
api: "MessageBoxW"
slug_ref: "messageboxw"
---

All the values used on this page are collected here — no need to look anywhere else.

## uType (part 1) — button type (pick one)

| Name | Hex | Meaning |
|---|---|---|
| `MB_OK` | `0x00000000` | One OK button |
| `MB_OKCANCEL` | `0x00000001` | OK + Cancel |
| `MB_ABORTRETRYIGNORE` | `0x00000002` | Abort + Retry + Ignore |
| `MB_YESNOCANCEL` | `0x00000003` | Yes + No + Cancel |
| `MB_YESNO` | `0x00000004` | Yes + No |
| `MB_RETRYCANCEL` | `0x00000005` | Retry + Cancel |
| `MB_CANCELTRYCONTINUE` | `0x00000006` | Cancel + Try Again + Continue |

## uType (part 2) — icon (pick one)

| Name | Hex | Meaning |
|---|---|---|
| `MB_ICONHAND / MB_ICONERROR / MB_ICONSTOP` | `0x00000010` | Red stop/error icon |
| `MB_ICONQUESTION` | `0x00000020` | Question-mark icon |
| `MB_ICONEXCLAMATION / MB_ICONWARNING` | `0x00000030` | Yellow warning icon |
| `MB_ICONASTERISK / MB_ICONINFORMATION` | `0x00000040` | Blue information icon |
| `MB_USERICON` | `0x00000080` | Use your own icon |

## uType (part 3) — default selected button

| Name | Hex | Meaning |
|---|---|---|
| `MB_DEFBUTTON1` | `0x00000000` | First button (default) |
| `MB_DEFBUTTON2` | `0x00000100` | Second button |
| `MB_DEFBUTTON3` | `0x00000200` | Third button |
| `MB_DEFBUTTON4` | `0x00000300` | Fourth button |

## uType (part 4) — modality and other flags

| Name | Hex | Meaning |
|---|---|---|
| `MB_APPLMODAL` | `0x00000000` | Blocks only this program's windows (default) |
| `MB_SYSTEMMODAL` | `0x00001000` | Stays on top of all windows |
| `MB_TASKMODAL` | `0x00002000` | Blocks all windows of this thread |
| `MB_HELP` | `0x00004000` | Add a Help button |
| `MB_NOFOCUS` | `0x00008000` | Do not take focus |
| `MB_SETFOREGROUND` | `0x00010000` | Bring to the foreground |
| `MB_DEFAULT_DESKTOP_ONLY` | `0x00020000` | Show only on the default desktop |
| `MB_TOPMOST` | `0x00040000` | Always on top (WS_EX_TOPMOST) |
| `MB_RIGHT` | `0x00080000` | Right-align the text |
| `MB_RTLREADING` | `0x00100000` | For languages read right-to-left |
| `MB_SERVICE_NOTIFICATION` | `0x00200000` | For showing on the desktop from a service (from session 0) |
| `MB_SERVICE_NOTIFICATION_NT3X` | `0x00040000` | Same value as MB_TOPMOST (legacy name) |

For example `MB_YESNO | MB_ICONQUESTION | MB_DEFBUTTON2` = `0x00000124`.

## Return value — ID_* of the clicked button

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `0x1 (1)` | OK clicked |
| `IDCANCEL` | `0x2 (2)` | Cancel clicked / Esc / X closed |
| `IDABORT` | `0x3 (3)` | Abort |
| `IDRETRY` | `0x4 (4)` | Retry |
| `IDIGNORE` | `0x5 (5)` | Ignore |
| `IDYES` | `0x6 (6)` | Yes |
| `IDNO` | `0x7 (7)` | No |
| `IDCLOSE` | `0x8 (8)` | Close |
| `IDHELP` | `0x9 (9)` | Help |
| `IDTRYAGAIN` | `0xA (10)` | Try Again |
| `IDCONTINUE` | `0xB (11)` | Continue |
| `IDTIMEOUT` | `0x7D00 (32000)` | Timed out in MessageBoxTimeout |

Returns 0 on failure.
