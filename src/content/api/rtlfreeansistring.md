---
name: RtlFreeAnsiString
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "RtlUnicodeStringToAnsiString က ခွဲပေးထားတဲ့ ANSI_STRING buffer ကို ပြန်လွှတ်တယ်။"
why_use: "Allocate=TRUE နဲ့ ပြောင်းထားရင် ဒါနဲ့ လွှတ်မှ memory leak မဖြစ်ဘူး။"
related: [RtlUnicodeStringToAnsiString, RtlInitUnicodeString]
pitfalls:
  - "Documented alternative: မရှိဘူး — ခွဲပေးထားတဲ့ buffer က process heap ကမို့ HeapFree နဲ့ လွှတ်လို့လည်း ရပေမဲ့ ဒီ function သုံးတာ ပိုမှန်တယ်။"
  - "ကိုယ့် buffer (stack/array) ကို ညွှန်ထားတဲ့ ANSI_STRING ကို ဒါနဲ့ လွှတ်ရင် crash တယ် — Allocate=TRUE နဲ့ ရထားတာကိုပဲ လွှတ်။"
  - "လွှတ်ပြီးရင် Buffer ကို NULL လုပ်ပေးတယ် — နှစ်ခါ လွှတ်ရင် ဘာမှ မဖြစ်ဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, free ansi string]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlFreeAnsiString(
  PANSI_STRING AnsiString
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| AnsiString | PANSI_STRING | လွှတ်မယ့် ANSI_STRING ရဲ့ လိပ်စာ |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လွှတ်ပြီးရင်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `Buffer` | `NULL` | ညွှန်ချက် ရှင်းပေးတယ် |
| `Length / MaximumLength` | `0` | အရှည်တွေ သုည ဖြစ်သွားတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PANSI_STRING` | ANSI_STRING struct ရဲ့ လိပ်စာ — UNICODE_STRING လိုပဲ ဒါပေမဲ့ Buffer က char* (ANSI codepage) |

## Return value

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| VOID | ပြန်တန်ဖိုး မရှိဘူး |

## Example

```c
ANSI_STRING ansi;
// ... RtlUnicodeStringToAnsiString(&ansi, &uni, TRUE) ...
RtlFreeAnsiString(&ansi);
```
