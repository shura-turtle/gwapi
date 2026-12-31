---
name: RtlUnicodeStringToAnsiString
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Converts a UNICODE_STRING (UTF-16) into an ANSI_STRING (char*) — using the current ANSI codepage."
why_use: "To use a UNICODE_STRING obtained at the NT layer somewhere ANSI is needed."
related: [RtlInitUnicodeString, RtlFreeAnsiString]
pitfalls:
  - "Documented alternative: WideCharToMultiByte — documented, and you can also choose the codepage. Normally just that."
  - "With AllocateDestinationString=TRUE it allocates the buffer and you must free it with RtlFreeAnsiString — forgetting causes a memory leak."
  - "With FALSE, put your own buffer in DestinationString.Buffer/MaximumLength in advance — if it does not fit, STATUS_BUFFER_OVERFLOW fails."
  - "Characters not in the ANSI codepage (Myanmar, etc.) become ? — data is lost."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, unicode to ansi, convert]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlUnicodeStringToAnsiString(
  PANSI_STRING      DestinationString,
  PCUNICODE_STRING  SourceString,
  BOOLEAN           AllocateDestinationString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| DestinationString | <span class="sal sal-inout">[in, out]</span> | PANSI_STRING | Result ANSI_STRING (OUT) — with FALSE, fill Buffer/MaximumLength in advance |
| SourceString | <span class="sal sal-in">[in]</span> | PCUNICODE_STRING | UNICODE_STRING to convert |
| AllocateDestinationString | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE: it allocates the buffer (free with RtlFreeAnsiString); FALSE: use your own buffer |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### AllocateDestinationString

| Name | Hex | Meaning |
|---|---|---|
| `TRUE` | `1` | Allocates a buffer — afterwards you must call RtlFreeAnsiString |
| `FALSE` | `0` | Uses your own buffer — nothing to free |

## Terms

| Term | Explanation |
|---|---|
| `PANSI_STRING` | Address of an ANSI_STRING struct — like UNICODE_STRING, but Buffer is char* (ANSI codepage) |
| `PCUNICODE_STRING` | Address of a UNICODE_STRING given for reading only (const) |
| `BOOLEAN` | 1-byte yes/no. Not the same as Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Converted |
| 0x80000005 STATUS_BUFFER_OVERFLOW | Your buffer does not fit |
| 0xC0000017 STATUS_NO_MEMORY | Not enough memory to allocate the buffer |

## Example

```c
UNICODE_STRING uni;
RtlInitUnicodeString(&uni, L"hello");
ANSI_STRING ansi;
NTSTATUS st = RtlUnicodeStringToAnsiString(&ansi, &uni, TRUE);
if (NT_SUCCESS(st)) {
    // ansi.Buffer = "hello", ansi.Length = 5
    RtlFreeAnsiString(&ansi); // do not forget
}
```
