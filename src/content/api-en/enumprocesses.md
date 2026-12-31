---
name: EnumProcesses
dll: psapi.dll
header: psapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Gives the list of PIDs of all processes running now.
  From Windows 7 onward it also exists in kernel32.dll under the name
  K32EnumProcesses, and works the same way.
why_use: >-
  Tools like Task Manager and programs that search for a process
  start from the PID list.
related: [EnumProcessModules, GetModuleBaseNameW, CreateToolhelp32Snapshot, OpenProcess]
pitfalls:
  - "If the array is too small it does not show an error — it just fills it up and returns. If lpcbNeeded equals cb, you need a loop that takes a bigger array and calls again."
  - "cb and lpcbNeeded are byte counts, not PID counts. The count is lpcbNeeded / sizeof(DWORD)."
  - "PID 0 is the System Idle Process. It cannot be opened; skip it."
keywords: [enum processes, K32EnumProcesses, pid list, process list]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL EnumProcesses(
  DWORD   *lpidProcess,
  DWORD   cb,
  LPDWORD lpcbNeeded
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpidProcess | <span class="sal sal-out">[out]</span> | DWORD* | The array to receive the PIDs |
| cb | <span class="sal sal-in">[in]</span> | DWORD | The array size (bytes) |
| lpcbNeeded | <span class="sal sal-out">[out]</span> | LPDWORD | The address where the number of bytes actually written is returned |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### Values

| Name | Hex | Meaning |
|---|---|---|
| `lpidProcess array` | `DWORD[]` | The PID list is returned — cb is the byte size, lpcbNeeded is the bytes actually written |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPDWORD` | The address of a DWORD variable — so the API can write the answer number there |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is. Like a slip of paper with a house address — the paper is not the house |
| **PID** | Process ID, the number of each running program. You can see it in Task Manager |

## Return value

On success `TRUE`, on failure `FALSE` + `GetLastError()`. Be careful — it does not report an insufficient array as a failure. If `lpcbNeeded == cb`, some PIDs may have been left out, so you have to double the array and call again.

## Example

```c
DWORD pids[1024], needed;
if (!EnumProcesses(pids, sizeof(pids), &needed)) return 1;
if (needed == sizeof(pids)) {
    /* the array filled up — take a bigger one and call again */
}
DWORD count = needed / sizeof(DWORD);
for (DWORD i = 0; i < count; i++)
    printf("pid %lu\n", pids[i]);
```


## Malicious usage

**Attacker view** — **Technique — Process Discovery (MITRE ATT&CK T1057).** `EnumProcesses` is a PSAPI function that returns the list of running process IDs, and it is another way malware checks the processes on a machine. Using a different API from the snapshot method may be to evade some detection rules. From the PID list it gets, it goes on to look up process names and decides whether a security tool is present and whether there is a target to inject into.

**Defender view** — There is no dedicated event log, so you have to watch EDR API telemetry and behavior — if injection steps such as Sysmon Event ID 10 (ProcessAccess) and Event ID 8 (CreateRemoteThread) follow the enumeration, the whole chain should be alerted on.

Defense — Configure your EDR to detect the related behavior chain from discovery through to injection.
