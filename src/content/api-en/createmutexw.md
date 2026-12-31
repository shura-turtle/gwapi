---
name: CreateMutexW
dll: kernel32.dll
header: synchapi.h
category: synchronization
status: documented
min_windows: Windows XP+
summary: >-
  A mutex is like a lock — while one thread (or process) holds it, the
  others wait. This API creates that mutex object. Named, the lock can be
  shared with other processes too.
why_use: >-
  Most commonly used to stop a program running twice at the same time
  (single-instance app). If a mutex with the same name already exists, you
  know someone is already running before you. Also used to protect shared
  files / shared data from clashing between processes.
related: [OpenMutexW, ReleaseMutex, WaitForSingleObject, CreateEventW]
pitfalls:
  - "If a mutex with the same name already exists, you still get a handle but GetLastError() shows ERROR_ALREADY_EXISTS (183). Getting a handle does not always mean you created a new one."
  - "With bInitialOwner = TRUE, the creating thread owns the lock immediately. Do not forget to release it with ReleaseMutex."
  - "If the thread holding a mutex dies without releasing it, the waiter gets WAIT_ABANDONED. The data may be corrupted, so check carefully."
keywords: [mutex, synchronization, single instance, lock, ERROR_ALREADY_EXISTS]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateMutexW(
  LPSECURITY_ATTRIBUTES lpMutexAttributes,
  BOOL                  bInitialOwner,
  LPCWSTR               lpName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpMutexAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security and handle-inheritance settings. Normally `NULL` |
| bInitialOwner | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = the creating thread owns the mutex immediately. `FALSE` = nobody owns it yet |
| lpName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Mutex name. Name it to share between processes; `NULL` for your own process only. Prefix with `Global\` and all sessions can see it |

## Values

**[Access rights, create flag values →](/gwapi/en/api/createmutexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Address of a struct bundling security settings and whether the handle is passed to child processes. Normally just pass `NULL` |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it, never changes it. The string must end with `\0` |
| `HANDLE` | A handle issued by Windows. Not the file/process itself — a number saying "I will use this". See the [Handle guide](/gwapi/en/guides/what-is-a-handle/) |
| **NULL** | The value 0, meaning "nothing / not supplied". As a pointer it points nowhere |

## Return value

A handle on success, `NULL` on failure (check GetLastError()). Note especially: if a mutex with the same name already exists, a handle is still returned, but GetLastError() shows `ERROR_ALREADY_EXISTS` (183). So check GetLastError() immediately after getting the handle too.

## Example

```c
HANDLE h = CreateMutexW(NULL, FALSE, L"MyApp_SingleInstance");
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }
if (GetLastError() == ERROR_ALREADY_EXISTS) {
    printf("program is already running\n");
    return 0;
}
/* ... main work ... */
CloseHandle(h);
```

## Malicious usage

**Attacker view** — Malware uses mutexes as infection markers — creating a mutex with one fixed name and checking so it only runs once per machine, avoiding infecting itself twice. The mutex name can also be an indicator identifying the malware family (related to Native API, T1106).

**Defender view** — Known malware mutex names appearing, and unsigned processes creating mutexes with strange names. Sysmon has no direct event for this, so use EDR telemetry.

Defense — put mutex indicators from threat intelligence into EDR detection rules.
