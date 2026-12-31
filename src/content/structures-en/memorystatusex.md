---
name: MEMORYSTATUSEX
header: sysinfoapi.h (Windows.h)
summary: >-
  Struct reporting how much physical/virtual memory is free — filled by GlobalMemoryStatusEx.
related: [GlobalMemoryStatusEx, GetSystemInfo]
last_updated: "2026-12-31"
---

Use this to check RAM state. Set `dwLength` to `sizeof(MEMORYSTATUSEX)` before the call or the API fails.

## Definition

```c
typedef struct _MEMORYSTATUSEX {
  DWORD     dwLength;
  DWORD     dwMemoryLoad;
  DWORDLONG ullTotalPhys;
  DWORDLONG ullAvailPhys;
  DWORDLONG ullTotalPageFile;
  DWORDLONG ullAvailPageFile;
  DWORDLONG ullTotalVirtual;
  DWORDLONG ullAvailVirtual;
  DWORDLONG ullAvailExtendedVirtual;
} MEMORYSTATUSEX;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwLength` | DWORD | Caller sets it — sizeof(MEMORYSTATUSEX) |
| `dwMemoryLoad` | DWORD | Percentage of memory in use (0–100) |
| `ullTotalPhys / ullAvailPhys` | DWORDLONG | Total / available physical RAM (bytes) |
| `ullTotalPageFile / ullAvailPageFile` | DWORDLONG | Total / available commit limit |
| `ullTotalVirtual / ullAvailVirtual` | DWORDLONG | Process virtual address space total / free |
| `ullAvailExtendedVirtual` | DWORDLONG | Usually 0 — extended virtual space |

## Pitfalls

- In a 32-bit process ullTotalVirtual shows only 2 GB (or 4 GB) — not the machine's real RAM.
- ullAvailPhys includes standby cache — like Task Manager's 'available'.
