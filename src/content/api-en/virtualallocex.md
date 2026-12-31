---
name: VirtualAllocEx
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Requests free space in another process's memory.
  VirtualAlloc is for your own process; the Ex version is for someone else's.
why_use: >-
  The first step in an injection chain — take space in the target, write data/code with WriteProcessMemory, run it with CreateRemoteThread. Required access: <code>PROCESS_VM_OPERATION</code>.
related: [WriteProcessMemory, CreateRemoteThread, VirtualAlloc]
pitfalls:
  - "Release it afterwards with VirtualFreeEx. An RWX page is the easiest to detect, so only grant execute when you need it."
keywords: [memory, allocate space, alloc, injection]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID VirtualAllocEx(
  HANDLE hProcess,
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flAllocationType,
  DWORD  flProtect
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | Handle of the target process — from OpenProcess |
| lpAddress | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | The address you want. Normally pass NULL — Windows picks |
| dwSize | <span class="sal sal-in">[in]</span> | Size to request (bytes) |
| flAllocationType | <span class="sal sal-in">[in]</span> | Normally `MEM_COMMIT \| MEM_RESERVE` |
| flProtect | <span class="sal sal-in">[in]</span> | Page protection — `PAGE_READWRITE` for data, `PAGE_EXECUTE_READWRITE` if you will run code (most suspicious to antivirus) |

## Values

**[flAllocationType (MEM_*), flProtect (PAGE_*) Values →](/gwapi/en/api/virtualallocex/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |

## Return value

On success, you get back an address inside the target process. On failure, NULL + GetLastError().

## Example

```c
LPVOID mem = VirtualAllocEx(h, NULL, 4096,
    MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
if (!mem) printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Because this API requests new memory space inside another process, it is normally the second step of an injection chain — open with OpenProcess, request RWX memory with this, write code with WriteProcessMemory, run it with CreateRemoteThread / APC (T1055.001 / T1055.004). It is also used in process hollowing (T1055.012) to request space for the replacement image.

**Defender view** — VM_OPERATION access in Sysmon 10, a new private executable (RWX) region appearing in the target process, then Sysmon 8 (CreateRemoteThread) following it. ETW Threat Intelligence can see remote allocation from the kernel.

Defense — watch RWX allocation into another process with an EDR rule and alert on the Sysmon 8+10 chain together.
