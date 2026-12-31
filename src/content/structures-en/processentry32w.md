---
name: PROCESSENTRY32W
header: tlhelp32.h
summary: >-
  One process entry from a Toolhelp snapshot — filled by Process32FirstW/NextW.
related: [CreateToolhelp32Snapshot, Process32FirstW, Process32NextW]
last_updated: "2026-12-31"
---

Used when walking the process list from CreateToolhelp32Snapshot(TH32CS_SNAPPROCESS). Set `dwSize` before calling.

## Definition

```c
typedef struct tagPROCESSENTRY32W {
  DWORD     dwSize;
  DWORD     cntUsage;
  DWORD     th32ProcessID;
  ULONG_PTR th32DefaultHeapID;
  DWORD     th32ModuleID;
  DWORD     cntThreads;
  DWORD     th32ParentProcessID;
  LONG      pcPriClassBase;
  DWORD     dwFlags;
  WCHAR     szExeFile[MAX_PATH];
} PROCESSENTRY32W;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | DWORD | Caller sets sizeof |
| `th32ProcessID` | DWORD | The PID |
| `th32ParentProcessID` | DWORD | Parent PID |
| `cntThreads` | DWORD | Thread count |
| `pcPriClassBase` | LONG | Base priority |
| `szExeFile` | WCHAR[MAX_PATH] | Exe file name (not a full path) |

## Pitfalls

- szExeFile is just the name — for the full path use OpenProcess + QueryFullProcessImageNameW.
- A snapshot is a moment in time — processes can change right after.
