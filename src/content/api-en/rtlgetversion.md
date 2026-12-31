---
name: RtlGetVersion
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: Windows 2000+
summary: "Returns the real Windows version — it is not lied to by the compatibility shim. GetVersionExW tends to lie and say Windows 8 if there is no manifest, but this returns the truth."
why_use: "When you need to know the exact Windows version — this is one of the most used Rtl functions."
related: [RtlVerifyVersionInfo, GetVersionExW]
pitfalls:
  - "Documented alternative: GetVersionExW — but if the app manifest has no supportedOS, it returns a lower version. Version helpers (IsWindows10OrGreater) also depend on the manifest."
  - "dwOSVersionInfoSize must be filled in advance with the struct size — without it, STATUS_INVALID_PARAMETER fails."
  - "Using RTL_OSVERSIONINFOEXW also gives service pack / suite information."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, get version, windows version]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlGetVersion(
  PRTL_OSVERSIONINFOW VersionInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| VersionInformation | <span class="sal sal-inout">[in, out]</span> | PRTL_OSVERSIONINFOW | Struct to put the version information in (fill dwOSVersionInfoSize in advance) |

## Values

**[RTL_OSVERSIONINFOW fields, meaning of version numbers Values →](/gwapi/en/api/rtlgetversion/values/)**

## Terms

| Term | Explanation |
|---|---|
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS), a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `Struct` | A template grouping related data together. Each field has its own meaning |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Version obtained |
| 0xC000000D STATUS_INVALID_PARAMETER | dwOSVersionInfoSize is wrong |

## Example

```c
RTL_OSVERSIONINFOW ver = { sizeof(ver) };
NTSTATUS st = RtlGetVersion(&ver);
if (NT_SUCCESS(st)) {
    // ver.dwMajorVersion, ver.dwMinorVersion, ver.dwBuildNumber
    // e.g. 10.0.22631 = Windows 11
}
```
