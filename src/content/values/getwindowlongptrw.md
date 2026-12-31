---
title: "GetWindowLongPtrW တန်ဖိုးများ"
api: "GetWindowLongPtrW"
slug_ref: "getwindowlongptrw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## nIndex — ဘယ်တန်ဖိုး ဖတ်မလဲ

| Name | Hex | Meaning |
|---|---|---|
| `GWL_STYLE` | `-16` | Window style (WS_*) |
| `GWL_EXSTYLE` | `-20` | အပို style (WS_EX_*) |
| `GWL_ID` | `-12` | Child window ရဲ့ ID |
| `GWLP_WNDPROC` | `-4` | WndProc function ရဲ့ လိပ်စာ |
| `GWLP_HINSTANCE` | `-6` | Program instance handle |
| `GWLP_HWNDPARENT` | `-8` | မိဘ window handle |
| `GWLP_USERDATA` | `-21` | ကိုယ်ထည့်ထားတဲ့ data (pointer သိမ်းလေ့ရှိ) |
| `DWL_MSGRESULT` | `0` | Dialog: message ရလဒ် (dialog မှာပဲ) |
| `DWLP_DLGPROC` | `4` | Dialog: DlgProc လိပ်စာ (dialog မှာပဲ) |
| `DWLP_USER` | `8` | Dialog: ကိုယ်ထည့်ထားတဲ့ data (dialog မှာပဲ) |

