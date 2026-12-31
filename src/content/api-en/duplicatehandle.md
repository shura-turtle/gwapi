---
name: DuplicateHandle
dll: kernel32.dll
header: handleapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Duplicates a handle — either within your own process, or sending it into another process.
why_use: >-
  Used to hand a file/pipe handle over to a child process, or to duplicate a handle with reduced access (such as read-only). It is one of the basic IPC methods.
related: [SetHandleInformation, GetHandleInformation, CreateProcessW, CloseHandle, OpenProcess]
pitfalls:
  - "The new duplicated handle must be closed with CloseHandle — if you do not close it, it leaks. With DUPLICATE_CLOSE_SOURCE, though, the original closes automatically."
  - "When duplicating into another process, the source/target process handles need PROCESS_DUP_HANDLE (0x0040) access."
  - "The handle number you get back is the target process's number — you cannot use it directly in your own process; you have to send that number to the target somehow (pipe, command line)."
  - "If you give DUPLICATE_SAME_ACCESS, dwDesiredAccess is ignored."
keywords: [duplicate, send handle, IPC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DuplicateHandle(
  HANDLE  hSourceProcessHandle,
  HANDLE  hSourceHandle,
  HANDLE  hTargetProcessHandle,
  LPHANDLE lpTargetHandle,
  DWORD   dwDesiredAccess,
  BOOL    bInheritHandle,
  DWORD   dwOptions
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hSourceProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | The process holding the original handle |
| hSourceHandle | <span class="sal sal-in">[in]</span> | HANDLE | The handle to duplicate |
| hTargetProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | The process the duplicate will end up in |
| lpTargetHandle | <span class="sal sal-out">[out]</span> | LPHANDLE | Where the new handle is written |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | The new handle's access (not needed with SAME_ACCESS) |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Whether to let a child inherit it |
| dwOptions | <span class="sal sal-in">[in]</span> | DWORD | DUPLICATE_* flags |

## Values

All the values used on this page are gathered here — there is no need to look elsewhere.

### DUPLICATE_* values

| Name | Hex | Meaning |
|---|---|---|
| `DUPLICATE_CLOSE_SOURCE` | `0x00000001` | After duplicating, close the original handle |
| `DUPLICATE_SAME_ACCESS` | `0x00000002` | Give exactly the same access as the original |
| `PROCESS_DUP_HANDLE` | `0x00000040` | The access needed for another process |
| `GENERIC_READ` | `0x80000000` | Read access |
| `GENERIC_WRITE` | `0x40000000` | Write access |
| `ERROR_INVALID_HANDLE` | `0x6 (6)` | The handle is not valid |

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given out by Windows. Not the object itself — a number that says "I will use this thing". If the type differs, they cannot be mixed even if the number is the same. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `LPHANDLE` | The address of a HANDLE variable — so the API can write the new handle |
| `BOOL` | `TRUE` (non-zero) = success, `FALSE` (0) = failure. On failure, check the reason with `GetLastError()` |

## Return value

On success `TRUE` + the new handle in lpTargetHandle. On failure `FALSE` + `GetLastError()`.

## Example

```c
HANDLE hDup = NULL;
/* duplicate as read-only within our own process */
if (DuplicateHandle(GetCurrentProcess(), hFile,
                    GetCurrentProcess(), &hDup,
                    GENERIC_READ, FALSE, 0)) {
    /* use hDup */
    CloseHandle(hDup);
}
```

## Malicious usage

**Attacker view** — The API that duplicates an existing handle is used in credential-stealing methods — duplicating another process's (for example LSASS's) handle and reading that process's memory to extract password hashes (LSASS Memory, T1003.001). It is also a form that makes it harder to notice than opening LSASS directly.

**Defender view** — What a defender should watch — access targeting lsass.exe in Sysmon Event 10 (ProcessAccess), and processes that are not normal programs holding many handles.

Defense — Enable Protected Process Light (PPL) and Credential Guard for LSASS, and alert on lsass access in Sysmon 10.
