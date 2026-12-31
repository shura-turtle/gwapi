---
title: "MessageBoxIndirectW values"
api: "MessageBoxIndirectW"
slug_ref: "messageboxindirectw"
---

All the values used on this page are collected here — no need to look anywhere else.

## MSGBOXPARAMSW struct — fields

| Name | Hex | Meaning |
|---|---|---|
| `cbSize` | `-` | Struct size — fill with `sizeof(MSGBOXPARAMSW)` |
| `hwndOwner` | `-` | Owner window (NULL if none) |
| `hInstance` | `-` | Program handle holding icon/string resources |
| `lpszText` | `-` | Text inside the box |
| `lpszCaption` | `-` | Title text |
| `dwStyle` | `-` | Button/icon flags (MB_*) — same as MessageBoxW uType |
| `lpszIcon` | `-` | Your icon name (only with MB_USERICON) |
| `dwContextHelpId` | `-` | Context ID for Help |
| `lpfnMsgBoxCallback` | `-` | Callback called when Help is pressed |
| `dwLanguageId` | `-` | Button text language (0 = default) |

## dwStyle (MB_*) — common ones

| Name | Hex | Meaning |
|---|---|---|
| `MB_OK` | `0x00000000` | One OK button |
| `MB_OKCANCEL` | `0x00000001` | OK + Cancel |
| `MB_YESNO` | `0x00000004` | Yes + No |
| `MB_ICONERROR` | `0x00000010` | Red error icon |
| `MB_ICONQUESTION` | `0x00000020` | Question-mark icon |
| `MB_ICONWARNING` | `0x00000030` | Yellow warning icon |
| `MB_ICONINFORMATION` | `0x00000040` | Blue information icon |
| `MB_USERICON` | `0x00000080` | Use your own icon |
| `MB_HELP` | `0x00004000` | Add a Help button |
| `MB_TOPMOST` | `0x00040000` | Always on top |

## Return value — ID_* of the clicked button

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | OK clicked |
| `IDCANCEL` | `2` | Cancel / Esc / X |
| `IDYES` | `6` | Yes |
| `IDNO` | `7` | No |
| `IDHELP` | `9` | Help clicked (callback also runs) |

