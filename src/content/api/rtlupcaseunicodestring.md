---
name: RtlUpcaseUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "UNICODE_STRING ကို အကြီးစာလုံး (uppercase) ပြောင်းတယ် — နှိုင်းယှဉ်ဖို့ ပုံမှန်ပုံစံ လုပ်တဲ့အခါ သုံးတယ်။"
why_use: "နာမည်တွေကို case မခွဲဘဲ နှိုင်းဖို့ / hash လုပ်ဖို့ အရင် uppercase ပြောင်းထားတာ။"
related: [RtlCompareUnicodeString, RtlInitUnicodeString, RtlHashUnicodeString]
pitfalls:
  - "Documented alternative: CharUpperW / towupper — documented နည်းလမ်းတွေ။"
  - "AllocateDestinationString=TRUE ဆို buffer ခွဲပေးပြီး RtlFreeUnicodeString နဲ့ လွှတ်ရတယ်။"
  - "FALSE ဆို destination buffer က source လောက် ဆန့်ရမယ် — မဆန့်ရင် STATUS_BUFFER_OVERFLOW။"
  - "စာလုံးတိုင်း uppercase မရှိဘူး (မြန်မာ စသည်) — အဲဒီစာလုံးတွေ မပြောင်းဘဲ ကျန်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, upcase, uppercase]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlUpcaseUnicodeString(
  PUNICODE_STRING   DestinationString,
  PCUNICODE_STRING  SourceString,
  BOOLEAN           AllocateDestinationString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| DestinationString | <span class="sal sal-inout">[in, out]</span> | PUNICODE_STRING | အဖြေ UNICODE_STRING (OUT) |
| SourceString | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | ပြောင်းမယ့် မူရင်း |
| AllocateDestinationString | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို buffer ခွဲပေး (RtlFreeUnicodeString နဲ့ လွှတ်)၊ FALSE ဆို ကိုယ့် buffer |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### AllocateDestinationString

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `1` | Buffer ခွဲပေးတယ် — လွှတ်ဖို့ မမေ့နဲ့ |
| `FALSE` | `0` | ကိုယ့် buffer — MaximumLength ကြိုဖြည့်ထား |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PUNICODE_STRING` | UNICODE_STRING struct ရဲ့ လိပ်စာ — Length (byte, null မပါ), MaximumLength, Buffer (WCHAR*) သုံးခုပါတယ်။ RtlInitUnicodeString နဲ့ ပြင်ဆင် |
| `PCUNICODE_STRING` | ဖတ်ဖို့ပဲ ပေးတဲ့ UNICODE_STRING ရဲ့ လိပ်စာ (const) |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ပြောင်းပြီးပြီ |
| 0x80000005 STATUS_BUFFER_OVERFLOW | Destination buffer မဆန့်ဘူး |
| 0xC0000017 STATUS_NO_MEMORY | Memory မလောက်ဘူး |

## Example

```c
UNICODE_STRING src, dst;
RtlInitUnicodeString(&src, L"ntdll.dll");
NTSTATUS st = RtlUpcaseUnicodeString(&dst, &src, TRUE);
if (NT_SUCCESS(st)) {
    // dst = L"NTDLL.DLL"
    RtlFreeUnicodeString(&dst);
}
```
