---
name: ReadProcessMemory
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Copies data from another process's memory into your buffer.
  You cannot read the pointer directly — another process's address has no meaning
  inside your process, so you read through this API as an intermediary.
why_use: >-
  For debuggers, cheats, and memory scanners to read values inside a target process.
  Required access: <code>PROCESS_VM_READ</code> (+ normally <code>PROCESS_QUERY_INFORMATION</code>).
related: [WriteProcessMemory, OpenProcess, process-access]
pitfalls:
  - "The address must be a virtual address in the target process. It is usually calculated as module base + offset."
  - "It can return FALSE even when only part was read, so you should check bytesRead."
keywords: [memory, read, read memory, scanner]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReadProcessMemory(
  HANDLE  hProcess,
  LPCVOID lpBaseAddress,
  LPVOID  lpBuffer,
  SIZE_T  nSize,
  SIZE_T  *lpNumberOfBytesRead
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | The handle obtained from OpenProcess |
| lpBaseAddress | <span class="sal sal-in">[in]</span> | The address inside the target process that you want to read |
| lpBuffer | <span class="sal sal-out">[out]</span> | Your buffer that receives it |
| nSize | <span class="sal sal-in">[in]</span> | How many bytes to read |
| lpNumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | Reports the number of bytes actually read. NULL if not needed |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Required access / related values

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_VM_READ` | `0x0010` | The access required for ReadProcessMemory |
| `PROCESS_VM_WRITE` | `0x0020` | The access required for WriteProcessMemory |
| `PROCESS_VM_OPERATION` | `0x0008` | Permission to modify memory |
| `ERROR_PARTIAL_COPY` | `0x12B (299)` | Only part of it was copied |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O is still in progress (overlapped) |
| `ERROR_HANDLE_EOF` | `0x26 (38)` | The end of the file has been reached |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |
| `LPCVOID` | The address of a data buffer given only for reading. The API does not change it |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `int` | A 32-bit integer (can be negative) |
| **Buffer** | A memory area where data is held temporarily. Its size must be set in advance; if it is too small, data is truncated / overflows |

## Return value

TRUE on success. On failure FALSE + GetLastError(). Most common failures: wrong address (ERROR_INVALID_ADDRESS 487), not enough access (5).

## Example

```c
int value = 0; SIZE_T got = 0;
BOOL ok = ReadProcessMemory(h, (LPCVOID)0x00400000,
    &value, sizeof(value), &got);
if (!ok) printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Because it can read another process's memory, it is used in credential dumping (T1003.001) to pull password hashes / tickets out of LSASS memory. Checking a target's memory layout before injection, and a cheat / info-stealer reading a token inside a browser process, also use this API.

**Defender view** — By itself it does not produce a direct event in Sysmon — so defenders look at it together with the earlier step, whether Sysmon Event 10 (ProcessAccess) included VM_READ access and who the source was. ETW Threat Intelligence and EDRs can see cross-process memory reads from a kernel callback.

Defense — monitor LSASS access (Sysmon 10) and enable Credential Guard and LSASS PPL.
