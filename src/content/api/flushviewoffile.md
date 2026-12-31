---
name: FlushViewOfFile
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Mapped memory ထဲ ရေးထားတာတွေကို ဖိုင်ထဲ အခုချရေးခိုင်းတာ —
  FlushFileBuffers ရဲ့ mapping version ပဲ။
why_use: >-
  Memory ကနေရေးထားတဲ့ data မီးပျက်ရင် မပျောက်စေချင်တဲ့အခါ၊
  ဒါမှမဟုတ် တခြား process က ဖိုင်ကနေ ဖတ်မယ်ဆိုတဲ့အခါ။
related: [MapViewOfFile, UnmapViewOfFile, FlushFileBuffers]
pitfalls:
  - "ဒါခေါ်ရုံနဲ့ disk ပေါ် တကယ်ရောက်ပြီလို့ အာမမခံဘူး — သေချာချင်ရင် ဖိုင် handle ပေါ် FlushFileBuffers ပါ ထပ်ခေါ်ရတယ်။"
  - "နှေးတယ်၊ loop ထဲ ခဏခဏ မခေါ်နဲ့။"
keywords: [flush view, msync, mapping, disk]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FlushViewOfFile(
  LPCVOID lpBaseAddress,
  SIZE_T  dwNumberOfBytesToFlush
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpBaseAddress | <span class="sal sal-in">[in]</span> | LPCVOID | Flush လုပ်ချင်တဲ့ view ထဲက address |
| dwNumberOfBytesToFlush | <span class="sal sal-in">[in]</span> | SIZE_T | Byte အရေအတွက်။ 0 ဆိုရင် view တစ်ခုလုံး |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `0x1` | အောင်မြင်တယ် |
| `FALSE` | `0x0` | ကျတယ် |
| `ERROR_INVALID_ADDRESS` | `0x1E7 (487)` | Address မမှန်ဘူး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCVOID` | ဖတ်ဖို့ပဲ ပေးတဲ့ data buffer ရဲ့ လိပ်စာ။ API က မပြောင်းဘူး |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
p[0] = 0x41;
FlushViewOfFile(p, 0);      /* ဖိုင်ထဲ ချရေး */
UnmapViewOfFile(p);
```
