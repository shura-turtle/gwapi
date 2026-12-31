---
name: RtlHashUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Computes the hash value of a UNICODE_STRING — compressing a string into a number, used for lookup in a hash table."
why_use: "When putting names into a hash table to look them up — there are places inside Windows that use this same hash."
related: [RtlCompareUnicodeString, RtlUpcaseUnicodeString, RtlInitUnicodeString]
pitfalls:
  - "Documented alternative: your own hash (FNV, djb2, etc.) — if it does not need to match Windows' internal hash, use your own."
  - "HashAlgorithm can only be 0 (default) or 1 (X65599) — any other value gives STATUS_INVALID_PARAMETER."
  - "With CaseInSensitive=TRUE it uppercases first, then hashes — choose to match how you compare."
  - "Equal hashes do not mean equal strings (collision) — confirm at the end with RtlCompareUnicodeString."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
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

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| String | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | String to hash |
| CaseInSensitive | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, hash without distinguishing upper/lower case |
| HashAlgorithm | <span class="sal sal-in">[in]</span> | ULONG | 0 = default, 1 = X65599 — see the values below |
| HashValue | <span class="sal sal-out">[out]</span> | PULONG | Writes back the hash value (OUT) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### HashAlgorithm — values

| Name | Hex | Meaning |
|---|---|---|
| `HASH_STRING_ALGORITHM_DEFAULT` | `0` | Default algorithm |
| `HASH_STRING_ALGORITHM_X65599` | `1` | X65599 algorithm |
| `HASH_STRING_ALGORITHM_INVALID` | `0xFFFFFFFF` | Invalid value (cannot be used) |

## Terms

| Term | Explanation |
|---|---|
| `PCUNICODE_STRING` | Address of a UNICODE_STRING given for reading only (const) |
| `BOOLEAN` | 1-byte yes/no. Not the same as Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `PULONG` | Address of a ULONG variable — to write the result in (OUT) |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Hash obtained |
| 0xC000000D STATUS_INVALID_PARAMETER | HashAlgorithm is wrong |

## Example

```c
UNICODE_STRING name;
RtlInitUnicodeString(&name, L"ntdll.dll");
ULONG hash;
NTSTATUS st = RtlHashUnicodeString(&name, TRUE,
    HASH_STRING_ALGORITHM_DEFAULT, &hash);
```
