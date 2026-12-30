---
name: HeapFree
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  HeapAlloc နဲ့ ယူထားတဲ့ block ကို heap ကို ပြန်ပေးတာ။
why_use: >-
  Memory leak မဖြစ်အောင်၊ heap မပျက်အောင် ယူထားတာကို ပြန်လွှတ်ရတယ်။
related: [HeapAlloc, HeapCreate]
pitfalls:
  - "လွှတ်ပြီးသား block ကို ထပ်လွှတ်တာ (double free) နဲ့ လွှတ်ပြီးမှ သုံးတာ (use-after-free) က heap corruption ဖြစ်စေတယ် — bug အကြီးဆုံးတွေထဲက တစ်ခု။"
keywords: [heap, free, ပြန်လွှတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL HeapFree(
  HANDLE                 hHeap,
  DWORD                  dwFlags,
  _Frees_ptr_opt_ LPVOID lpMem
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hHeap | Block ယူခဲ့တဲ့ heap ရဲ့ လက်မှတ်နံပါတ် (handle) |
| dwFlags | ပုံမှန် 0 |
| lpMem | လွှတ်မယ့် block address |

## တန်ဖိုးများ

**[dwFlags (HEAP_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/heapfree/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |

## Return value

TRUE / FALSE။ FALSE ဆိုရင် heap ပျက်နေတာ ဖြစ်နိုင်တယ်။

## Example

```c
HeapFree(GetProcessHeap(), 0, buf);
buf = NULL;   /* ပြန်သုံးမိအောင် NULL ထားခဲ့ */
```
