---
name: RtlHashUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "UNICODE_STRING ရဲ့ hash တန်ဖိုး တွက်ပေးတယ် — စာသားကို ကိန်းတစ်ခုအဖြစ် ချုံ့တာ၊ hash table မှာ ရှာဖို့ သုံးတယ်။"
why_use: "နာမည်တွေကို hash table ထဲ ထည့်ရှာတဲ့အခါ — Windows အတွင်းပိုင်းမှာလည်း ဒီ hash ကိုပဲ သုံးတဲ့နေရာ ရှိတယ်။"
related: [RtlCompareUnicodeString, RtlUpcaseUnicodeString, RtlInitUnicodeString]
pitfalls:
  - "Documented alternative: ကိုယ်ပိုင် hash (FNV, djb2 စသည်) — Windows အတွင်းပိုင်း hash နဲ့ တူဖို့ မလိုရင် ကိုယ့်ဟာ သုံး။"
  - "HashAlgorithm က 0 (default) ဒါမှမဟုတ် 1 (X65599) ပဲ ရတယ် — တခြားတန်ဖိုး ဆို STATUS_INVALID_PARAMETER။"
  - "CaseInSensitive=TRUE ဆို အရင် uppercase ပြောင်းပြီးမှ hash လုပ်တယ် — နှိုင်းယှဉ်ပုံနဲ့ ကိုက်အောင် ရွေး။"
  - "Hash တူတိုင်း စာသား တူတာ မဟုတ်ဘူး (collision) — နောက်ဆုံး RtlCompareUnicodeString နဲ့ အတည်ပြုရတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, hash unicode string]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlHashUnicodeString(
  PCUNICODE_STRING String,
  BOOLEAN          CaseInSensitive,
  ULONG            HashAlgorithm,
  PULONG           HashValue
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| String | PCUNICODE_STRING | Hash လုပ်မယ့် စာသား |
| CaseInSensitive | BOOLEAN | TRUE ဆို အကြီး/အသေး မခွဲဘဲ hash လုပ် |
| HashAlgorithm | ULONG | 0 = default၊ 1 = X65599 — အောက်က တန်ဖိုးများ ကြည့် |
| HashValue | PULONG | Hash တန်ဖိုး ပြန်ရေးပေးတယ် (OUT) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### HashAlgorithm — တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `HASH_STRING_ALGORITHM_DEFAULT` | `0` | မူလ algorithm |
| `HASH_STRING_ALGORITHM_X65599` | `1` | X65599 algorithm |
| `HASH_STRING_ALGORITHM_INVALID` | `0xFFFFFFFF` | မမှန်တဲ့ တန်ဖိုး (သုံးလို့မရ) |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PCUNICODE_STRING` | ဖတ်ဖို့ပဲ ပေးတဲ့ UNICODE_STRING ရဲ့ လိပ်စာ (const) |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ (OUT) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | Hash ရပြီ |
| 0xC000000D STATUS_INVALID_PARAMETER | HashAlgorithm မမှန်ဘူး |

## Example

```c
UNICODE_STRING name;
RtlInitUnicodeString(&name, L"ntdll.dll");
ULONG hash;
NTSTATUS st = RtlHashUnicodeString(&name, TRUE,
    HASH_STRING_ALGORITHM_DEFAULT, &hash);
```
