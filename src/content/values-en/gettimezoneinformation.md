---
title: "GetTimeZoneInformation values"
api: "GetTimeZoneInformation"
slug_ref: "gettimezoneinformation"
---

All the values used on this page are collected here — no need to look anywhere else.

## Return value — TIME_ZONE_ID_*

| Name | Hex | Meaning |
|---|---|---|
| `TIME_ZONE_ID_UNKNOWN` | `0x00000000 (0)` | DST not used / unknown (Myanmar is this one) |
| `TIME_ZONE_ID_STANDARD` | `0x00000001 (1)` | Currently in standard time |
| `TIME_ZONE_ID_DAYLIGHT` | `0x00000002 (2)` | Currently in daylight saving time |
| `TIME_ZONE_ID_INVALID` | `0xFFFFFFFF (-1)` | Failed — check GetLastError |

## TIME_ZONE_INFORMATION fields

| Field | Meaning |
|---|---|
| `Bias` | Minutes offset from UTC. For Myanmar UTC+06:30, Bias = -390 (careful: the sign is reversed) |
| `StandardName` | For example L"Myanmar Standard Time" |
| `StandardDate` | Date standard time starts (SYSTEMTIME) |
| `StandardBias` | Extra minutes added during the standard period (usually 0) |
| `DaylightName` | Daylight time name |
| `DaylightDate` | Date daylight time starts |
| `DaylightBias` | Extra minutes added during the daylight period (usually -60) |
