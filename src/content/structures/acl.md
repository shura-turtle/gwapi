---
name: ACL
header: winnt.h (Windows.h)
summary: >-
  Access Control List — ဘယ်သူ ဘာလုပ်ခွင့်ရှိလဲ စာရင်း (ACE တွေ တန်းစီထားတာ)။
related: [SetEntriesInAclW, GetSecurityInfo, SetSecurityInfo, InitializeAcl]
last_updated: "2026-12-31"
---

Security descriptor: DACL (ခွင့်ပြုချက်) + SACL (audit)။ ACE တစ်ခုချင်းစီက SID တစ်ခုအတွက် allow/deny။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _ACL {
  BYTE AclRevision;
  BYTE Sbz1;
  WORD AclSize;
  WORD AceCount;
  WORD Sbz2;
} ACL;
// followed by AceCount ACEs, each starting with ACE_HEADER
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `AclRevision` | BYTE | ACL_REVISION (2) စသည် |
| `AclSize` | WORD | ACL တစ်ခုလုံး အရွယ် (ACE တွေပါ) |
| `AceCount` | WORD | ACE အရေအတွက် |

## Pitfalls (သတိထားစရာ)

- NULL DACL = လူတိုင်း full access; empty DACL (ACE 0) = ဘယ်သူမှ မရ။ လုံးဝ မတူဘူး။
- ACE အစီအစဉ်က အရေးကြီးတယ် — deny ACE တွေ allow မတိုင်ခင် လာရမယ်။
- ကိုယ်တိုင် မတည်ဆောက်ဘဲ SetEntriesInAclW / AddAccessAllowedAce သုံးတာ စိတ်ချရတယ်။
