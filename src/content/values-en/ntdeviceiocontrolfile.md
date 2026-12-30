---
title: "NtDeviceIoControlFile values"
api: "NtDeviceIoControlFile"
slug_ref: "ntdeviceiocontrolfile"
---

All the values used on this page are collected here — no need to look elsewhere.

## IoControlCode — common IOCTLs

| Name | Hex | Meaning |
|---|---|---|
| `IOCTL_STORAGE_QUERY_PROPERTY` | `0x002D1400` | Query disk/device properties |
| `IOCTL_DISK_GET_DRIVE_GEOMETRY` | `0x00070000` | Disk geometry (cylinder/sector) |
| `IOCTL_DISK_GET_LENGTH_INFO` | `0x0007405C` | Disk length (bytes) |
| `IOCTL_DISK_GET_PARTITION_INFO_EX` | `0x00070048` | Partition information |
| `IOCTL_VOLUME_GET_VOLUME_DISK_EXTENTS` | `0x00560000` | Which disk the volume is on |
| `IOCTL_SCSI_PASS_THROUGH` | `0x0004D004` | Send a SCSI command directly |
| `IOCTL_ATA_PASS_THROUGH` | `0x0004D02C` | Send an ATA command directly |
