---
name: GetVersionExW
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the Windows version numbers (major/minor/build). However,
  it has been deprecated since Windows 8.1 and no longer returns the true values.
  The A version is GetVersionExA.
why_use: >-
  Older code used it to check the Windows version.
  New code should not use it anymore — see the pitfalls below.
related: [GetSystemInfo, IsWow64Process]
pitfalls:
  - "If the manifest does not declare supportedOS, it lies and reports 6.2 (Windows 8) even on Windows 10/11. If you need the true version, use RtlGetVersion (ntdll.dll), or checks such as VersionHelpers' IsWindows10OrGreater()."
  - "Before calling, set dwOSVersionInfoSize to sizeof(OSVERSIONINFOW). Forgetting this makes it fail."
  - "Do not decide whether a feature exists from the version number. Checking directly whether the API/function you need exists is more reliable."
keywords: [get version, GetVersionExA, windows version, check version, deprecated]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetVersionExW(
  LPOSVERSIONINFOW lpVersionInfo
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpVersionInfo | <span class="sal sal-inout">[in, out]</span> | LPOSVERSIONINFOW | Struct that receives the version information. Before calling, you must set `dwOSVersionInfoSize = sizeof(OSVERSIONINFOW)` |

The important fields are `dwMajorVersion`, `dwMinorVersion`, `dwBuildNumber`, `dwPlatformId`, and `szCSDVersion` (service pack string). For more detail you can use `OSVERSIONINFOEXW`.

## Values

**[dwPlatformId, wProductType, wSuiteMask Values →](/gwapi/en/api/getversionexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (nonzero) = success, `FALSE` (0) = failure |
| **Struct** | A layout grouping related data together. For example, PROCESS_INFORMATION contains a handle and a PID. Each field has its own meaning |

## Return value

On success `TRUE`; on failure `FALSE` + `GetLastError()` — a wrong `dwOSVersionInfoSize` gives `ERROR_INVALID_PARAMETER` (87).

## Example

```c
OSVERSIONINFOW vi;
vi.dwOSVersionInfoSize = sizeof(vi);
if (GetVersionExW(&vi))
    printf("version %lu.%lu build %lu\n",
           vi.dwMajorVersion, vi.dwMinorVersion,
           vi.dwBuildNumber);
/* Warning: without a manifest this value can be stuck at 6.2 */
```
