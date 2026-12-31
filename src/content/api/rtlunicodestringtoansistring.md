---
name: RtlUnicodeStringToAnsiString
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "UNICODE_STRING (UTF-16) ကို ANSI_STRING (char*) အဖြစ် ပြောင်းတယ် — လက်ရှိ ANSI codepage နဲ့။"
why_use: "NT layer မှာ UNICODE_STRING ရလာပြီး ANSI လိုတဲ့ နေရာမှာ သုံးဖို့။"
related: [RtlInitUnicodeString, RtlFreeAnsiString]
pitfalls:
  - "Documented alternative: WideCharToMultiByte — documented၊ codepage ကိုပါ ရွေးလို့ရတယ်။ ပုံမှန်ဆို အဲဒါပဲ။"
  - "AllocateDestinationString=TRUE ဆို buffer ကို သူ ခွဲပေးပြီး RtlFreeAnsiString နဲ့ ပြန်လွှတ်ရတယ် — မေ့ရင် memory leak။"
  - "FALSE ဆို ကိုယ့် buffer ကို DestinationString.Buffer/MaximumLength မှာ ကြိုထည့်ထားရတယ် — မဆန့်ရင် STATUS_BUFFER_OVERFLOW ကျတယ်။"
  - "ANSI codepage မှာ မရှိတဲ့ စာလုံး (မြန်မာ စသည်) က ? ဖြစ်သွားတယ် — data ပျောက်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, unicode to ansi, convert]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlUnicodeStringToAnsiString(
  PANSI_STRING      DestinationString,
  PCUNICODE_STRING  SourceString,
  BOOLEAN           AllocateDestinationString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| DestinationString | <span class="sal sal-inout">[in, out]</span> | PANSI_STRING | အဖြေ ANSI_STRING (OUT) — FALSE ဆိုရင် Buffer/MaximumLength ကြိုဖြည့်ထား |
| SourceString | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | ပြောင်းမယ့် UNICODE_STRING |
| AllocateDestinationString | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို buffer သူ ခွဲပေး (RtlFreeAnsiString နဲ့ လွှတ်)၊ FALSE ဆို ကိုယ့် buffer သုံး |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### AllocateDestinationString

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `1` | Buffer ခွဲပေးတယ် — ပြီးရင် RtlFreeAnsiString ခေါ်ရမယ် |
| `FALSE` | `0` | ကိုယ့် buffer သုံးတယ် — လွှတ်စရာ မလိုဘူး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PANSI_STRING` | ANSI_STRING struct ရဲ့ လိပ်စာ — UNICODE_STRING လိုပဲ ဒါပေမဲ့ Buffer က char* (ANSI codepage) |
| `PCUNICODE_STRING` | ဖတ်ဖို့ပဲ ပေးတဲ့ UNICODE_STRING ရဲ့ လိပ်စာ (const) |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ပြောင်းပြီးပြီ |
| 0x80000005 STATUS_BUFFER_OVERFLOW | ကိုယ့် buffer မဆန့်ဘူး |
| 0xC0000017 STATUS_NO_MEMORY | Buffer ခွဲဖို့ memory မလောက်ဘူး |

## Example

```c
UNICODE_STRING uni;
RtlInitUnicodeString(&uni, L"hello");
ANSI_STRING ansi;
NTSTATUS st = RtlUnicodeStringToAnsiString(&ansi, &uni, TRUE);
if (NT_SUCCESS(st)) {
    // ansi.Buffer = "hello", ansi.Length = 5
    RtlFreeAnsiString(&ansi); // မမေ့နဲ့
}
```
