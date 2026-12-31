---
name: DeviceIoControl
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Sends a command directly to a device driver. Special operations that
  cannot be done with file read/write are requested with a control code number.
why_use: >-
  Asking for disk information, talking to a driver, locking a volume.
  It is the main door between a driver writer and its user.
related: [CreateFileW, CloseHandle]
pitfalls:
  - "Control codes differ from driver to driver — sending the wrong one often gives ERROR_INVALID_FUNCTION (1)."
  - "If you give the wrong buffer size, the driver can truncate the data — check bytesReturned."
  - "Many codes need admin — if you get access denied, check that first."
keywords: [ioctl, driver, device, control code]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DeviceIoControl(
  HANDLE       hDevice,
  DWORD        dwIoControlCode,
  LPVOID       lpInBuffer,
  DWORD        nInBufferSize,
  LPVOID       lpOutBuffer,
  DWORD        nOutBufferSize,
  LPDWORD      lpBytesReturned,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hDevice | <span class="sal sal-in">[in]</span> | HANDLE | The handle of a device opened with CreateFileW. For example `L"\\\\.\\C:"` |
| dwIoControlCode | <span class="sal sal-in">[in]</span> | DWORD | The number saying what to do. For example `IOCTL_DISK_GET_DRIVE_GEOMETRY` |
| lpInBuffer / nInBufferSize | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID / DWORD | The data to send to the driver and its size. NULL / 0 if not needed |
| lpOutBuffer / nOutBufferSize | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID / DWORD | The buffer to receive the answer and its size |
| lpBytesReturned | <span class="sal sal-out">[out]</span> | LPDWORD | The number of bytes actually returned |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | For async. Normally NULL |

## Values

**[How dwIoControlCode is constructed, Method, Access, DeviceType, commonly used IOCTL / FSCTL codes Values →](/gwapi/en/api/deviceiocontrol/values/)**

## Terms

### Handle details

A handle is a handle given out by Windows — it is not the object itself. On this page —

- **`hDevice`** — a device handle. Where you get it: CreateFileW (with a device path). Access needed: only within the access requested when it was opened.
- **Types cannot be mixed** — passing a file handle where a process is expected gives an error (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE). Even if the number is the same, a different type will not work.
- Close it when you are done — normally CloseHandle; RegCloseKey for a registry key, CloseServiceHandle for a service, closesocket for a socket. Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details.

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given out by Windows. Not the file/process itself — a number that says "I will use this thing". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `DWORD` | A 32-bit unsigned integer (0 to 4,294,967,295). Commonly used for sizes, flags, and error codes |
| `LPVOID` | An address (pointer) that can point to any type. Used when passing a data buffer |
| `LPDWORD` | The address of a DWORD variable — so the API can write the answer number there |
| `LPOVERLAPPED` | The address of a struct for async I/O — the form where it returns before the job is finished and notifies you later. Normally `NULL` |
| `BOOL` | A true/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |
| **Buffer** | A region of memory for holding data temporarily. Its size must be set in advance; if it is not enough, data is truncated/overflows |

## Return value

On success `TRUE`, on failure `FALSE` + `GetLastError()`.

## Example

```c
HANDLE h = CreateFileW(L"\\\\.\\C:", 0,
    FILE_SHARE_READ | FILE_SHARE_WRITE, NULL,
    OPEN_EXISTING, 0, NULL);
DISK_GEOMETRY geo; DWORD got = 0;
BOOL ok = DeviceIoControl(h, IOCTL_DISK_GET_DRIVE_GEOMETRY,
    NULL, 0, &geo, sizeof(geo), &got, NULL);
CloseHandle(h);
```

## Malicious usage

**Attacker view** — The API that sends a control code to a device/driver is used in BYOVD (Bring Your Own Vulnerable Driver) attacks — the attacker loads a legitimate driver with a weakness themselves and uses this API to command that driver and gain kernel-level access (Exploitation for Privilege Escalation, T1068). From there they go on to things like disabling the EDR and removing defenses (Impair Defenses, T1562.001).

**Defender view** — What a defender should watch — an unexpected new driver appearing in Sysmon Event 6 (DriverLoaded), and drivers from Microsoft's vulnerable driver blocklist showing up.

Defense — Enable HVCI/memory integrity and the Microsoft vulnerable driver blocklist, and alert on every new driver load.
