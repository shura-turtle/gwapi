---
name: OSVERSIONINFOEXW
header: winnt.h (Windows.h)
summary: >-
  Windows version info — RtlGetVersion fills it truthfully.
related: [RtlGetVersion, GetVersionExW, VerifyVersionInfoW]
last_updated: "2026-12-31"
---

GetVersionExW lies (reports 6.2) without an app manifest — RtlGetVersion in ntdll gives the real version.

## Definition

```c
typedef struct _OSVERSIONINFOEXW {
  DWORD dwOSVersionInfoSize;
  DWORD dwMajorVersion;
  DWORD dwMinorVersion;
  DWORD dwBuildNumber;
  DWORD dwPlatformId;
  WCHAR szCSDVersion[128];
  WORD  wServicePackMajor;
  WORD  wServicePackMinor;
  WORD  wSuiteMask;
  BYTE  wProductType;
  BYTE  wReserved;
} OSVERSIONINFOEXW;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwOSVersionInfoSize` | DWORD | Set to sizeof |
| `dwMajorVersion / dwMinorVersion` | DWORD | Windows 10/11 = 10.0, Windows 7 = 6.1 |
| `dwBuildNumber` | DWORD | Build number — Windows 11 is 22000+ |
| `wProductType` | BYTE | VER_NT_WORKSTATION (1) / VER_NT_SERVER (3) |
| `szCSDVersion` | WCHAR[128] | Service pack string |

## Pitfalls

- You cannot tell Windows 11 from the major version — check build number 22000+.
- Checking for a feature (does the API exist) beats checking the version.
