---
title: "WTSSendMessageW တန်ဖိုးများ"
api: "WTSSendMessageW"
slug_ref: "wtssendmessagew"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## Style — MB_* (တွဲသုံးလို့ရတယ်)

| Name | Hex | Meaning |
|---|---|---|
| `MB_OK` | `0x00000000` | OK ခလုတ်ပဲ |
| `MB_OKCANCEL` | `0x00000001` | OK + Cancel |
| `MB_ABORTRETRYIGNORE` | `0x00000002` | Abort + Retry + Ignore |
| `MB_YESNOCANCEL` | `0x00000003` | Yes + No + Cancel |
| `MB_YESNO` | `0x00000004` | Yes + No |
| `MB_RETRYCANCEL` | `0x00000005` | Retry + Cancel |
| `MB_ICONERROR` | `0x00000010` | အနီရောင် error icon |
| `MB_ICONQUESTION` | `0x00000020` | မေးခွန်း icon |
| `MB_ICONWARNING` | `0x00000030` | အဝါရောင် သတိပေး icon |
| `MB_ICONINFORMATION` | `0x00000040` | အချက်အလက် icon |

## pResponse အဖြေများ

| Name | Hex | Meaning |
|---|---|---|
| `IDOK` | `1` | OK နှိပ်တယ် |
| `IDCANCEL` | `2` | Cancel နှိပ်တယ် |
| `IDABORT` | `3` | Abort နှိပ်တယ် |
| `IDRETRY` | `4` | Retry နှိပ်တယ် |
| `IDIGNORE` | `5` | Ignore နှိပ်တယ် |
| `IDYES` | `6` | Yes နှိပ်တယ် |
| `IDNO` | `7` | No နှိပ်တယ် |
| `IDTIMEOUT` | `32000` | Timeout ကုန်သွားတယ်၊ ဘယ်သူမှ မနှိပ်ဘူး |
| `IDASYNC` | `32001` | bWait=FALSE မို့ အဖြေ မစောင့်ဘဲ ပြန်လာတယ် |
