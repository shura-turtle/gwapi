---
name: RtlMoveMemory
dll: kernel32.dll
header: winbase.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Memory block တစ်ခုကို တစ်နေရာကနေ တစ်နေရာ ကူးတာ။ memmove နဲ့ အတူတူပဲ — source နဲ့ destination ထပ်နေရင်လည်း မှန်အောင် ကူးပေးတယ်။
why_use: >-
  Data ကူးဖို့။ ထပ်နေနိုင်ရင် ဒါကိုသုံး၊ မထပ်တာ သေချာရင် RtlCopyMemory / memcpy က ပိုမြန်တတ်တယ်။
related: [ReadProcessMemory, HeapAlloc]
pitfalls:
  - "အရွယ်အစား မှားပေးရင် buffer overflow ဖြစ်ပြီး crash / security bug ဖြစ်တယ် — ကူးမယ့် အရွယ်အစားကို အမြဲစစ်။"
keywords: [memory, copy, move, memmove, ကူး]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlMoveMemory(
  VOID       *Destination,
  const VOID *Source,
  SIZE_T     Length
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| Destination | <span class="sal sal-out">[out]</span> | ကူးထည့်မယ့်နေရာ |
| Source | <span class="sal sal-in">[in]</span> | ကူးယူမယ့်နေရာ |
| Length | <span class="sal sal-in">[in]</span> | Byte အရေအတွက် |




## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

မရှိဘူး (void)။ Address မှားရင် crash တယ် — စစ်ပေးတာ မပါဘူး။

## Example

```c
char dst[64];
RtlMoveMemory(dst, src, sizeof(dst));
```
