---
name: SetLocalTime
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Sets the machine's clock using local time. The time of the whole machine changes.
why_use: >-
  To fix a machine whose clock is wrong, or to shift the time for testing. Normal apps do not need this.
related: [GetLocalTime, GetTimeZoneInformation]
pitfalls:
  - "Admin rights + the SE_SYSTEMTIME_NAME privilege are required. Calling as a normal user gives ERROR_PRIVILEGE_NOT_HELD (1314)."
  - "It affects the whole machine — other programs, logs, and certificate checks can all go wrong. Do not forget to set it back after testing."
  - "The input is local time. If you pass UTC by mistake, it will be off by the timezone difference."
keywords: [set time, fix clock, admin, privilege]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetLocalTime(
  const SYSTEMTIME *lpSystemTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTime | <span class="sal sal-in">[in]</span> | const SYSTEMTIME* | The local time to set |

## Values

**[SYSTEMTIME fields, FILETIME Values →](/gwapi/en/api/setlocaltime/values/)**

## Terms

| Term | Explanation |
|---|---|
| `SYSTEMTIME` | A struct split into year, month, day, hour, minute, second, millisecond. Easy for humans to read. `wDayOfWeek` 0=Sunday … 6=Saturday |
| **Privilege** | A special right. It is present in an admin token but still has to be enabled with AdjustTokenPrivileges |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success `TRUE`. On failure `FALSE` + `GetLastError()`.

## Example

```c
/* must run as Admin */
SYSTEMTIME st;
GetLocalTime(&st);
st.wHour = 12; st.wMinute = 0; st.wSecond = 0;
if (!SetLocalTime(&st))
    printf("fail: %lu\n", GetLastError()); /* 1314 means no privilege */
```
