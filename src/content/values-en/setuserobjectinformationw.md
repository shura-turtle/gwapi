---
title: "SetUserObjectInformationW Values"
api: "SetUserObjectInformationW"
slug_ref: "setuserobjectinformationw"
---

All the values used on this page are collected here — no need to look elsewhere.

## nIndex — UOI_* values (complete, split into writable / not writable)

| Value name | Value | Writable with this API? / Meaning |
|---|---|---|
| `UOI_FLAGS` | `1` | **Yes** — set handle flags with a `USEROBJECTFLAGS` struct |
| `UOI_NAME` | `2` | No — the name (Get side only) |
| `UOI_TYPE` | `3` | No — the type name (Get side only) |
| `UOI_USER_SID` | `4` | No — owner user SID (Get side only) |
| `UOI_HEAPSIZE` | `5` | No — desktop heap size (Get side only, Vista+) |
| `UOI_IO` | `6` | No — whether it is receiving input (Get side only, Vista+) |
| `UOI_TIMERPROC_EXCEPTION_SUPPRESSION` | `7` | **Yes** — whether Windows swallows TimerProc exceptions. hObj = `GetCurrentProcess()`, pvInfo = `BOOL*` (Vista+) |

## USEROBJECTFLAGS.dwFlags

| Name | Hex | Meaning |
|---|---|---|
| (no flag) | `0x0000` | Normal |
| `WSF_VISIBLE` | `0x0001` | The window station is visible — only meaningful for a window station |

## USEROBJECTFLAGS fields

| Field | Meaning |
|---|---|
| fInherit | If `TRUE`, child processes inherit this handle |
| fReserved | Reserved — keep it `FALSE` (0) |
| dwFlags | `WSF_VISIBLE` (`0x0001`) or `0` |
