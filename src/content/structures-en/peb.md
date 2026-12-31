---
name: PEB
header: winternl.h (NT native, undocumented)
summary: >-
  Process Environment Block — the main user-mode info struct of a process (undocumented).
related: [NtQueryInformationProcess, IsDebuggerPresent, GetModuleHandleW]
last_updated: "2026-12-31"
---

Holds loader data (module list), process parameters (command line, image path), heap pointer, and more. NtQueryInformationProcess(ProcessBasicInformation) returns its address. On x64 it is reachable via GS:[0x60] through the TEB.

## Definition

```c
// Undocumented — layout changes between Windows versions.
// Selected x64 fields with offsets:
typedef struct _PEB {
  BYTE  InheritedAddressSpace;   // 0x00
  BYTE  ReadImageFileExecOptions;// 0x01
  BYTE  BeingDebugged;           // 0x02
  BYTE  BitField;                // 0x03
  HANDLE Mutant;                 // 0x08
  PVOID ImageBaseAddress;        // 0x10
  PVOID Ldr;                     // 0x18  PEB_LDR_DATA*
  PVOID ProcessParameters;       // 0x20  RTL_USER_PROCESS_PARAMETERS*
  PVOID SubSystemData;           // 0x28
  PVOID ProcessHeap;             // 0x30
  // ... many more fields
} PEB;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `BeingDebugged` | BYTE | Debugger attached — IsDebuggerPresent reads this |
| `ImageBaseAddress` | PVOID | Base address of the exe image |
| `Ldr` | PEB_LDR_DATA* | Loaded module list (InMemoryOrderModuleList, etc.) |
| `ProcessParameters` | RTL_USER_PROCESS_PARAMETERS* | Command line, image path, environment |
| `ProcessHeap` | PVOID | Default process heap |

## Pitfalls

- Undocumented — fields change between Windows versions. Hard-coded offsets are fragile.
- Patching BeingDebugged is a classic anti-debug trick — worth knowing defensively.
- A WOW64 process has a separate PEB32.
