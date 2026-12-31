---
name: RtlCompareUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "UNICODE_STRING နှစ်ခု နှိုင်းယှဉ်တယ် — တူလား၊ ဘယ်ဟာ အရင်လာလဲ ဆိုတာ ပြန်ပေးတယ်။ wcscmp ရဲ့ UNICODE_STRING ပုံစံ။"
why_use: "NT API က ရတဲ့ နာမည်တွေကို နှိုင်းယှဉ်တဲ့အခါ — null terminator မပါလည်း ရတယ် (Length နဲ့ ဖတ်လို့)။"
related: [RtlInitUnicodeString, RtlUpcaseUnicodeString, RtlHashUnicodeString]
pitfalls:
  - "Documented alternative: wcscmp / _wcsicmp — null နဲ့ ဆုံးတဲ့ စာသားအတွက်သာ။ CompareStringW လည်း ရတယ်။"
  - "ပြန်တန်ဖိုးက NTSTATUS မဟုတ်ဘူး — LONG နှိုင်းယှဉ်ရလဒ် (0 = တူတယ်)။"
  - "CaseInSensitive=TRUE ဆို အကြီး/အသေး မခွဲဘူး — ဒါပေမဲ့ ရိုးရှင်းတဲ့ upcase နဲ့ နှိုင်းတာ၊ locale စည်းမျဉ်း အပြည့် မဟုတ်ဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, compare unicode string]
last_updated: "2026-12-30"
---

## Prototype

```c
LONG RtlCompareUnicodeString(
  PCUNICODE_STRING String1,
  PCUNICODE_STRING String2,
  BOOLEAN          CaseInSensitive
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| String1 | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | ပထမ စာသား |
| String2 | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | ဒုတိယ စာသား |
| CaseInSensitive | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို အကြီး/အသေး မခွဲဘဲ နှိုင်းတယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return တန်ဖိုး

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0` | နှစ်ခု တူတယ် |
| `အနှုတ်ကိန်း` | `<0` | String1 က အရင်လာတယ် (ငယ်တယ်) |
| `အပေါင်းကိန်း` | `>0` | String1 က နောက်မှ လာတယ် (ကြီးတယ်) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PCUNICODE_STRING` | ဖတ်ဖို့ပဲ ပေးတဲ့ UNICODE_STRING ရဲ့ လိပ်စာ (const) |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `LONG` | 32-bit အပေါင်း/အနှုတ် ကိန်း |

## Return value

| Value | Meaning |
|---|---|
| LONG | 0 = တူတယ်၊ အနှုတ်/အပေါင်း = အစဉ် — NTSTATUS မဟုတ်ဘူး |

## Example

```c
UNICODE_STRING a, b;
RtlInitUnicodeString(&a, L"NTDLL.DLL");
RtlInitUnicodeString(&b, L"ntdll.dll");
LONG r = RtlCompareUnicodeString(&a, &b, TRUE);
// r == 0 (အကြီး/အသေး မခွဲလို့ တူတယ်)
```
