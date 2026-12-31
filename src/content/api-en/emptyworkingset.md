---
name: EmptyWorkingSet
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Empties a process's working set — moves its resident pages out of RAM
  toward the standby/modified lists. It is the same as calling
  SetProcessWorkingSetSize(h, -1, -1). From Windows 7 onward it also
  exists in kernel32.dll as K32EmptyWorkingSet.
why_use: >-
  Used when a program finishes a big job and wants to give RAM back, or to
  clear the working set before a memory measurement experiment.
related: [QueryWorkingSet, GetProcessMemoryInfo, OpenProcess]
pitfalls:
  - "The pages leave RAM, but if the process keeps using them they fault back in — the “freed memory” is only momentary. The number drops in Task Manager without really saving anything."
  - "The process handle needs PROCESS_SET_QUOTA access."
  - "Doing this to another process makes it slow the next time it runs — do not do it without a reason."
keywords: [empty working set, K32EmptyWorkingSet, trim memory, free RAM]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EmptyWorkingSet(
  HANDLE hProcess
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process whose working set to empty. For your own process, `GetCurrentProcess()` |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_SET_QUOTA` | `0x0100` | The access right required |
| `SetProcessWorkingSetSize(h,-1,-1)` | `—` | The equivalent call |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Access is insufficient |

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hProcess`** — handle of a process. Source: `OpenProcess` / `GetCurrentProcess`. Access needed: `PROCESS_SET_QUOTA`.
- The pseudo-handle from `GetCurrentProcess()` does not need closing. One from `OpenProcess` must be closed with `CloseHandle`.
- **Types cannot be mixed** — a handle of the wrong type fails even if the number happens to match.
- Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says “use this one” |
| **Working set** | The part of a process's pages actually resident in physical RAM right now |
| **Page fault** | Touching a page that is not in RAM, so Windows has to bring it back from disk/standby — slow |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

On success `TRUE`, on failure `FALSE` + `GetLastError()`.

## Example

```c
#include <windows.h>
#include <psapi.h>
#pragma comment(lib, "psapi.lib")

/* after a big job, give the RAM back */
EmptyWorkingSet(GetCurrentProcess());
```

## Malicious usage

**Attacker view** — Malware sometimes empties its own working set as an anti-forensic step before a memory dump or scan, reducing traces in RAM. The pages remain on the standby list, so they do not vanish completely.

**Defender view** — No dedicated event log. In EDR telemetry, repeated self-trimming is worth a look.

Defense — In memory forensics, examine the standby list too, not only the working set.
