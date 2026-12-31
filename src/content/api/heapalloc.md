---
name: HeapAlloc
dll: kernel32.dll
header: heapapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Heap ထဲက memory block တစ်ခု ယူတာ။ malloc ရဲ့ အောက်ခံအလုပ်လုပ်ပုံနဲ့ နီးစပ်တယ်။
why_use: >-
  သေးတဲ့ data တွေ အများကြီး ယူဖို့။ VirtualAlloc က page အလိုက် ကြီးလွန်းလို့ သေးတာတွေအတွက် heap သုံးတယ်။
related: [HeapFree, HeapCreate, GetProcessHeap]
pitfalls:
  - "HEAP_ZERO_MEMORY မပေးရင် memory ထဲမှာ အမှိုက်တန်ဖိုးတွေ ပါလာတယ် — 0 ဖြစ်မယ်လို့ မထင်နဲ့။"
  - "ယူပြီးသား block ကို HeapFree နဲ့ပဲ လွှတ်ရတယ်၊ free() နဲ့ ရောမသုံးနဲ့။"
keywords: [heap, alloc, malloc, memory]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID HeapAlloc(
  HANDLE hHeap,
  DWORD  dwFlags,
  SIZE_T dwBytes
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hHeap | <span class="sal sal-in">[in]</span> | heap ရဲ့ handle — ပုံမှန် `GetProcessHeap()` |
| dwFlags | <span class="sal sal-in">[in]</span> | `HEAP_ZERO_MEMORY` = 0 တွေနဲ့ ဖြည့်ပေး။ 0 ဆိုရင် ဒီအတိုင်းပေး |
| dwBytes | <span class="sal sal-in">[in]</span> | လိုချင်တဲ့ အရွယ်အစား (bytes) |

## Values

**[dwFlags (HEAP_*) Values →](/gwapi/api/heapalloc/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |

## Return value

အောင်မြင်ရင် block address၊ ကျရင် NULL။ `HEAP_GENERATE_EXCEPTIONS` flag ပေးထားရင် ကျတဲ့အခါ exception ပစ်တယ်။

## Example

```c
char *buf = HeapAlloc(GetProcessHeap(), HEAP_ZERO_MEMORY, 512);
if (!buf) return 1;
/* ... သုံး ... */
HeapFree(GetProcessHeap(), 0, buf);
```
