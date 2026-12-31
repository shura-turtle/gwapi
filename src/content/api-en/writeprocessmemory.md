---
name: WriteProcessMemory
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  The reverse of ReadProcessMemory — writing your data into another process's memory.
why_use: >-
  In DLL injection, to write the DLL path into the target, or to change a value.
  Required access: <code>PROCESS_VM_WRITE | PROCESS_VM_OPERATION</code>.
related: [VirtualAllocEx, CreateRemoteThread, ReadProcessMemory]
pitfalls:
  - "After writing code, an instruction cache flush is often needed (FlushInstructionCache). When writing a DLL path, do not forget to count the size including the null terminator."
  - "If the place you write to is a read-only page it tends to fail — change the protection first with VirtualProtectEx."
keywords: [memory, write, write memory, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WriteProcessMemory(
  HANDLE  hProcess,
  LPVOID  lpBaseAddress,
  LPCVOID lpBuffer,
  SIZE_T  nSize,
  SIZE_T  *lpNumberOfBytesWritten
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | Handle of the target process — from OpenProcess |
| lpBaseAddress | <span class="sal sal-in">[in]</span> | The address inside the target where you want to write. Often a place taken with VirtualAllocEx |
| lpBuffer | <span class="sal sal-in">[in]</span> | The data to write (on your side) |
| nSize | <span class="sal sal-in">[in]</span> | Number of bytes |
| lpNumberOfBytesWritten | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | How many were actually written. NULL if you do not need it |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access / related values

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_VM_READ` | `0x0010` | Access required for ReadProcessMemory |
| `PROCESS_VM_WRITE` | `0x0020` | Access required for WriteProcessMemory |
| `PROCESS_VM_OPERATION` | `0x0008` | Permission to modify memory |
| `ERROR_PARTIAL_COPY` | `0x12B (299)` | Only part of it was copied |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is in progress (overlapped) |
| `ERROR_HANDLE_EOF` | `0x26 (38)` | Reached the end of the file |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `LPCVOID` | Address of a data buffer passed for reading only. The API does not modify it |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |

## Return value

TRUE / FALSE + GetLastError().

## Malicious usage

**Attacker view** — The key step of DLL injection (T1055.001) and process hollowing (T1055.012) — used to write a DLL path or shellcode into the target process's memory. In hollowing, malicious code is written in place of a suspended legit process's image.

**Defender view** — Sysmon has no direct event, but the whole chain is visible — Event 10 (ProcessAccess, access including VM_WRITE), then Event 8 (CreateRemoteThread) or new executable memory appearing in the target. EDR / ETW Threat Intelligence can record the cross-process write directly.

Defense — alert on ProcessAccess requesting VM_WRITE + VM_OPERATION together (Sysmon 10) and keep the EDR's cross-process write telemetry on.
