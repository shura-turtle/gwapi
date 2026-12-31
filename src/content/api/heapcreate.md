---
name: HeapCreate
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ်ပိုင် heap အသစ်တစ်ခု ဆောက်တာ။ Heap ဆိုတာ သေးသေးလေးတွေ အများကြီး ယူလို့ရတဲ့ memory စီမံတဲ့နေရာ။
why_use: >-
  Data အမျိုးအစားတစ်ခုအတွက် သီးသန့် heap ထားချင်ရင်၊ ဒါမှမဟုတ် executable heap လိုရင် သုံးတယ်။ ပုံမှန် program တွေက default heap ပဲ သုံးကြတယ်။
related: [HeapAlloc, HeapFree, GetProcessHeap]
pitfalls:
  - "HEAP_CREATE_ENABLE_EXECUTE နဲ့ ဆောက်တဲ့ heap က shellcode run ဖို့ သုံးကြတာမို့ antivirus က စောင့်ကြည့်တယ်။"
keywords: [heap, memory, ဆောက်]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE HeapCreate(
  DWORD  flOptions,
  SIZE_T dwInitialSize,
  SIZE_T dwMaximumSize
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| flOptions | <span class="sal sal-in">[in]</span> | 0 ပုံမှန်။ `HEAP_CREATE_ENABLE_EXECUTE` = execute ရတဲ့ heap၊ `HEAP_NO_SERIALIZE` = lock မသုံး (thread တစ်ခုတည်းအတွက်ပဲ) |
| dwInitialSize | <span class="sal sal-in">[in]</span> | အစ commit အရွယ်အစား။ 0 ဆိုရင် page တစ်ခု |
| dwMaximumSize | <span class="sal sal-in">[in]</span> | အကြီးဆုံး အရွယ်အစား။ 0 ဆိုရင် လိုသလောက် ကြီးလို့ရတယ် |

## Values

**[dwFlags (HEAP_*) Values →](/gwapi/api/heapcreate/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

အောင်မြင်ရင် heap handle၊ ကျရင် NULL + GetLastError()။ သုံးပြီးရင် `HeapDestroy` နဲ့ ဖျက်ရတယ်။

## Example

```c
HANDLE heap = HeapCreate(0, 0, 0);
void *p = HeapAlloc(heap, 0, 256);
HeapFree(heap, 0, p);
HeapDestroy(heap);
```
