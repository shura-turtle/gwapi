---
name: LdrGetProcedureAddress
dll: ntdll.dll
header: phnt / not in winternl.h (undocumented)
category: dll-loader
status: undocumented
min_windows: NT 3.1+
summary: >-
  An internal API that finds a function address inside a DLL by name or ordinal number.
  <code>GetProcAddress</code> calls this behind the scenes.
why_use: >-
  Seen in programs and malware that want to evade hooking.
  They call this directly to get past security tools that watch
  <code>GetProcAddress</code>. When analyzing, seeing this name tells you
  it is looking up a function address.
related: [GetProcAddress, LdrLoadDll, LdrUnloadDll]
pitfalls:
  - "Undocumented: not officially guaranteed by Microsoft. Behavior can change between Windows versions. The documented replacement is GetProcAddress."
  - "Name is an ANSI_STRING — Length is in bytes, and Buffer may or may not be null-terminated. Prepare it with RtlInitAnsiString. If Name is given, Ordinal is ignored; to look up by ordinal, leave Name NULL."
  - "It does not increase the reference count. If the DLL is unloaded, the address you got becomes invalid."
keywords: [undocumented, ntdll, ldr, export, ordinal, function address]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS LdrGetProcedureAddress(
  PVOID         BaseAddress,
  PANSI_STRING  Name,
  ULONG         Ordinal,
  PVOID         *ProcedureAddress
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | Base address of the DLL. From `LdrLoadDll`, or an `HMODULE` cast to it |
| Name | <span class="sal sal-in">[in]</span> | PANSI_STRING | Function name. Must be given in `ANSI_STRING` form. `NULL` if looking up by ordinal |
| Ordinal | <span class="sal sal-in">[in]</span> | ULONG | Ordinal number. Only used when `Name` is `NULL` |
| ProcedureAddress | <span class="sal sal-out">[out]</span> | PVOID* | Where the function address is written |

If the export is forwarded to another DLL, the loader follows it to the end and returns the real address — the same as `GetProcAddress`.

## Values

**[Return value Values →](/gwapi/en/api/ldrgetprocedureaddress/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | 32-bit unsigned integer. Used in place of DWORD in NT APIs |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. Not the same as a Win32 error code |
| `HMODULE` | Handle to a loaded DLL/exe. In reality it is just its starting address in memory |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success; the address is in ProcedureAddress |
| 0xC000007A STATUS_PROCEDURE_NOT_FOUND | No export with that name |
| 0xC0000138 STATUS_ORDINAL_NOT_FOUND | No export with that ordinal number |
| 0xC000000D STATUS_INVALID_PARAMETER | Bad parameter, for example BaseAddress is not a module |

Windows version note — this API has existed since NT 3.1, but because it is undocumented Microsoft does not guarantee its behavior will not change. Details of forwarded-export handling and error codes can differ between versions. For normal programming, use the documented `GetProcAddress`.

## Example

```c
typedef NTSTATUS (NTAPI *PFN_LdrGetProcedureAddress)(
    PVOID, PANSI_STRING, ULONG, PVOID *);

HMODULE hNtdll = GetModuleHandleW(L"ntdll.dll");
PFN_LdrGetProcedureAddress pGetProc =
    (PFN_LdrGetProcedureAddress)GetProcAddress(
        hNtdll, "LdrGetProcedureAddress");

ANSI_STRING name;
RtlInitAnsiString(&name, "NtQueryInformationProcess");

PVOID proc = NULL;
NTSTATUS st = pGetProc(hNtdll, &name, 0, &proc);
if (NT_SUCCESS(st))
    printf("address: %p\n", proc);
```


## Malicious usage

**Attacker view** — This is the native (ntdll) version of GetProcAddress, used in Dynamic API Resolution and EDR-hook evasion (T1106 Native API, T1027). In concept, if malware looks up function addresses with this API without passing through the Win32 layer, it obtains important functions without tripping the watching hooks. Most often seen in shellcode and reflective loaders.

**Defender view** — There is no direct Event Log. EDRs watch function calls inside ntdll via ETW-TI and catch unusual processes resolving many native APIs. Correlate with Sysmon 7 (ImageLoad).

Defense — normal programs have no need to call this API directly. As a defender, send files with few imports that only look up and call native APIs for sandbox analysis, and keep the EDR updated.
