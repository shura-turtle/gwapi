---
name: RtlVerifyVersionInfo
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: Windows 2000+
summary: "Checks whether the Windows version matches a desired condition (for example 'must be greater than 10.0'). The NT function underneath VerifyVersionInfoW — it is not lied to by the shim."
why_use: "When you want version checking done truthfully, without the manifest shim touching it."
related: [RtlGetVersion]
pitfalls:
  - "Documented alternative: VerifyVersionInfoW + VerSetConditionMask — documented, but affected by the shim. Comparing yourself with RtlGetVersion is also clear."
  - "ConditionMask must be built with the VER_SET_CONDITION macro — writing it by hand is error-prone."
  - "Only put the fields you will check in TypeMask — including a field you do not check tends to skew the result."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, verify version]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlVerifyVersionInfo(
  PRTL_OSVERSIONINFOEXW VersionInfo,
  ULONG                 TypeMask,
  ULONGLONG             ConditionMask
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| VersionInfo | <span class="sal sal-in">[in]</span> | PRTL_OSVERSIONINFOEXW | Struct filled with the desired version values |
| TypeMask | <span class="sal sal-in">[in]</span> | ULONG | Which fields to check (VER_MAJORVERSION, etc.) |
| ConditionMask | <span class="sal sal-in">[in]</span> | ULONGLONG | How to compare (must be greater / must be equal) — build with VER_SET_CONDITION |

## Values

**[TypeMask (VER_*), Condition Values →](/gwapi/en/api/rtlverifyversioninfo/values/)**

## Terms

| Term | Explanation |
|---|---|
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `ULONGLONG` | 64-bit unsigned integer |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `Struct` | A template grouping related data together. Each field has its own meaning |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Condition matches |
| 0xC0000059 STATUS_REVISION_MISMATCH | Condition does not match — version is not enough |

## Example

```c
RTL_OSVERSIONINFOEXW req = { sizeof(req) };
req.dwMajorVersion = 10;
ULONGLONG cond = 0;
VER_SET_CONDITION(cond, VER_MAJORVERSION, VER_GREATER_EQUAL);
NTSTATUS st = RtlVerifyVersionInfo(&req, VER_MAJORVERSION, cond);
BOOL isWin10Plus = NT_SUCCESS(st);
```
