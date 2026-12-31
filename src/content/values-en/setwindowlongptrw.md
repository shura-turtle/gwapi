---
title: "SetWindowLongPtrW values"
api: "SetWindowLongPtrW"
slug_ref: "setwindowlongptrw"
---

All the values used on this page are collected here — no need to look anywhere else.

## nIndex — which value to change

| Name | Hex | Meaning |
|---|---|---|
| `GWL_STYLE` | `-16` | Window style (WS_*) |
| `GWL_EXSTYLE` | `-20` | Extended style (WS_EX_*) |
| `GWL_ID` | `-12` | Child window ID |
| `GWLP_WNDPROC` | `-4` | New WndProc (subclassing) |
| `GWLP_HINSTANCE` | `-6` | Program instance handle |
| `GWLP_HWNDPARENT` | `-8` | Parent window handle |
| `GWLP_USERDATA` | `-21` | Your own data to store (often a pointer) |
| `DWL_MSGRESULT` | `0` | Dialog: message result (dialogs only) |
| `DWLP_DLGPROC` | `4` | Dialog: new DlgProc (dialogs only) |
| `DWLP_USER` | `8` | Dialog: your own data (dialogs only) |

