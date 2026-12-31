---
name: LdrLoadDll
dll: ntdll.dll
header: phnt / not in winternl.h (undocumented)
category: dll-loader
status: undocumented
min_windows: NT 3.1+
summary: >-
  The real internal API that does the work of loading a DLL. <code>LoadLibraryW</code>
  calls this behind the scenes. Mapping the DLL into memory, finding its dependency DLLs,
  and calling <code>DllMain</code> — all the loader's work happens here.
why_use: >-
  Seen in reverse engineering and malware analysis. Programs that want to evade
  API hooking skip <code>LoadLibraryW</code> and call this
  directly. For writing your own new program, you almost never need it.
related: [LoadLibraryW, LoadLibraryExW, LdrGetProcedureAddress, LdrUnloadDll]
pitfalls:
  - "Undocumented: not officially guaranteed by Microsoft. Parameter meanings, flag values, and search behavior can change between Windows versions. The documented replacements are LoadLibraryW / LoadLibraryExW — use those first."
  - "DllName is a UNICODE_STRING — Length is in bytes, not characters, and Buffer may or may not be null-terminated. Preparing it with RtlInitUnicodeString is the least error-prone way."
  - "A successful load increases the reference count. Reduce it again with LdrUnloadDll. While DllMain runs the loader lock is held, so calling this again from inside DllMain can deadlock."
keywords: [undocumented, ntdll, ldr, dll load, loader, unicode_string]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS LdrLoadDll(
  PWCHAR          SearchPath,
  PULONG          DllCharacteristics,
  PUNICODE_STRING DllName,
  PVOID          *BaseAddress
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SearchPath | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PWCHAR | Folder path to search for the DLL. `NULL` if not needed — then it searches in the normal search order |
| DllCharacteristics | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PULONG | Pointer to load-style flags. `NULL` if not needed. The flag values are undocumented, so their meaning can change between versions |
| DllName | <span class="sal sal-in">[in]</span> | PUNICODE_STRING | Name / path of the DLL to load. Must be given in `UNICODE_STRING` form |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID* | Where the DLL's base address is written on success. This is the same as an `HMODULE` |

## Values

**[Flags Values →](/gwapi/en/api/ldrloaddll/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PULONG` | Address of a ULONG variable — for writing the result |
| `PVOID` | An address (pointer) that can point to any type |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative value = error. Not the same as a Win32 error code |
| `HMODULE` | Handle to a loaded DLL/exe. In reality it is just its starting address in memory |
| **Pointer** | The address of a location in memory. Not the data itself, but where the data is — like a slip of paper with a house address; the paper is not the house |
| **Flags** | Options switched on/off one bit at a time. Combine them with `|` (OR), e.g. `GENERIC_READ | GENERIC_WRITE` |
| **NULL** | The value 0, meaning nothing / not provided. As a pointer, it points nowhere |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success; the DLL address is in BaseAddress |
| 0xC0000135 STATUS_DLL_NOT_FOUND | The DLL was not found, or a dependency DLL is missing |
| 0xC000007B STATUS_INVALID_IMAGE_FORMAT | The file is not a DLL, or 32/64-bit mismatch |
| 0xC0000142 STATUS_DLL_INIT_FAILED | Load failed because the DLL's DllMain returned FALSE |
| 0xC000000D STATUS_INVALID_PARAMETER | One of the parameters is wrong |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access |

Unlike `LoadLibraryW`, it does not use `GetLastError()` — check the NTSTATUS directly. Checking success with the `NT_SUCCESS(status)` macro is the convention.

Windows version note — this API has existed since NT 3.1, but its internal behavior (search order, KnownDLLs handling, flag meanings) changes slightly in every version. In particular, search security was tightened after Windows 8. For a program that runs on many versions, the documented `LoadLibraryExW` is safer.

## Example

```c
typedef NTSTATUS (NTAPI *PFN_LdrLoadDll)(
    PWCHAR, PULONG, PUNICODE_STRING, PVOID *);

HMODULE hNtdll = GetModuleHandleW(L"ntdll.dll");
PFN_LdrLoadDll pLdrLoadDll =
    (PFN_LdrLoadDll)GetProcAddress(hNtdll, "LdrLoadDll");

UNICODE_STRING name;
RtlInitUnicodeString(&name, L"winhttp.dll");

PVOID base = NULL;
NTSTATUS st = pLdrLoadDll(NULL, NULL, &name, &base);
if (!NT_SUCCESS(st))
    printf("fail: 0x%08lX\n", st);
```


## Malicious usage

**Attacker view** — Part of the Direct Syscall / Native API abuse technique that uses the native API (ntdll) directly (T1106 Native API). In concept, if an attacker skips the Win32 API (LoadLibrary) and calls this function in ntdll directly, they can evade the antivirus/EDR hooks watching the Win32 layer. This kind of low-level loader is also used in DLL sideloading (T1574.002) and reflective loading loaders.

**Defender view** — Sysmon Event ID 7 (ImageLoad) records a DLL load even when Win32 is bypassed. Image load events also appear in the ETW Microsoft-Windows-Threat-Intelligence and Kernel-Process providers. Most normal programs do not call this API directly, so a process that does can be treated with suspicion.

Defense — in your own programs do not use ntdll functions directly; use only the Win32 API. As a defender, enable the EDR's ETW-TI monitoring and alert on unsigned DLL loads.
