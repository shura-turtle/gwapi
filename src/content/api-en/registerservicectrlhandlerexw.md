---
name: RegisterServiceCtrlHandlerExW
dll: advapi32.dll
header: winsvc.h
category: services
status: documented
min_windows: Windows XP+
summary: >-
  In a service program you write, registers the function that will receive the commands SCM sends (stop,
  pause, etc.).
why_use: >-
  A service needs this so it knows when it is told to stop and can shut down cleanly.
  The returned handle is used with <b>SetServiceStatus</b> to
  report status.
related: [StartServiceCtrlDispatcherW, SetServiceStatus, ControlService]
pitfalls:
  - "Call it only at the start of ServiceMain. If it is late, SCM may think the service failed to start."
  - "SCM calls the handler from a separate thread — do not do long work inside the handler; it is better to signal ServiceMain to do the work."
  - "The returned SERVICE_STATUS_HANDLE does not need to be closed — do not close it with CloseServiceHandle."
keywords: [service, control handler, RegisterServiceCtrlHandlerExA, receive commands, write a service]
last_updated: "2026-12-30"
---

## Prototype

```c
SERVICE_STATUS_HANDLE RegisterServiceCtrlHandlerExW(
  LPCWSTR               lpServiceName,
  LPHANDLER_FUNCTION_EX lpHandlerProc,
  LPVOID                lpContext
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpServiceName | <span class="sal sal-in">[in]</span> | LPCWSTR | Name of your service |
| lpHandlerProc | <span class="sal sal-in">[in]</span> | LPHANDLER_FUNCTION_EX | Function to call when a command arrives — in the form `DWORD WINAPI Handler(DWORD dwControl, DWORD dwEventType, LPVOID lpEventData, LPVOID lpContext)` |
| lpContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Your own data to pass back to the handler — `NULL` if not needed |

## Values

**[dwControl Values the handler receives →](/gwapi/en/api/registerservicectrlhandlerexw/values/)**

## Terms

| Term | Explanation |
|---|---|
| `LPCWSTR` | Address of a Unicode string (W = wide, 2 bytes per character). C = constant; the API only reads it and does not modify it. The string must end with `\0` |
| `LPVOID` | An address (pointer) that can point to any type. Used where a data buffer is passed |
| `DWORD` | 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPWSTR` | Address of a buffer to put a Unicode string in. The API writes the string there — provide a large enough buffer in advance |
| **Context** | All of a thread's CPU register values collected together. Used to know/change where a thread is while it is stopped |
| **NULL** | The value 0 meaning nothing/not provided. For a pointer, it points nowhere |

## Return value

On success a SERVICE_STATUS_HANDLE (for use with SetServiceStatus), on failure `NULL`. It tends to fail if called from somewhere other than ServiceMain.

## Example

```c
DWORD WINAPI Handler(DWORD ctrl, DWORD ev, LPVOID data, LPVOID ctx) {
    if (ctrl == SERVICE_CONTROL_STOP) {
        /* signal to stop */
        return NO_ERROR;
    }
    return ERROR_CALL_NOT_IMPLEMENTED;
}

VOID WINAPI ServiceMain(DWORD argc, LPWSTR *argv) {
    SERVICE_STATUS_HANDLE h = RegisterServiceCtrlHandlerExW(
        L"MySvc", Handler, NULL);
    if (!h) return;
    /* report status with SetServiceStatus(h, ...) and do the work */
}
```
