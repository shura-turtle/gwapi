---
name: GetFileSizeEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖွင့်ထားတဲ့ ဖိုင်ရဲ့ အရွယ်အစားကို byte နဲ့ မေးတာ။ 64-bit တန်ဖိုးပြန်ပေးလို့
  4GB ထက်ကြီးတဲ့ ဖိုင်တွေမှာလည်း မှန်တယ်။
why_use: >-
  ဖိုင်တစ်လုံးလုံး ဖတ်ဖို့ buffer ဘယ်လောက်ကြီးကြီး လိုလဲ သိချင်ရင် အရင်ဒါနဲ့မေး။
  Progress bar ပြဖို့၊ ဖိုင်အရွယ် စစ်ဖို့လည်း သုံးတယ်။
related: [CreateFileW, ReadFile, SetFilePointerEx]
pitfalls:
  - "အရွယ်အစားက ဖိုင်ကိုဖွင့်ထားတဲ့ handle ကနေမေးတာ။ လမ်းကြောင်း (path) ပေးလို့မရဘူး — အရင် CreateFileW နဲ့ ဖွင့်ရတယ်။"
  - "ဟောင်း GetFileSize က 32-bit ပဲ ပြန်ပေးလို့ ဖိုင်ကြီးရင် မှားတယ်။ Ex ပါတာပဲ သုံး။"
keywords: [size, အရွယ်အစား, file size, 64-bit]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetFileSizeEx(
  HANDLE         hFile,
  PLARGE_INTEGER lpFileSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ဖိုင်ရဲ့ handle — CreateFileW ကရတာ |
| lpFileSize | <span class="sal sal-out">[out]</span> | PLARGE_INTEGER | အရွယ်အစား (bytes) ပြန်ထည့်ပေးမယ့် နေရာ။ `QuadPart` field မှာ 64-bit တန်ဖိုးရတယ် |






## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ file pointer လို ကြီးတဲ့ကိန်းတွေ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LARGE_INTEGER` | 64-bit ကိန်း။ ဖိုင်အရွယ်၊ အချိန် စတဲ့ ကြီးတဲ့ကိန်းတွေအတွက် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။ Pipe လို size မရှိတဲ့ handle မှာ ကျတတ်တယ်။

## Example

```c
LARGE_INTEGER size;
if (GetFileSizeEx(h, &size)) {
    printf("size: %lld bytes\n", size.QuadPart);
}
```
