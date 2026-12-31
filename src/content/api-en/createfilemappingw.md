---
name: CreateFileMappingW
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Creates a mapping object so a file can be used like memory. Only when
  combined with MapViewOfFile can you actually touch the data.
why_use: >-
  When you want to touch a large file directly like memory instead of
  reading it piece by piece with ReadFile. Also used to share data
  between processes.
related: [MapViewOfFile, UnmapViewOfFile, CreateFileW, CloseHandle]
pitfalls:
  - "Passing INVALID_HANDLE_VALUE for hFile makes shared memory in RAM with no file behind it — that is how process sharing is done."
  - "Calling again with a named mapping returns the existing one instead of creating a new one — GetLastError() may show ERROR_ALREADY_EXISTS (183); that is not a failure."
  - "Closing the mapping handle alone does not remove the view — UnmapViewOfFile must be done separately."
keywords: [file mapping, mmap, shared memory, CreateFileMappingA]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateFileMappingW(
  HANDLE                hFile,
  LPSECURITY_ATTRIBUTES lpFileMappingAttributes,
  DWORD                 flProtect,
  DWORD                 dwMaximumSizeHigh,
  DWORD                 dwMaximumSizeLow,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | Handle to the open file to map — from CreateFileW. `INVALID_HANDLE_VALUE` for shared memory |
| lpFileMappingAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Normally NULL |
| flProtect | <span class="sal sal-in">[in]</span> | DWORD | `PAGE_READONLY` / `PAGE_READWRITE` — must match the access the file was opened with |
| dwMaximumSizeHigh / Low | <span class="sal sal-in">[in]</span> | DWORD | Mapping size. 0 / 0 for the file's own size |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Name. Other processes can open it by this name. NULL if not needed |

## Values

**[flProtect (PAGE_*) values →](/gwapi/en/api/createfilemappingw/values/)**

## Terms

### Handle details

A handle is issued by Windows — it is not the object itself. On this page —

- **`hFile`** — a handle to a file. Obtained from: CreateFileW. Access needed: only within the GENERIC_READ/GENERIC_WRITE requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected fails (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE), even if the numbers happen to match.
- Close it when done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

A mapping handle on success, `NULL` + `GetLastError()` on failure.

## Example

```c
HANDLE map = CreateFileMappingW(hFile, NULL,
    PAGE_READONLY, 0, 0, NULL);
if (!map) printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — As an API that creates a shared section in memory, it is central to section-based injection — creating a section in your own process, putting a payload in it, then mapping that section into another process and having it run (Process Injection, T1055). Being able to do it entirely in memory without dropping a file on disk makes life hard for defenders.

**Defender view** — Another process opened with unusual access in Sysmon Event 10 (ProcessAccess), combined with Sysmon 8 (CreateRemoteThread), and private executable regions in memory.

Defense — enable your EDR's memory scanning and process-injection detection.
