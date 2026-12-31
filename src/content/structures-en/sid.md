---
name: SID
header: winnt.h (Windows.h)
summary: >-
  Security Identifier — the ID that names a user/group/computer (S-1-5-21-… form).
related: [LookupAccountSidW, LookupAccountNameW, ConvertSidToStringSidW, GetLengthSid, IsValidSid]
last_updated: "2026-12-31"
---

Variable-length; size depends on SubAuthority count. String form `S-1-5-21-…-1001`; last number = RID (the user).

## Definition

```c
typedef struct _SID {
  BYTE  Revision;            // 1
  BYTE  SubAuthorityCount;
  SID_IDENTIFIER_AUTHORITY IdentifierAuthority; // 6 bytes
  DWORD SubAuthority[ANYSIZE_ARRAY];
} SID;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `Revision` | BYTE | Always 1 |
| `SubAuthorityCount` | BYTE | How many SubAuthority entries follow |
| `IdentifierAuthority` | 6 bytes | Top authority — usually 5 (NT authority) |
| `SubAuthority[]` | DWORD[] | Domain ID parts plus the final RID |

## Pitfalls

- Never size a buffer with sizeof(SID) — ask GetLengthSid for the real length.
- Well-known SIDs — Everyone = S-1-1-0, LocalSystem = S-1-5-18, Administrators = S-1-5-32-544.
- Use ConvertSidToStringSidW to print one — do not build the string yourself.
