---
name: CopyFileW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်တစ်ဖိုင်ကို နောက်တစ်နေရာမှာ အတိအကျ မိတ္တူကူးတာ။ မူရင်းဖိုင် ဒီအတိုင်းကျန်တယ်။
why_use: >-
  Backup လုပ်တာ၊ ဖိုင်ပွားတာ။ MoveFileExW က ရွှေ့တာ၊ ဒါက ကူးတာ — အဲဒါကွာတယ်။
related: [MoveFileExW, DeleteFileW, CreateFileW]
pitfalls:
  - "bFailIfExists ကို TRUE ပေးထားပြီး ဖိုင်ရှိပြီးသားဆို ERROR_FILE_EXISTS (80) နဲ့ ကျတယ်။ အစားထိုးချင်ရင် FALSE ပေး။"
  - "Folder ကူးလို့မရဘူး — ဖိုင်တစ်ခုချင်းပဲ။ Folder ဆိုရင် အထဲကဖိုင်တွေ တစ်ခုချင်း ကူးရတယ်။"
  - "ဖိုင်ကြီးရင် ပြီးတဲ့ထိ စောင့်နေရတယ် — progress ပြချင်ရင် CopyFileExW သုံး။"
keywords: [copy, ကူး, backup, CopyFileA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CopyFileW(
  LPCWSTR lpExistingFileName,
  LPCWSTR lpNewFileName,
  BOOL    bFailIfExists
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | မူရင်းဖိုင် လမ်းကြောင်း |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | မိတ္တူသွားမယ့် လမ်းကြောင်း |
| bFailIfExists | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် ဖိုင်ရှိပြီးသားမှာ မကူးဘူး (ကျမယ်)။ `FALSE` ဆိုရင် အစားထိုးကူးတယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Parameter တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `bFailIfExists = TRUE` | `0x1` | ရှိပြီးသားဆို ကျ |
| `bFailIfExists = FALSE` | `0x0` | ရှိပြီးသားကို အစားထိုး |
| `ERROR_FILE_EXISTS` | `0x50 (80)` | bFailIfExists TRUE နဲ့ ဖိုင်ရှိရင် ဒီ error |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
if (!CopyFileW(L"C:\\data\\save.dat", L"C:\\data\\save.bak", FALSE)) {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — ဖိုင်ကူးတဲ့ API ကို payload ကို တခြားစက်ဆီ ပို့ပြီး run စေတဲ့ lateral movement အဆင့်မှာ သုံးတယ် (Lateral Tool Transfer, T1570)။ ကိုယ့်ကိုယ်ကို တခြား folder ထဲ ကူးထည့်ပြီး persistence အတွက် ပြင်ဆင်တာ၊ စုဆောင်းထားတဲ့ data ကို staging folder ထဲ ကူးစုတာမျိုးလည်း ရှိတယ် (T1074.001)။

**Defender view** — Sysmon Event 11 (FileCreate) မှာ admin share (C$ စသည်) ကနေ executable ဖိုင်အသစ် ပေါ်လာတာ၊ Security Event 5140/5145 (share access) နဲ့ တွဲကြည့်ရင် ပိုရှင်းပါတယ်။

Defense — admin share ဝင်ခွင့်ကို ကန့်သတ်ထားပြီး share ကနေ ဖိုင်အသစ် ရောက်လာတိုင်း စစ်ဆေးပါ။
