---
name: VirtualAlloc
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Requests space, page by page, in your own process's memory. Not like malloc — this takes pages directly from the OS.
why_use: >-
  Used when you need a large buffer, want to control page protection yourself, or want to load code into memory and run it. For ordinary data, malloc/HeapAlloc is easier.
related: [VirtualFree, VirtualProtect, VirtualAllocEx]
pitfalls:
  - "If you only MEM_RESERVE and never MEM_COMMIT, you cannot touch it — touching it crashes."
  - "When releasing it, use VirtualFree with MEM_RELEASE and pass size 0."
keywords: [memory, alloc, page, allocate space]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID VirtualAlloc(
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flAllocationType,
  DWORD  flProtect
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | The address you want. Normally `NULL` — Windows picks |
| dwSize | <span class="sal sal-in">[in]</span> | Size to request (bytes). Rounded up to the page size (4096) |
| flAllocationType | <span class="sal sal-in">[in]</span> | `MEM_RESERVE` = hold the space, `MEM_COMMIT` = make it actually usable. Normally both together, `MEM_COMMIT \| MEM_RESERVE` |
| flProtect | <span class="sal sal-in">[in]</span> | `PAGE_READWRITE` normally; `PAGE_EXECUTE_READWRITE` if you will run code |

## What is the difference between Reserve and Commit?

Reserve only marks "keep this space for me"; no real RAM is given yet. Only after Commit can you touch the page. They are split apart in the pattern where you first reserve a large space and then commit it a little at a time as needed.

## Values

**[flAllocationType (MEM_*), flProtect (PAGE_*) Values →](/gwapi/en/api/virtualalloc/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| **NULL** | The value 0, meaning nothing / not supplied. As a pointer it points nowhere |

## Return value

On success, the starting address of the memory you got. On failure, `NULL` + GetLastError().

## Example

```c
LPVOID mem = VirtualAlloc(NULL, 4096,
    MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
if (!mem) { printf("fail: %lu\n", GetLastError()); return 1; }
memset(mem, 0, 4096);
VirtualFree(mem, 0, MEM_RELEASE);
```

## Malicious usage

**Attacker view** — Since it only requests memory inside your own process, it is not very dangerous by itself, but shellcode loaders commonly use it to request executable memory to hold a decrypted payload. It is part of defense evasion / in-memory execution (related to T1620 Reflective Code Loading) — running from memory without putting a file on disk.

**Defender view** — Requesting RWX (read+write+execute) memory is a suspicious signal, especially in processes that normally should not ask for it, like Office / script hosts. EDRs watch for a private executable region appearing and a thread starting from it, via ETW / kernel callbacks. Sysmon has no direct event for it.

Defense — alert in the EDR on RWX private memory + a thread starting from it, and keep AMSI / script scanning on.
