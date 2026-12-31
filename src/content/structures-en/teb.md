---
name: TEB
header: winternl.h (NT native, undocumented)
summary: >-
  Thread Environment Block — the per-thread user-mode struct (undocumented).
related: [GetLastError, SetLastError, NtCurrentTeb]
last_updated: "2026-12-31"
---

On x64 the GS segment points at the TEB — GS:[0x30] is the TEB itself, GS:[0x60] the PEB. It holds LastError, TLS slots, and stack bounds.

## Definition

```c
// Undocumented — layout changes between Windows versions.
// Selected x64 fields with offsets:
typedef struct _TEB {
  PVOID NtTib_ExceptionList;   // 0x00  SEH chain (x86 style)
  PVOID NtTib_StackBase;       // 0x08
  PVOID NtTib_StackLimit;      // 0x10
  PVOID NtTib_Self;            // 0x30  points to this TEB
  CLIENT_ID ClientId;          // 0x40  PID + TID
  PVOID ActiveRpcHandle;       // 0x50
  PVOID ThreadLocalStoragePointer; // 0x58
  PVOID ProcessEnvironmentBlock;   // 0x60  PEB*
  DWORD LastErrorValue;        // 0x68
  // ... TLS slots at 0x1480, etc.
} TEB;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `NtTib_StackBase / StackLimit` | PVOID | Top/bottom bounds of the thread stack |
| `NtTib_Self` | PVOID | Points to the TEB itself (GS:[0x30]) |
| `ClientId` | CLIENT_ID | This thread's PID + TID |
| `ProcessEnvironmentBlock` | PEB* | The process's PEB |
| `LastErrorValue` | DWORD | The value GetLastError reads |

## Pitfalls

- Undocumented — offsets vary by version/architecture (FS segment on x86).
- LastError is per-thread precisely because it lives in the TEB.
