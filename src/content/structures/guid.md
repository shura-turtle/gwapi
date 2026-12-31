---
name: GUID
header: guiddef.h (Windows.h)
summary: >-
  128-bit တစ်ကမ္ဘာလုံး ထူးခြားတဲ့ ID (UUID) struct။
related: [CoCreateGuid, StringFromGUID2, CLSIDFromString]
last_updated: "2026-12-31"
---

COM class/interface ID၊ device ID စသည်မှာ သုံးတယ်။ စာသားပုံစံက `{xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx}`။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _GUID {
  unsigned long  Data1;
  unsigned short Data2;
  unsigned short Data3;
  unsigned char  Data4[8];
} GUID;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `Data1` | unsigned long | ပထမ အပိုင်း (32-bit) |
| `Data2` | unsigned short | ဒုတိယ အပိုင်း (16-bit) |
| `Data3` | unsigned short | တတိယ အပိုင်း (16-bit) — version bit ပါတယ် |
| `Data4` | unsigned char[8] | နောက်ဆုံး 8 byte — variant bit ပါတယ် |

## Pitfalls (သတိထားစရာ)

- Memory ထဲက byte အစဉ်က စာသားနဲ့ မတူတတ်ဘူး (Data1-3 က little-endian) — byte နဲ့ ရှာရင် သတိထား။
- နှိုင်းယှဉ်ရင် IsEqualGUID / memcmp သုံး — field တစ်ခုချင်း မနှိုင်းနဲ့။
