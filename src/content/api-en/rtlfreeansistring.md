---
name: RtlFreeAnsiString
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Frees the ANSI_STRING buffer allocated by RtlUnicodeStringToAnsiString."
why_use: "If you converted with Allocate=TRUE, you must free it with this or there will be a memory leak."
related: [RtlUnicodeStringToAnsiString, RtlInitUnicodeString]
pitfalls:
  - "Documented alternative: none — the allocated buffer comes from the process heap, so it could also be freed with HeapFree, but using this function is more correct."
  - "Freeing an ANSI_STRING that points to your own buffer (stack/array) with this crashes — only free what you got with Allocate=TRUE."
  - "After freeing, it sets Buffer to NULL — freeing twice does nothing."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, free ansi string]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlFreeAnsiString(
  PANSI_STRING AnsiString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| AnsiString | <span class="sal sal-inout">[in, out]</span> | PANSI_STRING | Address of the ANSI_STRING to free |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### After freeing

| Name | Hex | Meaning |
|---|---|---|
| `Buffer` | `NULL` | The pointer is cleared |
| `Length / MaximumLength` | `0` | The lengths become zero |

## Terms

| Term | Explanation |
|---|---|
| `PANSI_STRING` | Address of an ANSI_STRING struct — like UNICODE_STRING, but Buffer is char* (ANSI codepage) |

## Return value

| Value | Meaning |
|---|---|
| VOID | No return value |

## Example

```c
ANSI_STRING ansi;
// ... RtlUnicodeStringToAnsiString(&ansi, &uni, TRUE) ...
RtlFreeAnsiString(&ansi);
```
