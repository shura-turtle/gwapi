---
title: "RtlVerifyVersionInfo values"
api: "RtlVerifyVersionInfo"
slug_ref: "rtlverifyversioninfo"
---

All the values used on this page are collected here — no need to look elsewhere.

## TypeMask — VER_* flags

| Name | Hex | Meaning |
|---|---|---|
| `VER_MINORVERSION` | `0x0000001` | Check the minor version |
| `VER_MAJORVERSION` | `0x0000002` | Check the major version |
| `VER_BUILDNUMBER` | `0x0000004` | Check the build number |
| `VER_PLATFORMID` | `0x0000008` | Check the platform |
| `VER_SERVICEPACKMINOR` | `0x0000010` | Service pack minor |
| `VER_SERVICEPACKMAJOR` | `0x0000020` | Service pack major |
| `VER_SUITENAME` | `0x0000040` | Check the suite |
| `VER_PRODUCT_TYPE` | `0x0000080` | Product type (workstation/server) |

## Condition — how to compare

| Name | Hex | Meaning |
|---|---|---|
| `VER_EQUAL` | `1` | Must be equal |
| `VER_GREATER` | `2` | Must be greater |
| `VER_GREATER_EQUAL` | `3` | Must be greater or equal |
| `VER_LESS` | `4` | Must be less |
| `VER_LESS_EQUAL` | `5` | Must be less or equal |
| `VER_AND` | `6` | All the bits must be present |
| `VER_OR` | `7` | At least one of the bits must be present |
