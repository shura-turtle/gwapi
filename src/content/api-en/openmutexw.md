---
name: OpenMutexW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  Opens an existing named mutex by name and gets a handle to it.
  CreateMutexW creates one; this opens one someone else created.
why_use: >-
  When two processes share data, one creates the mutex and the other
  opens it with this API and waits to take the lock. You can also try opening it by name
  from outside to check whether a program is running.
related: [CreateMutexW, ReleaseMutex, WaitForSingleObject]
pitfalls:
  - "If the mutex does not exist yet it returns NULL and GetLastError() shows ERROR_FILE_NOT_FOUND (2). The creating side must have run first."
  - "Getting the handle is not enough to take the lock — you still have to wait for it with WaitForSingleObject."
keywords: [mutex, open, synchronization, named mutex]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenMutexW(
  DWORD   dwDesiredAccess,
  BOOL    bInheritHandle,
  LPCWSTR lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | The access requested. Normally `SYNCHRONIZE` (permission to wait on it); `MUTEX_ALL_ACCESS` if you need everything |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | Whether to pass this handle on to a child process. Normally `FALSE` |
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Name of the mutex to open. It must match exactly the name given in CreateMutexW |

## Values

**[Access rights, Create flags Values →](/gwapi/en/api/openmutexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPCWSTR` | The address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, it does not change it. The string must end with `\0` |
| `HANDLE` | A handle given by Windows. It is not the file/process itself — it is a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| **Access rights** | The permissions requested when you obtain a handle. You cannot do more than you asked for. Asking only for what you need makes success more likely |
| **NULL** | The value 0, meaning nothing / not supplied. For a pointer, it points nowhere |

## Return value

A handle on success, `NULL` on failure. `ERROR_FILE_NOT_FOUND` (2) if the mutex does not exist, `ERROR_ACCESS_DENIED` (5) if access is refused.

## Example

```c
HANDLE h = OpenMutexW(SYNCHRONIZE, FALSE, L"MyApp_DataLock");
if (!h) { printf("mutex does not exist yet: %lu\n", GetLastError()); return 1; }
WaitForSingleObject(h, INFINITE);   /* wait until we get the lock */
/* ... work with the shared data ... */
ReleaseMutex(h);
CloseHandle(h);
```

## Malicious usage

**Attacker view** — Malware uses this API, which tries to open an existing mutex, to check "have I already run on this machine" — an infection-marker check where it stops instead of running again if the mutex already exists. It can also be used to avoid running twice in a sandbox (related to Native API, T1106).

**Defender view** — Processes in EDR telemetry trying to open known malware mutex names, and processes that stop immediately after starting.

Defense — collect mutex indicators and record mutex names during sandbox analysis.
