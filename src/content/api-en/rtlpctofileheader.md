---
name: RtlPcToFileHeader
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Given a code address (PC), it finds the base address of the module (exe/dll) containing that code — the question 'which DLL is this address from?'"
why_use: "When you want to know which module a crash/exception address belongs to, or when making a stack trace."
related: [RtlImageNtHeader, RtlImageDirectoryEntryToData, GetModuleHandleExW]
pitfalls:
  - "Documented alternative: GetModuleHandleExW(GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS, ...) — documented; normally just that."
  - "An address not inside any module (heap/stack/JIT code) returns NULL."
  - "BaseOfImage is an OUT parameter — pass the address of the variable to put the address in."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, pc to file header, module base]
last_updated: "2026-12-30"
---

## Prototype

```c
PVOID RtlPcToFileHeader(
  PVOID  PcValue,
  PVOID *BaseOfImage
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| PcValue | <span class="sal sal-in">[in]</span> | PVOID | Code/data address to check |
| BaseOfImage | <span class="sal sal-out">[out]</span> | PVOID* | Writes back the module base address (OUT) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Return / BaseOfImage

| Name | Hex | Meaning |
|---|---|---|
| `non-NULL` | `—` | Module base address (return and BaseOfImage are the same) |
| `NULL` | `NULL` | Not inside any module |

## Terms

| Term | Explanation |
|---|---|
| `PVOID` | An address (pointer) that can point to any type |

## Return value

| Value | Meaning |
|---|---|
| PVOID | Module base address — NULL if not found |

## Example

```c
PVOID base = NULL;
PVOID result = RtlPcToFileHeader((PVOID)SomeFunction, &base);
// base = base address of the DLL/exe containing SomeFunction
```
