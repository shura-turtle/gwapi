---
name: NtUnmapViewOfSection
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  The NT version of UnmapViewOfFile. It unmaps a mapped view, and can also unmap a view in another process.
why_use: >-
  Used for section cleanup / research. Normally just use UnmapViewOfFile.
related: [NtMapViewOfSection]
pitfalls:
  - "Documented alternative: UnmapViewOfFile."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — check it against the phnt headers before using it. ZwUnmapViewOfSection is the kernel-mode name and is identical in user mode."
keywords: [undocumented, ntdll, unmap view]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtUnmapViewOfSection(
  HANDLE ProcessHandle,
  PVOID  BaseAddress
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the process that owns the view — obtained from OpenProcess |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | The address received when the view was mapped |

## Values

**[Return value Values →](/gwapi/en/api/ntunmapviewofsection/values/)**

## Terms

### Handle details

A handle is a value Windows gives you — it is not the object itself. On this page —

- **`ProcessHandle`** — a process handle. Where it comes from: OpenProcess. Required rights: only within the PROCESS_* access you requested — e.g. PROCESS_VM_READ for reading.
- **Types cannot be mixed** — passing a file handle where a process handle is expected fails with an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the numbers match, a different type will not work.
- Close it when you are done — normally CloseHandle, RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PVOID` | An address (pointer) that can point to any type |
| `NTSTATUS` | The status code returned by NT APIs. `0` = success (STATUS_SUCCESS), a negative value = error. It is not the same as a Win32 error code |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Success |
| 0xC0000022 STATUS_ACCESS_DENIED | Not enough access. It may be a protected process / a privilege may be required |
| 0xC000000D STATUS_INVALID_PARAMETER | One of the parameters is wrong |

## Malicious usage

**Attacker view** — This NT API, which removes a mapped section from memory, is used in process hollowing — unmapping the target process's original image and loading your own payload into the freed space instead (Process Hollowing, T1055.012). That is why a process name can look normal while what is actually running inside is malware.

**Defender view** — Sysmon Event 25 (ProcessTampering), a process whose on-disk image differs from its in-memory image, and unusual parent-child relationships.

Defense — enable Sysmon 25 and EDR hollow detection.
