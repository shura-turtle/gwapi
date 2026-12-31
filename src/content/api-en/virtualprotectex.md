---
name: VirtualProtectEx
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Changes memory page protection inside another process.
why_use: >-
  To patch the target's code page you must first make it writable. Or to make shellcode you wrote executable. Required access: `PROCESS_VM_OPERATION`.
related: [VirtualAllocEx, VirtualProtect, WriteProcessMemory]
pitfalls:
  - "After changing protection and patching, you should put it back as it was — otherwise detection is easy and it can also crash."
keywords: [memory, protect, remote, rwx, patch]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualProtectEx(
  HANDLE hProcess,
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flNewProtect,
  PDWORD lpflOldProtect
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | Handle of the target process — from OpenProcess |
| lpAddress | <span class="sal sal-in">[in]</span> | The address to change (inside the target) |
| dwSize | <span class="sal sal-in">[in]</span> | Size (bytes) |
| flNewProtect | <span class="sal sal-in">[in]</span> | The new protection |
| lpflOldProtect | <span class="sal sal-out">[out]</span> | The previous protection is written back. NULL is not allowed |

## Values

**[flNewProtect (PAGE_*) Values →](/gwapi/en/api/virtualprotectex/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `PDWORD` | Address of a DWORD variable — so the API can write the answer number there |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |

## Return value

TRUE / FALSE + GetLastError().

## Example

```c
DWORD old;
VirtualProtectEx(h, addr, 16, PAGE_EXECUTE_READWRITE, &old);
/* patch with WriteProcessMemory */
VirtualProtectEx(h, addr, 16, old, &old);
```

## Malicious usage

**Attacker view** — The remote version of VirtualProtect — it changes another process's memory permissions. In injection it is most often used to flip a payload written as RW over to RX inside the target and execute it (T1055.001). Process hollowing (T1055.012) also needs it to make the replaced image executable again.

**Defender view** — The signal is in the chain — Sysmon 10 (ProcessAccess with VM_OPERATION), then a private region in the target becoming executable, then Sysmon 8 (CreateRemoteThread) following. ETW Threat Intelligence can see a remote protection change directly.

Defense — monitor cross-process protection changes with the EDR and read them together with Sysmon 8/10.
