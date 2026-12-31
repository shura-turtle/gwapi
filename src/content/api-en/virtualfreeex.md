---
name: VirtualFreeEx
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Releases memory taken with VirtualAllocEx inside another process.
why_use: >-
  To clean up the space taken inside the target after injection. If you do not release it, a memory leak stays in the target process. Required access: `PROCESS_VM_OPERATION`.
related: [VirtualAllocEx, VirtualFree, WriteProcessMemory]
pitfalls:
  - "With MEM_RELEASE, dwSize is 0 and the address must be exactly the starting address VirtualAllocEx returned."
keywords: [memory, free, remote, release]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualFreeEx(
  HANDLE hProcess,
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  dwFreeType
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | Handle of the target process — from OpenProcess |
| lpAddress | <span class="sal sal-in">[in]</span> | The address VirtualAllocEx returned |
| dwSize | <span class="sal sal-in">[in]</span> | 0 with `MEM_RELEASE` |
| dwFreeType | <span class="sal sal-in">[in]</span> | `MEM_RELEASE` releases everything, `MEM_DECOMMIT` undoes only the commit |

## Values


### dwFreeType — MEM_* values

| Name | Hex | Meaning |
|---|---|---|
| `MEM_DECOMMIT` | `0x00004000` | Undoes the commit — the data is lost, the address space stays reserved |
| `MEM_RELEASE` | `0x00008000` | Gives the whole space back — reserve + commit all disappear. dwSize must be 0 |
| `MEM_COALESCE_PLACEHOLDERS` | `0x00000001` | Merges placeholders back together (combined with MEM_RELEASE) |
| `MEM_PRESERVE_PLACEHOLDER` | `0x00000002` | Leaves the placeholder in place (combined with MEM_RELEASE) |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle handed out by Windows. Not the file/process itself — a number saying "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPVOID` | An address (pointer) that can point to any type. Used where you pass a data buffer |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |

## Return value

TRUE / FALSE + GetLastError().

## Example

```c
VirtualFreeEx(h, mem, 0, MEM_RELEASE);
```
