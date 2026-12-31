---
name: NtDeviceIoControlFile
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Sends a special command (IOCTL) to a device (disk, driver). The NT function underneath DeviceIoControl — the parameters are the same; the difference is the return is an NTSTATUS."
why_use: "Work such as talking directly to a driver or asking for disk information. When you want to bypass Win32 and go through the NT layer."
related: [NtFsControlFile, NtCreateFile]
pitfalls:
  - "Documented alternative: DeviceIoControl — documented; normally just use that."
  - "The struct layout differs per IOCTL code — check the driver documentation before using. A wrong struct can make the driver reject it or return wrong data."
  - "IOCTLs that write directly to disk need admin and can destroy data — be careful."
  - "If STATUS_PENDING comes back, wait before reading IoStatusBlock.Status — reading immediately gives a wrong answer."
  - "Undocumented: not officially guaranteed by Microsoft. The signature/struct layout can change between Windows versions — verify against the phnt headers before using. ZwDeviceIoControlFile is the kernel-mode name and is the same in user mode (in ntdll both point to the same stub)."
keywords: [undocumented, ntdll, ioctl, device, driver, disk]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtDeviceIoControlFile(
  HANDLE          FileHandle,
  HANDLE          Event,
  PIO_APC_ROUTINE ApcRoutine,
  PVOID           ApcContext,
  PIO_STATUS_BLOCK IoStatusBlock,
  ULONG           IoControlCode,
  PVOID           InputBuffer,
  ULONG           InputBufferLength,
  PVOID           OutputBuffer,
  ULONG           OutputBufferLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Handle of the device — e.g. opened on \\.\PhysicalDrive0 |
| Event | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Event signaled when async completes; normally NULL |
| ApcRoutine / ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE / PVOID | Callback and its context; normally NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | Result — Information is the output byte count |
| IoControlCode | <span class="sal sal-in">[in]</span> | ULONG | IOCTL_* command code — see the values below |
| InputBuffer / InputBufferLength | <span class="sal sal-in">[in]</span> | PVOID / ULONG | Data to send and its size |
| OutputBuffer / OutputBufferLength | <span class="sal sal-inout">[in, out]</span> | PVOID / ULONG | Answer buffer and its size |

## Values

**[IoControlCode Values →](/gwapi/en/api/ntdeviceiocontrolfile/values/)**

## Terms

| Term | Explanation |
|---|---|
| `HANDLE` | A handle given by Windows. Not the object itself — a number that says "I will use this". Read the [Handle guide](/gwapi/en/guides/what-is-a-handle/) for details |
| `PIO_STATUS_BLOCK` | Address of the struct where NT I/O APIs write back the status (Status) and the number of bytes read/written (Information) |
| `PVOID` | An address (pointer) that can point to any type |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `NTSTATUS` | Status code returned by NT APIs. 0 = success (STATUS_SUCCESS); a negative number (0xC.../0x8...) = error. Not the same as a Win32 error code — check with NT_SUCCESS(status) |
| `Buffer` | A memory area for temporarily holding data. Its size must be set in advance; if too small, STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH is returned |
| `APC` | Asynchronous Procedure Call — a callback invoked interruptingly when the thread enters an alertable wait |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Command finished |
| 0x00000103 STATUS_PENDING | Async operation in progress |
| 0xC0000010 STATUS_INVALID_DEVICE_REQUEST | The driver does not know / cannot do this IOCTL |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer is too small |
| 0xC0000022 STATUS_ACCESS_DENIED | Insufficient admin/access |

## Example

```c
// asking for the disk size
GET_LENGTH_INFORMATION len;
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtDeviceIoControlFile(hDisk, NULL, NULL, NULL, &iosb,
    IOCTL_DISK_GET_LENGTH_INFO, NULL, 0, &len, sizeof(len));
if (NT_SUCCESS(st)) {
    // len.Length.QuadPart = disk size in bytes
}
```

## Malicious usage

**Attacker view** — As the NT form of DeviceIoControl, it is often called directly in BYOVD attacks to bypass Win32-level monitoring (T1068). It is the key step in the chain that sends a control code to a vulnerable driver to corrupt kernel memory and kill EDR processes (T1562.001).

**Defender view** — What a defender should look at — Sysmon Event 6 (DriverLoaded), a new driver file arriving on disk (Sysmon 11), and an EDR service suddenly stopping.

Defense — enable the driver blocklist and HVCI, and restrict kernel driver loading to admins only.
