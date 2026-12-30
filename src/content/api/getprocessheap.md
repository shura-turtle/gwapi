---
name: GetProcessHeap
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ရဲ့ default heap handle ကို ယူတာ။
why_use: >-
  HeapAlloc/HeapFree သုံးချင်ရင် heap handle လိုတယ်။ ကိုယ်ပိုင် heap မဆောက်ထားရင် ဒီ default heap ကိုပဲ သုံးကြတယ်။
related: [HeapAlloc, HeapCreate]
pitfalls:
  - "Default heap ကို HeapDestroy နဲ့ ဖျက်လို့မရဘူး — process ပိုင်တာ။"
keywords: [heap, default, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE GetProcessHeap();
```

## Parameter များ

Parameter မရှိဘူး။

## တန်ဖိုးများ

**[dwFlags (HEAP_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getprocessheap/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

Default heap handle။ ကျခဲတယ်၊ ကျရင် NULL + GetLastError()။

## Example

```c
HANDLE heap = GetProcessHeap();
void *p = HeapAlloc(heap, HEAP_ZERO_MEMORY, 128);
HeapFree(heap, 0, p);
```
