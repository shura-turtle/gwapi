---
name: VirtualQuery
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Asks what kind of memory region an address in your own process sits in — is it committed, what is its protection, how large is it.
why_use: >-
  Memory scanners and debuggers use it to walk and inspect the address space. To check whether an address is readable, you should use this instead of IsBadReadPtr.
related: [VirtualAlloc, VirtualProtect, IsBadReadPtr]
pitfalls:
  - "You have to ask region by region, so to inspect the whole address space you loop and move on to the next region."
keywords: [memory, query, region, scan, mbi]
last_updated: "2026-12-30"
---

## Prototype

```c
SIZE_T VirtualQuery(
  LPCVOID                   lpAddress,
  PMEMORY_BASIC_INFORMATION lpBuffer,
  SIZE_T                    dwLength
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> | The address you want to ask about |
| lpBuffer | <span class="sal sal-out">[out]</span> | The `MEMORY_BASIC_INFORMATION` struct the answer goes into |
| dwLength | <span class="sal sal-in">[in]</span> | Struct size — `sizeof(MEMORY_BASIC_INFORMATION)` |

## The important parts of MEMORY_BASIC_INFORMATION

| Field | Meaning |
|---|---|
| BaseAddress | Address where the region starts |
| RegionSize | Region size |
| State | `MEM_COMMIT` / `MEM_RESERVE` / `MEM_FREE` |
| Protect | Current protection |
| Type | `MEM_PRIVATE` / `MEM_IMAGE` (DLL/exe) / `MEM_MAPPED` |

## Values

**[MEMORY_BASIC_INFORMATION.State, MEMORY_BASIC_INFORMATION.Type, Protect / AllocationProtect Values →](/gwapi/en/api/virtualquery/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCVOID` | Address of a data buffer passed for reading only. The API does not modify it |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| **Buffer** | A place in memory where data is held temporarily. Its size must be set in advance; if it is too small the data is cut off / overflows |
| **Struct** | A form that groups related pieces of information. For example, PROCESS_INFORMATION holds a handle and a PID. Each field has its own meaning |

## Return value

The number of bytes written into the buffer. 0 means failure.

## Example

```c
MEMORY_BASIC_INFORMATION mbi;
VirtualQuery(addr, &mbi, sizeof(mbi));
if (mbi.State == MEM_COMMIT && (mbi.Protect & PAGE_READWRITE))
    printf("writable region, size %zu\n", mbi.RegionSize);
```
