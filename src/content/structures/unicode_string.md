---
name: UNICODE_STRING
header: winternl.h (NT native)
summary: >-
  NT native API တွေရဲ့ စာသား struct — အရှည်နဲ့ buffer သီးခြား ပါတယ် (null-terminated မဟုတ်တတ်ဘူး)။
related: [RtlInitUnicodeString, NtCreateFile, LdrLoadDll, RtlCompareUnicodeString]
last_updated: "2026-12-31"
---

Nt* API အကုန်နီးပါး ဒါ သုံးတယ်။ RtlInitUnicodeString နဲ့ ဆောက်တာ အလွယ်ဆုံး။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _UNICODE_STRING {
  USHORT Length;        // byte အရှည် (null မပါ)
  USHORT MaximumLength; // buffer အရွယ်အစား (byte)
  PWSTR  Buffer;        // Unicode စာသား
} UNICODE_STRING;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `Length` | USHORT | စာသား အရှည် byte နဲ့ (လုံးရေ × 2၊ null မပါ) |
| `MaximumLength` | USHORT | Buffer အရွယ်အစား byte နဲ့ |
| `Buffer` | PWSTR | Unicode စာသား buffer — null-terminated ဖြစ်ချင်မှ ဖြစ်မယ် |

## Pitfalls (သတိထားစရာ)

- Length က လုံးရေ မဟုတ်ဘူး — byte အရေအတွက်။ နှစ်ဆ လွဲတာ အဖြစ်များတယ်။
- Buffer ကို null-terminated လို့ မယူဆနဲ့ — Length အထိပဲ ဖတ်။
- MaximumLength က Length ထက် ကြီးရမယ် (ရေးမယ့် API တွေအတွက်)။
