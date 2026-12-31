---
name: SID
header: winnt.h (Windows.h)
summary: >-
  Security Identifier — user/group/computer ကို ခွဲခြားတဲ့ ID (S-1-5-21-… ပုံစံ)။
related: [LookupAccountSidW, LookupAccountNameW, ConvertSidToStringSidW, GetLengthSid, IsValidSid]
last_updated: "2026-12-31"
---

SID က variable-length struct — SubAuthority အရေအတွက် အလိုက် အရွယ်ပြောင်းတယ်။ String ပုံစံက `S-1-5-21-…-1001` လို ဖြစ်ပြီး နောက်ဆုံး နံပါတ်က RID (user ကို ခွဲတဲ့ အပိုင်း)။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _SID {
  BYTE  Revision;            // 1
  BYTE  SubAuthorityCount;
  SID_IDENTIFIER_AUTHORITY IdentifierAuthority; // 6 bytes
  DWORD SubAuthority[ANYSIZE_ARRAY];
} SID;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `Revision` | BYTE | အမြဲ 1 |
| `SubAuthorityCount` | BYTE | SubAuthority array ထဲက အရေအတွက် |
| `IdentifierAuthority` | 6 bytes | အပေါ်ဆုံး authority — ပုံမှန် 5 (NT authority) |
| `SubAuthority[]` | DWORD[] | Domain ID နဲ့ နောက်ဆုံး RID |

## Pitfalls (သတိထားစရာ)

- sizeof(SID) နဲ့ buffer မယူရဘူး — GetLengthSid နဲ့ တကယ့်အရွယ်ကို မေးရတယ်။
- Well-known SID တွေ — Everyone = S-1-1-0၊ LocalSystem = S-1-5-18၊ Administrators = S-1-5-32-544။
- SID ကို string ပြောင်းဖို့ ConvertSidToStringSidW သုံး — ကိုယ်တိုင် မတည်ဆောက်နဲ့။
