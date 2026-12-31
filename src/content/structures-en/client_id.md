---
name: CLIENT_ID
header: winternl.h (NT native)
summary: >-
  A process/thread ID pair — NT APIs take PID/TID in this form.
related: [NtOpenProcess, NtOpenThread, NtQueryInformationThread]
last_updated: "2026-12-31"
---

NtOpenProcess/NtOpenThread take a CLIENT_ID pointer. UniqueProcess is the PID, UniqueThread the TID (for threads).

## Definition

```c
typedef struct _CLIENT_ID {
  HANDLE UniqueProcess;
  HANDLE UniqueThread;
} CLIENT_ID;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `UniqueProcess` | HANDLE | The PID (not a handle — just the number) |
| `UniqueThread` | HANDLE | The TID — NULL when opening a process |

## Pitfalls

- Despite the HANDLE type these are not real handles — cast as (HANDLE)(ULONG_PTR)pid.
- It also comes back as ClientId inside THREAD_BASIC_INFORMATION.
