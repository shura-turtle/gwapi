---
title: "DeviceIoControl values"
api: "DeviceIoControl"
slug_ref: "deviceiocontrol"
---

All the values used on this page are collected here — no need to look elsewhere.

## How dwIoControlCode is built — CTL_CODE

```c
CTL_CODE(DeviceType, Function, Method, Access)
  = (DeviceType << 16) | (Access << 14) | (Function << 2) | Method
```

For example, `IOCTL_DISK_GET_DRIVE_GEOMETRY` = `CTL_CODE(0x07, 0x00, 0, 0)` = `0x00070000`. Driver authors define their own codes, so not every code can be listed here — check the driver's header. The parts and commonly used codes are given below.

## Method (lowest 2 bits) — how data is copied

| Name | Hex | Meaning |
|---|---|---|
| `METHOD_BUFFERED` | `0x0 (0)` | Copied through a system buffer (safest, most commonly used) |
| `METHOD_IN_DIRECT` | `0x1 (1)` | Input copied via buffer, output direct via MDL |
| `METHOD_OUT_DIRECT` | `0x2 (2)` | Output direct via MDL (as when reading a disk) |
| `METHOD_NEITHER` | `0x3 (3)` | No buffer copying, direct pointers (most dangerous) |

## Access (bits 14-15) — what access is required

| Name | Hex | Meaning |
|---|---|---|
| `FILE_ANY_ACCESS` | `0x0 (0)` | No access required |
| `FILE_READ_ACCESS` | `0x1 (1)` | Must be opened with read access |
| `FILE_WRITE_ACCESS` | `0x2 (2)` | Must be opened with write access |
| `FILE_READ_ACCESS \| FILE_WRITE_ACCESS` | `0x3 (3)` | Both read and write are required |

## DeviceType (top 16 bits) — main FILE_DEVICE_* values

| Name | Hex | Meaning |
|---|---|---|
| `FILE_DEVICE_BEEP` | `0x0001` | Beep device |
| `FILE_DEVICE_CD_ROM` | `0x0002` | CD-ROM |
| `FILE_DEVICE_CONTROLLER` | `0x0004` | Controller |
| `FILE_DEVICE_DFS` | `0x0006` | Distributed file system |
| `FILE_DEVICE_DISK` | `0x0007` | Disk |
| `FILE_DEVICE_DISK_FILE_SYSTEM` | `0x0008` | Disk file system |
| `FILE_DEVICE_FILE_SYSTEM` | `0x0009` | File system (FSCTL_*) |
| `FILE_DEVICE_KEYBOARD` | `0x000B` | Keyboard |
| `FILE_DEVICE_MAILSLOT` | `0x000C` | Mailslot |
| `FILE_DEVICE_MOUSE` | `0x000F` | Mouse |
| `FILE_DEVICE_MULTI_UNC_PROVIDER` | `0x0010` | UNC provider |
| `FILE_DEVICE_NAMED_PIPE` | `0x0011` | Named pipe |
| `FILE_DEVICE_NETWORK` | `0x0012` | Network |
| `FILE_DEVICE_NETWORK_FILE_SYSTEM` | `0x0014` | Network file system |
| `FILE_DEVICE_NULL` | `0x0015` | Null device |
| `FILE_DEVICE_PARALLEL_PORT` | `0x0016` | Parallel port |
| `FILE_DEVICE_PRINTER` | `0x0018` | Printer |
| `FILE_DEVICE_SCANNER` | `0x0019` | Scanner |
| `FILE_DEVICE_SERIAL_PORT` | `0x001B` | Serial port |
| `FILE_DEVICE_SCREEN` | `0x001C` | Screen |
| `FILE_DEVICE_SOUND` | `0x001D` | Sound |
| `FILE_DEVICE_TAPE` | `0x001F` | Tape |
| `FILE_DEVICE_TRANSPORT` | `0x0021` | Network transport |
| `FILE_DEVICE_UNKNOWN` | `0x0022` | Unknown device |
| `FILE_DEVICE_VIDEO` | `0x0023` | Video |
| `FILE_DEVICE_VIRTUAL_DISK` | `0x0024` | Virtual disk |
| `FILE_DEVICE_BATTERY` | `0x0029` | Battery |
| `FILE_DEVICE_MODEM` | `0x002B` | Modem |
| `FILE_DEVICE_MASS_STORAGE` | `0x002D` | Mass storage (IOCTL_STORAGE_*) |
| `FILE_DEVICE_SMB` | `0x002E` | SMB |
| `FILE_DEVICE_SMARTCARD` | `0x0031` | Smart card |
| `FILE_DEVICE_ACPI` | `0x0032` | ACPI |
| `FILE_DEVICE_DVD` | `0x0033` | DVD |
| `FILE_DEVICE_BLUETOOTH` | `0x003F` | Bluetooth |
| `FILE_DEVICE_VOLUME` | `0x0056` | Volume (IOCTL_VOLUME_*) |

For your own driver, use a DeviceType from `0x8000` to `0xFFFF`. For your own function code, use `0x800` to `0xFFF`.

## Commonly used IOCTL / FSCTL codes

| Name | Hex | Meaning |
|---|---|---|
| `IOCTL_DISK_GET_DRIVE_GEOMETRY` | `0x00070000` | Ask for disk geometry (cylinder/head/sector) |
| `IOCTL_DISK_GET_PARTITION_INFO` | `0x00074004` | Ask for partition information |
| `IOCTL_DISK_GET_DRIVE_GEOMETRY_EX` | `0x000700A0` | Ask for the full geometry |
| `IOCTL_DISK_GET_LENGTH_INFO` | `0x0007405C` | Ask for disk/volume size (bytes) |
| `IOCTL_DISK_IS_WRITABLE` | `0x00070024` | Check whether it is writable |
| `IOCTL_DISK_VERIFY` | `0x00070014` | Verify sectors |
| `IOCTL_DISK_GET_DRIVE_LAYOUT_EX` | `0x00070050` | Ask for the full partition layout |
| `IOCTL_VOLUME_GET_VOLUME_DISK_EXTENTS` | `0x00560000` | Ask which disks a volume sits on |
| `IOCTL_STORAGE_QUERY_PROPERTY` | `0x002D1400` | Ask for a storage device property (model/serial, etc.) |
| `IOCTL_STORAGE_GET_MEDIA_TYPES` | `0x002D0C00` | Ask for media types |
| `IOCTL_STORAGE_EJECT_MEDIA` | `0x002D4808` | Eject CD/DVD |
| `IOCTL_STORAGE_LOAD_MEDIA` | `0x002D480C` | Load media |
| `FSCTL_LOCK_VOLUME` | `0x00090018` | Lock the volume (before formatting) |
| `FSCTL_UNLOCK_VOLUME` | `0x0009001C` | Unlock the volume |
| `FSCTL_DISMOUNT_VOLUME` | `0x00090020` | Dismount the volume |
| `FSCTL_GET_REPARSE_POINT` | `0x000900A8` | Read reparse point (link) data |
| `FSCTL_SET_REPARSE_POINT` | `0x000900A4` | Set a reparse point |
| `FSCTL_DELETE_REPARSE_POINT` | `0x000900AC` | Delete a reparse point |
| `FSCTL_SET_SPARSE` | `0x000900C4` | Mark the file as sparse |
| `FSCTL_SET_COMPRESSION` | `0x0009C040` | Turn NTFS compression on/off |
| `FSCTL_QUERY_ALLOCATED_RANGES` | `0x000940CF` | Ask where the data in a sparse file is |
