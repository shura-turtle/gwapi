---
name: VirtualProtect
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  Changes the protection of memory pages in your own process — for example making read-only writable, or writable executable.
why_use: >-
  If you want to patch code (hook, crack), or execute a page you wrote data into, you must change the protection first.
related: [VirtualAlloc, VirtualProtectEx, VirtualQuery]
pitfalls:
  - "A protection change affects the whole page — not just the byte you want to change."
  - "RWX (read+write+execute) pages are the easiest for antivirus to detect, so open them only when needed and close them afterwards."
keywords: [memory, protect, rwx, page protection, patch]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualProtect(
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flNewProtect,
  PDWORD lpflOldProtect
);
```

## Parameters

| Parameter | Direction | Meaning |
|---|---|---|
| lpAddress | <span class="sal sal-in">[in]</span> | Address of the place to change |
| dwSize | <span class="sal sal-in">[in]</span> | Size (bytes). Every page touched changes |
| flNewProtect | <span class="sal sal-in">[in]</span> | The new protection — `PAGE_READWRITE`, `PAGE_EXECUTE_READ`, `PAGE_EXECUTE_READWRITE`, etc. |
| lpflOldProtect | <span class="sal sal-out">[out]</span> | The previous protection is written back in here. Keep it if you want to restore it later. You cannot pass NULL |

## Values

**[flNewProtect (PAGE_*) Values →](/gwapi/en/api/virtualprotect/values/)**

## Terms

| Term | Explanation |
|---|---|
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
VirtualProtect(addr, 16, PAGE_EXECUTE_READWRITE, &old);
/* ... do the patch ... */
VirtualProtect(addr, 16, old, &old);   /* put it back as it was */
FlushInstructionCache(GetCurrentProcess(), addr, 16);
```

## Malicious usage

**Attacker view** — Because it changes memory permissions, loaders use it to flip a payload first written as RW over to RX and run it — a way around W^X (T1620 / defense evasion). Making your own code section writable to patch it or remove hooks is also done with this API.

**Defender view** — Private memory changing from RW to RX/RWX, and image sections becoming writable. EDR / ETW Threat Intelligence can record the protection change; Sysmon has no direct event, so it has to be read as part of a chain.

Defense — watch the RW→RX protection flip in EDR telemetry and alert on executable-memory changes in unsigned processes.
