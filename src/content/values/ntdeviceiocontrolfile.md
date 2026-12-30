---
title: "NtDeviceIoControlFile တန်ဖိုးများ"
api: "NtDeviceIoControlFile"
slug_ref: "ntdeviceiocontrolfile"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## IoControlCode — အသုံးများတဲ့ IOCTL များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `IOCTL_STORAGE_QUERY_PROPERTY` | `0x002D1400` | Disk/device property မေး |
| `IOCTL_DISK_GET_DRIVE_GEOMETRY` | `0x00070000` | Disk geometry (cylinder/sector) |
| `IOCTL_DISK_GET_LENGTH_INFO` | `0x0007405C` | Disk အရှည် (byte) |
| `IOCTL_DISK_GET_PARTITION_INFO_EX` | `0x00070048` | Partition အချက်အလက် |
| `IOCTL_VOLUME_GET_VOLUME_DISK_EXTENTS` | `0x00560000` | Volume က ဘယ် disk ပေါ်မှာလဲ |
| `IOCTL_SCSI_PASS_THROUGH` | `0x0004D004` | SCSI command တိုက်ရိုက် ပို့ |
| `IOCTL_ATA_PASS_THROUGH` | `0x0004D02C` | ATA command တိုက်ရိုက် ပို့ |
