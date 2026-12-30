---
name: RemoveDirectoryW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Folder တစ်ခုကို ဖျက်တာ။ ဒါပေမယ့် folder က အလွတ်ဖြစ်နေမှ ရတယ် —
  အထဲမှာ ဖိုင်ရှိနေရင် ကျမယ်။
why_use: >-
  ကိုယ်ဆောက်ထားတဲ့ temp folder ရှင်းတာ၊ install/uninstall အချိန် folder ဖျက်တာ။
  အထဲကဖိုင်တွေ အရင်ဖျက်ပြီးမှ ဒါကိုခေါ်ရတယ်။
related: [CreateDirectoryW, DeleteFileW, FindFirstFileW]
pitfalls:
  - "Folder မလွတ်ရင် ERROR_DIR_NOT_EMPTY (145) နဲ့ ကျတယ် — အထဲကဟာတွေ အရင်ရှင်းရတယ်။"
  - "Read-only attribute ရှိတဲ့ folder ဆိုရင် အရင် SetFileAttributesW နဲ့ ဖြုတ်ရတတ်တယ်။"
  - "လက်ရှိ working directory ဖြစ်နေတဲ့ folder ကို ဖျက်လို့မရဘူး။"
keywords: [remove directory, folder ဖျက်, rmdir, RemoveDirectoryA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL RemoveDirectoryW(
  LPCWSTR lpPathName
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpPathName | LPCWSTR | ဖျက်မယ့် folder လမ်းကြောင်း။ ဥပမာ `L"C:\\data\\temp"` |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ဆက်စပ် error code များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `ERROR_DIR_NOT_EMPTY` | `0x91 (145)` | Folder မလွတ်ဘူး |
| `ERROR_FILE_NOT_FOUND` | `0x2 (2)` | မတွေ့ဘူး |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | ခွင့်မပြုဘူး |
| `ERROR_CURRENT_DIRECTORY` | `0x10 (16)` | Current directory ဖြစ်နေတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။ အများဆုံးကျ — folder မလွတ်တာ (145)၊ မရှိတာ (`ERROR_FILE_NOT_FOUND` 2)၊ access မရတာ (5)။

## Example

```c
if (!RemoveDirectoryW(L"C:\\data\\temp")) {
    printf("fail: %lu\n", GetLastError());
}
```
