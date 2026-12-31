---
name: StartServiceCtrlDispatcherW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  Connects to the SCM from a service program's main(). Only when this is called
  does the SCM launch your ServiceMain function.
why_use: >-
  The first step when writing a service exe. This API waits without returning
  until all services stop — the <b>dispatcher</b> is
  the intermediary communicating between the SCM and ServiceMain.
related: [RegisterServiceCtrlHandlerExW, SetServiceStatus, CreateServiceW]
pitfalls:
  - "Running a service exe directly from the console makes this API fail (ERROR_FAILED_SERVICE_CONTROLLER_CONNECT 1063) — it works only when launched by the SCM. To test it, install it as a service and start it."
  - "The table must end with {NULL, NULL}. Inside ServiceMain, first call RegisterServiceCtrlHandlerExW and report status with SetServiceStatus — only with these three together is a service complete."
keywords: [service, dispatcher, StartServiceCtrlDispatcherA, servicemain, write a service]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL StartServiceCtrlDispatcherW(
  const SERVICE_TABLE_ENTRYW *lpServiceStartTable
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpServiceStartTable | <span class="sal sal-in">[in]</span> | const SERVICE_TABLE_ENTRYW* | Table pairing service names with their ServiceMain functions — must end with `{NULL, NULL}` |

ServiceMain has the form `VOID WINAPI ServiceMain(DWORD argc, LPWSTR *argv)`.

## Values

All values used on this page are collected here — no need to look elsewhere.

### SERVICE_TABLE_ENTRY values

| Name | Hex | Meaning |
|---|---|---|
| `lpServiceName = NULL` | `NULL` | Marks the end of the list |
| `lpServiceProc` | `—` | ServiceMain function pointer |
| `ERROR_FAILED_SERVICE_CONTROLLER_CONNECT` | `0x427 (1063)` | This error when run from the console — it must run as a service |

## Terms

| Term | Explanation |
|---|---|
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| `LPWSTR` | Address of a buffer to put a Unicode string in. The API writes the string here — give a large enough buffer in advance |
| `int` | 32-bit integer (can be negative) |

## Return value

Returns `TRUE` only after all services have stopped. On failure `FALSE` — running directly from the console gives `ERROR_FAILED_SERVICE_CONTROLLER_CONNECT` (1063).

## Example

```c
VOID WINAPI ServiceMain(DWORD argc, LPWSTR *argv);

int wmain(void) {
    SERVICE_TABLE_ENTRYW table[] = {
        { L"MySvc", ServiceMain },
        { NULL, NULL }
    };
    if (!StartServiceCtrlDispatcherW(table))
        printf("fail: %lu\n", GetLastError());
    return 0;
}
```
