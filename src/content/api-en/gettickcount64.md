---
name: GetTickCount64
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows Vista+
summary: >-
  Returns the time elapsed since Windows started, in milliseconds.
  It's not clock time (what year, what day), it's purely for measuring durations.
why_use: >-
  Used to measure how long a piece of code takes, and to check timeouts.
  Even if the user changes the system clock, this value doesn't go backwards.
related: [QueryPerformanceCounter, Sleep]
pitfalls:
  - "The old GetTickCount is a DWORD, so after 49.7 days it wraps back to 0 (overflow). This 64 one doesn't have that problem."
  - "The precision is only about ~10–16 ms. Use QueryPerformanceCounter if you want to measure to the exact millisecond."
keywords: [tick count, uptime, duration, millisecond]
last_updated: "2026-12-30"
---

## Prototype

```c
ULONGLONG GetTickCount64(void);
```

## Parameters

No parameters.

## Terms

| Term | Explanation |
|---|---|
| `ULONGLONG` | A 64-bit unsigned integer |

## Return value

Returns the duration since Windows started, in milliseconds. There is no failure.

## Example

```c
ULONGLONG start = GetTickCount64();
/* ... the code you want to measure ... */
ULONGLONG elapsed = GetTickCount64() - start;
printf("took %llu ms\n", elapsed);
```

## Malicious usage

**Attacker view** — This API, which measures how long the machine has been running, is used in sandbox checks — if the machine hasn't been on long, malware may assume it's an analysis environment and do nothing; there's also sleeping and then re-measuring to check whether real time actually passed (Time Based Evasion, T1497.003 / System Checks, T1497.001).

**Defender view** — Process patterns that measure uptime repeatedly and then stop, and the EDR's anti-evasion telemetry.

Defense — keep analysis machines with a long uptime like a normal user machine, and add signs of being in use.
