---
title: "GetWindowLongPtrW values"
api: "GetWindowLongPtrW"
slug_ref: "getwindowlongptrw"
---

All the values used on this page are collected here — no need to look anywhere else.

## nIndex — which value to read

| Name | Hex | Meaning |
|---|---|---|
| `GWL_STYLE` | `-16` | Window style (WS_*) |
| `GWL_EXSTYLE` | `-20` | Extended style (WS_EX_*) |
| `GWL_ID` | `-12` | Child window ID |
| `GWLP_WNDPROC` | `-4` | Address of the WndProc function |
| `GWLP_HINSTANCE` | `-6` | Program instance handle |
| `GWLP_HWNDPARENT` | `-8` | Parent window handle |
| `GWLP_USERDATA` | `-21` | Your own stored data (often a pointer) |
| `DWL_MSGRESULT` | `0` | Dialog: message result (dialogs only) |
| `DWLP_DLGPROC` | `4` | Dialog: DlgProc address (dialogs only) |
| `DWLP_USER` | `8` | Dialog: your own data (dialogs only) |

