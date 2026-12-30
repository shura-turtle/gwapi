---
title: "RtlGetVersion values"
api: "RtlGetVersion"
slug_ref: "rtlgetversion"
---

All the values used on this page are collected here — no need to look elsewhere.

## RTL_OSVERSIONINFOW fields

| Name | Hex | Meaning |
|---|---|---|
| `dwOSVersionInfoSize` | `ULONG` | Size of the struct — must be filled in beforehand |
| `dwMajorVersion` | `ULONG` | 10 = Windows 10/11, 6 = Vista/7/8 |
| `dwMinorVersion` | `ULONG` | 0 = Win10/11, 1 = Win7, 2 = Win8, 3 = Win8.1 |
| `dwBuildNumber` | `ULONG` | Build number (for example 22631 = Win11 23H2) |
| `dwPlatformId` | `ULONG` | 2 = NT platform |
| `szCSDVersion` | `WCHAR[128]` | Service pack text |

## What the version numbers mean

| Name | Hex | Meaning |
|---|---|---|
| `10.0` | `—` | Windows 10 / 11 (tell them apart by build) |
| `6.3` | `—` | Windows 8.1 |
| `6.2` | `—` | Windows 8 |
| `6.1` | `—` | Windows 7 |
| `6.0` | `—` | Windows Vista |
