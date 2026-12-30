---
title: "GetModuleInformation values"
api: "GetModuleInformation"
slug_ref: "getmoduleinformation"
---

## Fields of the MODULEINFO struct

```c
typedef struct _MODULEINFO {
  LPVOID lpBaseOfDll;
  DWORD  SizeOfImage;
  LPVOID EntryPoint;
} MODULEINFO;
```

| Field | Type | Meaning |
|---|---|---|
| lpBaseOfDll | LPVOID | The starting address where the module is loaded in memory (base address). Despite Dll in the name, this is the same for an exe. Usually the same as the hModule value |
| SizeOfImage | DWORD | The size the module occupies in memory (bytes). From base to base+SizeOfImage is this module's region |
| EntryPoint | LPVOID | The address where the module starts running. For an exe, where the program starts; for a DLL, where DllMain is |

## Access rights required on hProcess

| Name | Hex | Meaning |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Right to query process information (or the limited one below) |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | Right to query only some information — this also works for this API |
| `PROCESS_VM_READ` | `0x0010` | Right to read its memory. This is also required |
