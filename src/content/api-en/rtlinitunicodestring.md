---
name: RtlInitUnicodeString
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Prepares a UNICODE_STRING struct from a WCHAR string — so you do not have to compute Length and MaximumLength yourself. If you use NT APIs, this is needed first."
why_use: "NT APIs such as NtCreateFile accept strings in UNICODE_STRING form — this helper prepares that form."
related: [RtlUnicodeStringToAnsiString, RtlCompareUnicodeString, NtCreateFile]
pitfalls:
  - "Documented alternative: fill the fields yourself — Length = wcslen(s)*sizeof(WCHAR), MaximumLength = Length + sizeof(WCHAR), Buffer = s."
  - "It does not copy the buffer — it just points at the original string. If the original goes away (leaves the stack), the UNICODE_STRING becomes dangerous."
  - "Length is a byte count, not a character count. It does not include the null terminator."
  - "Passing NULL gives Length=0, Buffer=NULL."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, unicode_string, init]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID RtlInitUnicodeString(
  PUNICODE_STRING DestinationString,
  PCWSTR          SourceString
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| DestinationString | <span class="sal sal-out">[out]</span> | PUNICODE_STRING | Address of the UNICODE_STRING struct to prepare (OUT) |
| SourceString | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PCWSTR | Original WCHAR string (null-terminated); NULL is allowed |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### UNICODE_STRING fields

| Name | Hex | Meaning |
|---|---|---|
| `Length` | `USHORT` | String byte length (without null) |
| `MaximumLength` | `USHORT` | Byte length the buffer can hold (Length + 2) |
| `Buffer` | `PWSTR` | String address — points at the original, not copied |

## Terms

| Term | Explanation |
|---|---|
| `PUNICODE_STRING` | Address of a UNICODE_STRING struct — contains three things: Length (bytes, without null), MaximumLength, Buffer (WCHAR*). Prepare it with RtlInitUnicodeString |
| `PCWSTR` | Address of a null-terminated wide (UTF-16) string |
| `USHORT` | 16-bit unsigned integer |

## Return value

| Value | Meaning |
|---|---|
| VOID | No return value — it fills in DestinationString |

## Example

```c
UNICODE_STRING name;
RtlInitUnicodeString(&name, L"\\??\\C:\\test.txt");
// name.Length = 30 (15 characters x 2 bytes), Buffer points at the original
```
