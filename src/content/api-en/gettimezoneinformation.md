---
name: GetTimeZoneInformation
dll: kernel32.dll
header: timezoneapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the machine's timezone information — how far it is from UTC, what its name is, and whether there's daylight saving.
why_use: >-
  Used when you want to do the UTC-to-local conversion yourself, or when you want to log/show the user's timezone.
related: [GetLocalTime, GetSystemTimeAsFileTime, FileTimeToSystemTime]
pitfalls:
  - "The Bias sign is reversed — for UTC+06:30 (Myanmar), Bias is -390. Remember Local = UTC - Bias."
  - "The return value is not a BOOL. Only TIME_ZONE_ID_INVALID (0xFFFFFFFF) is failure; 0 can be success."
  - "If you need the newer dynamic DST rules, use GetDynamicTimeZoneInformation."
keywords: [timezone, UTC, Bias, DST]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetTimeZoneInformation(
  LPTIME_ZONE_INFORMATION lpTimeZoneInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpTimeZoneInformation | <span class="sal sal-out">[out]</span> | LPTIME_ZONE_INFORMATION | Where the answer struct is written |

## Values

**[Return, TIME_ZONE_INFORMATION fields Values →](/gwapi/en/api/gettimezoneinformation/values/)**

## Terms

| Term | Explanation |
|---|---|
| **Timezone** | The clock-difference rule for a place. Myanmar = UTC+06:30 |
| **DST** | Daylight Saving Time — the system of moving the clock one hour forward in summer. Myanmar doesn't have it |
| `DWORD` | A 32-bit unsigned integer (0 – 4,294,967,295). Used for flags, sizes, and error codes |

## Return value

Returns one of `TIME_ZONE_ID_UNKNOWN/STANDARD/DAYLIGHT`. On failure, `TIME_ZONE_ID_INVALID` + `GetLastError()`.

## Example

```c
TIME_ZONE_INFORMATION tzi;
DWORD r = GetTimeZoneInformation(&tzi);
if (r != TIME_ZONE_ID_INVALID)
    printf("bias=%ld name=%ls id=%lu\n", tzi.Bias, tzi.StandardName, r);
/* Myanmar: bias=-390 */
```
