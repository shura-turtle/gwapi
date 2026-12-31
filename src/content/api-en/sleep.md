---
name: Sleep
dll: kernel32.dll
header: synchapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Stops the current thread for the specified number of milliseconds.
  During that time, other threads can use the CPU.
why_use: >-
  Used to wait briefly, or to rest inside a loop so it does not eat all the CPU.
related: [GetTickCount64, QueryPerformanceCounter]
pitfalls:
  - "Sleep(0) is not sleeping — if a ready thread with the same priority exists, it yields the CPU and returns immediately. If none exists, it keeps running."
  - "Sleep(INFINITE) stops the thread forever. It cannot wake itself; do not use it on the main thread."
  - "It can take longer than specified; it is not exact. Sleeping on a GUI thread freezes the window (because it cannot handle messages)."
keywords: [sleep, wait, delay, pause]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID Sleep(
  DWORD dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | How long to stop (milliseconds). `0` = yield the CPU, `INFINITE` = stop forever |

## Values

All values used on this page are collected here — no need to look elsewhere.

### dwMilliseconds values

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Yield the turn and return immediately |
| `INFINITE` | `0xFFFFFFFF` | Sleep forever (never wakes) |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |

## Return value

Returns nothing (`VOID`). It cannot fail.

## Example

```c
printf("start\n");
Sleep(1000);          /* wait 1 second */
printf("1 second later\n");
```

## Malicious usage

**Attacker view** — A waiting API is used in sandbox evasion — if malware runs and waits several minutes without doing anything immediately, a sandbox that only inspects briefly may think nothing happens and let it go (Time Based Evasion, T1497.003). There is also spacing out contacts with a C2 so they go unnoticed.

**Defender view** — A process that waits a long time doing nothing after running, and network contact appearing late after Sysmon Event 1 (ProcessCreate).

Defense — enable the sandbox setting that accelerates/skips sleep, and treat waiting processes with suspicion too.
