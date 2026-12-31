---
name: RtlUpcaseUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Converts a UNICODE_STRING to uppercase letters — used when putting it into a normal form for comparison."
why_use: "Uppercasing names first so they can be compared / hashed without distinguishing case."
related: [RtlCompareUnicodeString, RtlInitUnicodeString, RtlHashUnicodeString]
pitfalls:
  - "Documented alternative: CharUpperW / towupper — the documented approaches."
  - "With AllocateDestinationString=TRUE it allocates a buffer, which must be freed with RtlFreeUnicodeString."
  - "With FALSE, the destination buffer must fit the source — if it does not fit, STATUS_BUFFER_OVERFLOW."
  - "Not every character has an uppercase form (Myanmar, etc.) — those characters remain unchanged."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, upcase, uppercase]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlUpcaseUnicodeString(
  PUNICODE_STRING   DestinationString,
  PCUNICODE_STRING  SourceString,
  BOOLEAN           AllocateDestinationString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| DestinationString | <span class="sal sal-inout">[in, out]</span> | PUNICODE_STRING | Result UNICODE_STRING (OUT) |
| SourceString | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | Original to convert |
| AllocateDestinationString | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE: allocates a buffer (free with RtlFreeUnicodeString); FALSE: your own buffer |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### AllocateDestinationString

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `1` | Allocates a buffer — do not forget to free it |
| `FALSE` | `0` | Your own buffer — fill MaximumLength in advance |

## Terms

| Term | Explanation |
|---|---|
| `PUNICODE_STRING` | Address of a UNICODE_STRING struct — contains three things: Length (bytes, without null), MaximumLength, Buffer (WCHAR*). Prepare it with RtlInitUnicodeString |
| `PCUNICODE_STRING` | Address of a UNICODE_STRING given for reading only (const) |
| `BOOLEAN` | 1-byte yes/no. Not the same as Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Converted |
| 0x80000005 STATUS_BUFFER_OVERFLOW | Destination buffer does not fit |
| 0xC0000017 STATUS_NO_MEMORY | Not enough memory |

## Example

```c
UNICODE_STRING src, dst;
RtlInitUnicodeString(&src, L"ntdll.dll");
NTSTATUS st = RtlUpcaseUnicodeString(&dst, &src, TRUE);
if (NT_SUCCESS(st)) {
    // dst = L"NTDLL.DLL"
    RtlFreeUnicodeString(&dst);
}
```
