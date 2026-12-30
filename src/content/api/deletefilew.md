---
name: DeleteFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်တစ်ဖိုင်ကို ဖျက်တာ။ Recycle Bin ကို မသွားဘူး — တန်းပျောက်တယ်။
why_use: >-
  Temp ဖိုင်ရှင်းတာ၊ မလိုတော့တဲ့ data ဖျက်တာ။ Folder ဖျက်ချင်ရင် ဒါမဟုတ်ဘူး —
  RemoveDirectoryW သုံးရတယ်။
related: [CreateFileW, MoveFileExW, CopyFileW, RemoveDirectoryW]
pitfalls:
  - "တခြား program က ဖွင့်ထားတဲ့ ဖိုင်ကို ဖျက်လို့မရဘူး — ERROR_SHARING_VIOLATION (32) ကျတယ်။ ကိုယ့် handle ပိတ်ဖို့ မေ့နေတာလည်း ဖြစ်တတ်တယ်။"
  - "Read-only attribute ရှိတဲ့ ဖိုင်ကို ဖျက်လို့မရဘူး — အရင် SetFileAttributesW နဲ့ attribute ဖြုတ်ရတယ်။"
  - "Recycle Bin မသွားလို့ ပြန်ယူလို့မရဘူး။ Path သေချာစစ်ပြီးမှ ခေါ်။"
keywords: [delete, ဖျက်, remove, file, DeleteFileA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeleteFileW(
  LPCWSTR lpFileName
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpFileName | LPCWSTR | ဖျက်မယ့် ဖိုင်လမ်းကြောင်း (Unicode) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ဆက်စပ် error code များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `ERROR_FILE_NOT_FOUND` | `0x2 (2)` | ဖိုင် မတွေ့ဘူး |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | ခွင့်မပြုဘူး (read-only / သုံးနေတုန်း) |
| `ERROR_SHARING_VIOLATION` | `0x20 (32)` | တခြား program ဖွင့်ထားတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။ ဖိုင်မရှိရင် `ERROR_FILE_NOT_FOUND` (2)။

## Example

```c
if (!DeleteFileW(L"C:\\temp\\old.log")) {
    printf("fail: %lu\n", GetLastError());
}
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

ဖိုင်ဖျက်တဲ့ API ကို အထောက်အထား ဖျောက်တဲ့ နေရာမှာ သုံးတယ် — ကိုယ့် dropper ဖိုင်ကိုယ်တိုင် ဖျက်တာ၊ log ဖျက်တာ (File Deletion, T1070.004)။ Ransomware တွေကတော့ backup ဖိုင်နဲ့ shadow copy ဆိုင်ရာ ဖိုင်တွေကို ဖျက်ပြီး ပြန်လည်ရယူခွင့် ပိတ်ဆို့တဲ့ အဆင့်မှာ သုံးတယ် (Inhibit System Recovery, T1490)၊ data ကို လုံးဝဖျက်ဆီးပစ်တဲ့ wiper တွေမှာလည်း အဓိကအဆင့် ဖြစ်တယ် (Data Destruction, T1485)။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 23 (FileDelete, ဖျက်တဲ့ဖိုင်ကို archive သိမ်းပေးတယ်) နဲ့ 26 (FileDeleteDetected)၊ shadow copy ဖျက်တဲ့ command တွေ Sysmon Event 1 မှာ ပေါ်လာတာမျိုးပါ။

ကာကွယ်ရန် — Sysmon 23/26 ကို ဖွင့်ထားပြီး backup ကို တိုက်ခိုက်သူ ထိလို့မရတဲ့ နေရာ (offline/immutable) မှာ ထားပါ။
