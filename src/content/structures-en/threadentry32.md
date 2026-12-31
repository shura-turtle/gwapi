---
name: THREADENTRY32
header: tlhelp32.h
summary: >-
  One thread entry from a Toolhelp snapshot — filled by Thread32First/Next.
related: [CreateToolhelp32Snapshot, Thread32First, Thread32Next, OpenThread]
last_updated: "2026-12-31"
---

A TH32CS_SNAPTHREAD snapshot returns every thread on the machine — filter by the PID you care about.

## Definition

```c
typedef struct tagTHREADENTRY32 {
  DWORD dwSize;
  DWORD cntUsage;
  DWORD th32ThreadID;
  DWORD th32OwnerProcessID;
  LONG  tpBasePri;
  LONG  tpDeltaPri;
  DWORD dwFlags;
} THREADENTRY32;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | DWORD | Caller sets sizeof |
| `th32ThreadID` | DWORD | The TID |
| `th32OwnerProcessID` | DWORD | Owning PID |
| `tpBasePri / tpDeltaPri` | LONG | Base priority / delta |

## Pitfalls

- Open the thread with OpenThread(THREAD_…, FALSE, th32ThreadID).
- Forget dwSize and Thread32First returns ERROR_BAD_LENGTH.
