---
name: MODULEENTRY32W
header: tlhelp32.h
summary: >-
  One DLL/module loaded in a process — filled by Module32FirstW/NextW.
related: [CreateToolhelp32Snapshot, Module32FirstW, Module32NextW]
last_updated: "2026-12-31"
---

Used with CreateToolhelp32Snapshot(TH32CS_SNAPMODULE, pid). Add TH32CS_SNAPMODULE32 to also see 32-bit modules from a 64-bit process.

## Definition

```c
typedef struct tagMODULEENTRY32W {
  DWORD   dwSize;
  DWORD   th32ModuleID;
  DWORD   th32ProcessID;
  DWORD   GlblcntUsage;
  DWORD   ProccntUsage;
  BYTE   *modBaseAddr;
  DWORD   modBaseSize;
  HMODULE hModule;
  WCHAR   szModule[MAX_MODULE_NAME32 + 1];
  WCHAR   szExePath[MAX_PATH];
} MODULEENTRY32W;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | DWORD | Caller sets sizeof |
| `modBaseAddr` | BYTE* | Base address where the module is loaded |
| `modBaseSize` | DWORD | Module size in bytes |
| `hModule` | HMODULE | Module handle (same as base address) |
| `szModule / szExePath` | WCHAR[] | Name / full path |

## Pitfalls

- modBaseAddr is an address in the other process — you cannot dereference it in yours.
- The first module is usually the exe itself.
