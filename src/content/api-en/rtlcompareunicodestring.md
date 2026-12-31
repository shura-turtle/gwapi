---
name: RtlCompareUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Compares two UNICODE_STRINGs — returns whether they are equal and which comes first. The UNICODE_STRING form of wcscmp."
why_use: "When comparing names obtained from NT APIs — it works even without a null terminator (because it reads by Length)."
related: [RtlInitUnicodeString, RtlUpcaseUnicodeString, RtlHashUnicodeString]
pitfalls:
  - "Documented alternative: wcscmp / _wcsicmp — only for null-terminated strings. CompareStringW also works."
  - "The return value is not an NTSTATUS — it is a LONG comparison result (0 = equal)."
  - "With CaseInSensitive=TRUE, upper/lower case is not distinguished — but it compares with simple upcasing, not full locale rules."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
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
| String1 | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | First string |
| String2 | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | Second string |
| CaseInSensitive | <span class="sal sal-in">[in]</span> | BOOLEAN | If TRUE, compare without distinguishing upper/lower case |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return value

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0` | The two are equal |
| `negative number` | `<0` | String1 comes first (is smaller) |
| `positive number` | `>0` | String1 comes later (is larger) |

## Terms

| Term | Explanation |
|---|---|
| `PCUNICODE_STRING` | Address of a UNICODE_STRING given for reading only (const) |
| `BOOLEAN` | 1-byte yes/no. Not the same as Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `LONG` | 32-bit signed integer |

## Return value

| Value | Meaning |
|---|---|
| LONG | 0 = equal, negative/positive = order — not an NTSTATUS |

## Example

```c
UNICODE_STRING a, b;
RtlInitUnicodeString(&a, L"NTDLL.DLL");
RtlInitUnicodeString(&b, L"ntdll.dll");
LONG r = RtlCompareUnicodeString(&a, &b, TRUE);
// r == 0 (equal because case is not distinguished)
```
