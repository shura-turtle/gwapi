---
name: SetFilePointerEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်ထဲမှာ “အခု ဘယ်နေရာရောက်နေလဲ” ဆိုတဲ့ file pointer ကို ရွှေ့တာ။
  နောက်တစ်ခါ ReadFile/WriteFile လုပ်ရင် အဲဒီနေရာက စမယ်။
why_use: >-
  ဖိုင်အလယ်ကနေ ဖတ်ချင်တာ၊ အဆုံးမှာ append လုပ်ချင်တာ၊ အစကနေ ပြန်ဖတ်ချင်တာ —
  အကုန် pointer ရွှေ့ရတယ်။ Video player seek လုပ်သလိုပဲ။
related: [ReadFile, WriteFile, CreateFileW, GetFileSizeEx]
pitfalls:
  - "FILE_BEGIN / FILE_CURRENT / FILE_END မှားရွေးရင် နေရာလွဲတယ်။ Offset က အဲဒီ အစမှတ်ကနေ ရေတွက်တာ။"
  - "Pipe နဲ့ socket မှာ pointer ရွှေ့လို့မရဘူး — ERROR_INVALID_FUNCTION ကျတယ်။"
keywords: [seek, pointer, ရွှေ့, offset, append]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetFilePointerEx(
  HANDLE         hFile,
  LARGE_INTEGER  liDistanceToMove,
  PLARGE_INTEGER lpNewFilePointer,
  DWORD          dwMoveMethod
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ဖိုင်ရဲ့ handle — CreateFileW ကရတာ |
| liDistanceToMove | <span class="sal sal-in">[in]</span> | LARGE_INTEGER | ဘယ်လောက် ရွှေ့မလဲ (bytes)။ အနှုတ်ဆို နောက်ပြန် |
| lpNewFilePointer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | ရွှေ့ပြီးတဲ့ နေရာအသစ် ပြန်ပြောတယ်။ မလိုရင် `NULL` |
| dwMoveMethod | <span class="sal sal-in">[in]</span> | DWORD | ဘယ်ကစရေမလဲ — `FILE_BEGIN` အစက၊ `FILE_CURRENT` လက်ရှိနေရာက၊ `FILE_END` အဆုံးက |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwMoveMethod — ဘယ်နေရာကနေ ရွှေ့မလဲ

| Name | Hex | Meaning |
|---|---|---|
| `FILE_BEGIN` | `0x0 (0)` | ဖိုင်အစကနေ |
| `FILE_CURRENT` | `0x1 (1)` | လက်ရှိ နေရာကနေ |
| `FILE_END` | `0x2 (2)` | ဖိုင်အဆုံးကနေ (အနုတ် offset နဲ့ နောက်ပြန်) |
| `INVALID_SET_FILE_POINTER` | `0xFFFFFFFF` | ကျရင် ပြန်တဲ့ တန်ဖိုး (GetLastError စစ်ရမယ်) |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFile`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LARGE_INTEGER` | 64-bit ကိန်း။ ဖိုင်အရွယ်၊ အချိန် စတဲ့ ကြီးတဲ့ကိန်းတွေအတွက် |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ file pointer လို ကြီးတဲ့ကိန်းတွေ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
LARGE_INTEGER zero = {0};
/* အစကို ပြန်သွား */
SetFilePointerEx(h, zero, NULL, FILE_BEGIN);
/* အဆုံးကို သွား (append လုပ်ဖို့) */
SetFilePointerEx(h, zero, NULL, FILE_END);
```
