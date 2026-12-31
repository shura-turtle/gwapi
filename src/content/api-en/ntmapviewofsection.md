---
name: NtMapViewOfSection
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of MapViewOfFile. Maps a section into a process's memory — your own process or another process.
why_use: >-
  Used in section-based injection / shared memory research. Normally just MapViewOfFile.
related: [NtCreateSection, NtUnmapViewOfSection]
pitfalls:
  - "Documented alternative: MapViewOfFile (for your own process only)."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwMapViewOfSection is the kernel-mode name and is the same in user mode."
keywords: [undocumented, ntdll, map view, section]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtMapViewOfSection(
  HANDLE          SectionHandle,
  HANDLE          ProcessHandle,
  PVOID           *BaseAddress,
  ULONG_PTR       ZeroBits,
  SIZE_T          CommitSize,
  PLARGE_INTEGER  SectionOffset,
  PSIZE_T         ViewSize,
  SECTION_INHERIT InheritDisposition,
  ULONG           AllocationType,
  ULONG           Win32Protect
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SectionHandle | <span class="sal sal-in">[in]</span> | HANDLE | Section to map |
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Which process to map into — that process's handle (GetCurrentProcess() for yourself) |
| BaseAddress | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | PVOID* | IN: desired address (normally NULL), OUT: the address obtained |
| ZeroBits | <span class="sal sal-in">[in]</span> | ULONG_PTR | Normally 0 |
| CommitSize | <span class="sal sal-in">[in]</span> | SIZE_T | Normally 0 |
| SectionOffset | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PLARGE_INTEGER | Starting position within the section; normally NULL |
| ViewSize | <span class="sal sal-inout">[in, out]</span> | PSIZE_T | IN: 0 = everything, OUT: actual mapped size |
| InheritDisposition | <span class="sal sal-in">[in]</span> | SECTION_INHERIT | ViewShare (1) / ViewUnmap (2) |
| AllocationType | <span class="sal sal-in">[in]</span> | ULONG | Normally 0 |
| Win32Protect | <span class="sal sal-in">[in]</span> | ULONG | PAGE_READWRITE, etc. |

## Values

**[InheritDisposition, AllocationType (MEM_*), Win32Protect (PAGE_*) Values →](/gwapi/en/api/ntmapviewofsection/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`SectionHandle`** — handle of the object. Where you get it: the matching create/open API. Required rights: only within the rights requested when it was opened.
- **`ProcessHandle`** — handle of the process. Where you get it: OpenProcess / CreateProcessW (for NT, NtOpenProcess). Required rights: only within the requested PROCESS_* access — e.g. PROCESS_VM_READ to read.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG_PTR` | An integer the same size as a pointer (64-bit on 64-bit Windows) |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `PLARGE_INTEGER` | Address of a 64-bit integer (LARGE_INTEGER) — large numbers such as file size and file pointer |
| `PSIZE_T` | Address of a SIZE_T variable — for writing back the answer size |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. `0` = success (STATUS_SUCCESS); a negative number = error. Not the same as a Win32 error code |
| **Section** | An object for sharing a piece of memory. Mapping a file like memory and sharing data between processes are done with this |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient access. May be a protected process / a privilege may be needed |
| 0xC000000D STATUS_INVALID_PARAMETER | Some parameter is wrong |
| 0xC0000018 STATUS_CONFLICTING_ADDRESSES | Something already exists at the requested address |

## Malicious usage

**Attacker view** — The NT API that maps a section into a process's memory, and a key step in section-based injection and process hollowing (Process Injection, T1055 / Process Hollowing, T1055.012). Mapping your section into the target process puts the payload into that process's memory.

**Defender view** — What a defender should look at — VM operation access in Sysmon Event 10 (ProcessAccess), and Sysmon 25 (ProcessTampering, a hollowing/herpaderping sign).

Defense — enable the EDR's process tampering detection and alert on Sysmon 25.
