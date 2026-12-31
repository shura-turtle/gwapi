---
name: STARTUPINFOEXW
header: winbase.h (Windows.h)
summary: >-
  STARTUPINFOW plus an attribute list — for advanced CreateProcessW options like spoofing the parent process.
related: [CreateProcessW, InitializeProcThreadAttributeList, UpdateProcThreadAttribute]
last_updated: "2026-12-31"
---

Used with the EXTENDED_STARTUPINFO_PRESENT flag. lpAttributeList can carry PROC_THREAD_ATTRIBUTE_PARENT_PROCESS and friends.

## Definition

```c
typedef struct _STARTUPINFOEXW {
  STARTUPINFOW                 StartupInfo;
  LPPROC_THREAD_ATTRIBUTE_LIST lpAttributeList;
} STARTUPINFOEXW;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `StartupInfo` | STARTUPINFOW | Normal startup info — cb must be sizeof(STARTUPINFOEXW) |
| `lpAttributeList` | LPPROC_THREAD_ATTRIBUTE_LIST | List built with InitializeProcThreadAttributeList |

## Pitfalls

- If StartupInfo.cb is not sizeof(STARTUPINFOEXW), the attribute list is ignored.
- Free the list with DeleteProcThreadAttributeList.
- Faking the parent is PPID spoofing — a technique EDRs watch for (defensive view).
