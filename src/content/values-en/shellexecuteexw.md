---
title: "ShellExecuteExW Values"
api: "ShellExecuteExW"
slug_ref: "shellexecuteexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## lpOperation — verb strings

| Name | Value | Meaning |
|---|---|---|
| `open` | `L"open"` | Open (normal) |
| `edit` | `L"edit"` | Open with an editor |
| `explore` | `L"explore"` | Open a folder in Explorer |
| `find` | `L"find"` | Find |
| `print` | `L"print"` | Print |
| `runas` | `L"runas"` | Run as admin (UAC prompts) |
| `NULL` | `NULL` | Use the default verb |

## nShowCmd — SW_* values

| Name | Hex | Meaning |
|---|---|---|
| `SW_HIDE` | `0x0` | Hide |
| `SW_SHOWNORMAL` | `0x1` | Show normally |
| `SW_SHOWMINIMIZED` | `0x2` | Show minimized |
| `SW_SHOWMAXIMIZED` | `0x3` | Show maximized |
| `SW_SHOWNOACTIVATE` | `0x4` | Show, don't take focus |
| `SW_SHOW` | `0x5` | Show |
| `SW_MINIMIZE` | `0x6` | Minimize |
| `SW_SHOWMINNOACTIVE` | `0x7` | Show minimized, don't take focus |
| `SW_SHOWNA` | `0x8` | Show, don't take focus |
| `SW_RESTORE` | `0x9` | Restore to its original state |
| `SW_SHOWDEFAULT` | `0xA` | Show with the default |

## Return value — greater than 32 means success, smaller means error

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Out of memory/resources |
| `SE_ERR_FNF` | `0x2 (2)` | File not found |
| `SE_ERR_PNF` | `0x3 (3)` | Path not found |
| `SE_ERR_ACCESSDENIED` | `0x5 (5)` | Access denied |
| `SE_ERR_OOM` | `0x8 (8)` | Not enough memory |
| `SE_ERR_DLLNOTFOUND` | `0x20 (32)` | DLL not found |
| `SE_ERR_SHARE` | `0x1A (26)` | Sharing violation |
| `SE_ERR_ASSOCINCOMPLETE` | `0x1B (27)` | File association is incomplete |
| `SE_ERR_DDETIMEOUT` | `0x1C (28)` | DDE timeout |
| `SE_ERR_DDEFAIL` | `0x1D (29)` | DDE failed |
| `SE_ERR_DDEBUSY` | `0x1E (30)` | DDE is busy |
| `SE_ERR_NOASSOC` | `0x1F (31)` | No program to open this file type |

## SHELLEXECUTEINFOW.fMask — SEE_MASK_* flags (complete)

| Name | Hex | Meaning |
|---|---|---|
| `SEE_MASK_DEFAULT` | `0x00000000` | Default |
| `SEE_MASK_CLASSNAME` | `0x00000001` | Use the class name |
| `SEE_MASK_CLASSKEY` | `0x00000003` | Use the class key |
| `SEE_MASK_IDLIST` | `0x00000004` | Use the ID list |
| `SEE_MASK_INVOKEIDLIST` | `0x0000000C` | Invoke a context menu verb |
| `SEE_MASK_ICON` | `0x00000010` | Use the icon (legacy) |
| `SEE_MASK_HOTKEY` | `0x00000020` | Use the hotkey |
| `SEE_MASK_NOCLOSEPROCESS` | `0x00000040` | Return the process handle (don't close it) |
| `SEE_MASK_CONNECTNETDRV` | `0x00000080` | Connect the network drive |
| `SEE_MASK_NOASYNC` | `0x00000100` | Don't do it asynchronously |
| `SEE_MASK_FLAG_DDEWAIT` | `0x00000100` | Wait for DDE |
| `SEE_MASK_DOENVSUBST` | `0x00000200` | Expand environment variables |
| `SEE_MASK_FLAG_NO_UI` | `0x00000400` | Don't show an error dialog |
| `SEE_MASK_UNICODE` | `0x00004000` | Unicode |
| `SEE_MASK_NO_CONSOLE` | `0x00008000` | Don't create a console |
| `SEE_MASK_ASYNCOK` | `0x00100000` | Async is OK |
| `SEE_MASK_HMONITOR` | `0x00200000` | Use the monitor handle |
| `SEE_MASK_NOZONECHECKS` | `0x00800000` | Skip zone checks |
| `SEE_MASK_NOQUERYCLASSSTORE` | `0x01000000` | Don't query the class store |
| `SEE_MASK_WAITFORINPUTIDLE` | `0x02000000` | Wait for input idle |
| `SEE_MASK_FLAG_LOG_USAGE` | `0x04000000` | Log usage |
