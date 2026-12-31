---
name: UNICODE_STRING
header: winternl.h (NT native)
summary: >-
  The NT native string struct — length and buffer separately (often not null-terminated).
related: [RtlInitUnicodeString, NtCreateFile, LdrLoadDll, RtlCompareUnicodeString]
last_updated: "2026-12-31"
---

Almost all Nt* APIs use this. Easiest to build with RtlInitUnicodeString.

## Definition

```c
typedef struct _UNICODE_STRING {
  USHORT Length;        // byte အရှည် (null မပါ)
  USHORT MaximumLength; // buffer အရွယ်အစား (byte)
  PWSTR  Buffer;        // Unicode စာသား
} UNICODE_STRING;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `Length` | USHORT | String length in bytes (characters × 2, no null) |
| `MaximumLength` | USHORT | Buffer size in bytes |
| `Buffer` | PWSTR | Unicode string buffer — may not be null-terminated |

## Pitfalls

- Length is bytes, not characters — the factor-of-two bug is common.
- Do not assume Buffer is null-terminated — read only Length bytes.
- MaximumLength must exceed Length for APIs that write into it.
