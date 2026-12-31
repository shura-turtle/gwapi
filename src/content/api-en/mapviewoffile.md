---
name: MapViewOfFile
dll: kernel32.dll
header: memoryapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Attaches a mapping object into your own process's memory — touching the
  returned pointer touches the data in the file directly.
why_use: >-
  When you want to read/write a file like an array. After CreateFileMappingW
  this is always the next step.
related: [CreateFileMappingW, UnmapViewOfFile, FlushViewOfFile]
pitfalls:
  - "The offset must be a multiple of 64KB (allocation granularity) — you cannot start just anywhere."
  - "dwNumberOfBytesToMap = 0 maps everything from the offset to the end."
  - "You cannot free() the returned pointer — release it only with UnmapViewOfFile."
keywords: [map view, mmap, pointer, shared memory]
last_updated: "2026-12-30"
---

## Prototype

```c
LPVOID MapViewOfFile(
  HANDLE hFileMappingObject,
  DWORD  dwDesiredAccess,
  DWORD  dwFileOffsetHigh,
  DWORD  dwFileOffsetLow,
  SIZE_T dwNumberOfBytesToMap
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFileMappingObject | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the file mapping — from CreateFileMappingW |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | `FILE_MAP_READ` / `FILE_MAP_WRITE` / `FILE_MAP_ALL_ACCESS` |
| dwFileOffsetHigh / Low | <span class="sal sal-in">[in]</span> | DWORD | Starting position in the file (must be a multiple of 64KB) |
| dwNumberOfBytesToMap | <span class="sal sal-in">[in]</span> | SIZE_T | Size to map. 0 = to the end |

## Values

**[dwDesiredAccess Values →](/gwapi/en/api/mapviewoffile/values/)**

## Terms

### Handle details

A handle is what Windows gives you — it is not the object itself. On this page —

- **`hFileMappingObject`** — handle of the file mapping. Where you get it: CreateFileMappingW. Required rights: only within FILE_MAP_READ/FILE_MAP_WRITE.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number matches, a different type will not work.
- Close it after use — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the file/process itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `SIZE_T` | A memory-size integer. 64-bit on 64-bit Windows — buffer sizes are passed with this |
| `LPVOID` | An address (pointer) that can point to any type. Used where a data buffer is passed |
| **Pointer** | The address of a place in memory. Not the data itself, but where the data is. Like a house address on paper — the paper is not the house |
| **Access rights** | The permissions you request when taking a handle. You cannot do more than you requested. Requesting only what you need makes success more likely |
| **NULL** | The value 0 meaning nothing/not provided. As a pointer it points nowhere |

## Return value

A data pointer on success; `NULL` + `GetLastError()` on failure.

## Example

```c
BYTE *p = (BYTE *)MapViewOfFile(map, FILE_MAP_READ, 0, 0, 0);
if (p) {
    printf("first byte: %02X\n", p[0]);
    UnmapViewOfFile(p);
}
```

## Malicious usage

**Attacker view** — Because this API maps a section into memory, it is used in the second step of section-based injection — making a created section appear in your own or another process's address space so the payload inside runs (Process Injection, T1055). Mapping a file directly to read data also happens, but in injection, mapping with executable permission is the sign to watch for.

**Defender view** — What a defender should look at — Sysmon Event 10 (ProcessAccess), 8 (CreateRemoteThread), and executable memory regions not backed by a file on disk.

Defense — enable EDR memory protection and alert on cross-process access by unsigned processes.
