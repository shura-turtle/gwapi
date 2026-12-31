---
name: DosDateTimeToFileTime
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Converts an old-era DOS date/time (two 16-bit values) into a FILETIME. ZIP files use this form.
why_use: >-
  You meet this form when reading dates from ZIP archives and FAT filesystems. In modern code there is little need to use it yourself; you mostly just need to read it.
related: [FileTimeToSystemTime, SystemTimeToFileTime, CompareFileTime]
pitfalls:
  - "It treats DOS time as local time and converts it to FILETIME (UTC) — because there is no timezone note, the time tends to be off when the location changes."
  - "Seconds only come in steps of 2 seconds (0, 2, 4...). If you see odd seconds, this is why."
  - "The year is counted from 1980, and only goes up to 2107."
keywords: [DOS date, ZIP, FAT, legacy]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DosDateTimeToFileTime(
  WORD      wFatDate,
  WORD      wFatTime,
  LPFILETIME lpFileTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| wFatDate | <span class="sal sal-in">[in]</span> | WORD | The 16-bit DOS date |
| wFatTime | <span class="sal sal-in">[in]</span> | WORD | The 16-bit DOS time |
| lpFileTime | <span class="sal sal-out">[out]</span> | LPFILETIME | Where the resulting FILETIME is written |

## Values

**[DOS date bit layout, DOS time bit layout Values →](/gwapi/en/api/dosdatetimetofiletime/values/)**

## Terms

| Term | Explanation |
|---|---|
| `FILETIME` | A 64-bit number counting 100-nanosecond (0.0000001 second) units from 1601-01-01 00:00 UTC. Split into two parts, `dwLowDateTime` + `dwHighDateTime`. Not for humans to read; good for comparing/storing |
| `WORD` | A 16-bit unsigned integer (0 – 65,535) |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
WORD dosDate = 0x5C7E, dosTime = 0x6000; /* obtained from a ZIP */
FILETIME ft;
if (DosDateTimeToFileTime(dosDate, dosTime, &ft)) {
    SYSTEMTIME st; FileTimeToSystemTime(&ft, &st);
    printf("%04u-%02u-%02u\n", st.wYear, st.wMonth, st.wDay);
}
```
