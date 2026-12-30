---
title: "DeviceIoControl တန်ဖိုးများ"
api: "DeviceIoControl"
slug_ref: "deviceiocontrol"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwIoControlCode ကို ဘယ်လို တည်ဆောက်ထားလဲ — CTL_CODE

```c
CTL_CODE(DeviceType, Function, Method, Access)
  = (DeviceType << 16) | (Access << 14) | (Function << 2) | Method
```

ဥပမာ `IOCTL_DISK_GET_DRIVE_GEOMETRY` = `CTL_CODE(0x07, 0x00, 0, 0)` = `0x00070000`။ Driver ရေးတဲ့သူက ကိုယ်ပိုင် code တွေ သတ်မှတ်ထားတာမို့ code အကုန်လုံးကို ဒီမှာ စာရင်းလုပ်လို့မရဘူး — driver ရဲ့ header မှာ ကြည့်ရတယ်။ အောက်မှာ အစိတ်အပိုင်းတွေနဲ့ အသုံးများတဲ့ code တွေ ပေးထားတယ်။

## Method (အောက်ဆုံး 2 bit) — data ဘယ်လို ကူးမလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `METHOD_BUFFERED` | `0x0 (0)` | System buffer ကနေတစ်ဆင့် ကူးတယ် (အလုံခြုံဆုံး၊ အသုံးအများဆုံး) |
| `METHOD_IN_DIRECT` | `0x1 (1)` | Input ကို buffer ကူး၊ output ကို MDL နဲ့ တိုက်ရိုက် |
| `METHOD_OUT_DIRECT` | `0x2 (2)` | Output ကို MDL နဲ့ တိုက်ရိုက် (disk ဖတ်တာ လို) |
| `METHOD_NEITHER` | `0x3 (3)` | Buffer မကူးဘူး၊ pointer တိုက်ရိုက် (အန္တရာယ်အများဆုံး) |

## Access (bit 14-15) — ဘာလုပ်ခွင့် လိုလဲ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FILE_ANY_ACCESS` | `0x0 (0)` | ဘာလုပ်ခွင့်မှ မလိုဘူး |
| `FILE_READ_ACCESS` | `0x1 (1)` | ဖတ်ခွင့်နဲ့ ဖွင့်ထားရမယ် |
| `FILE_WRITE_ACCESS` | `0x2 (2)` | ရေးခွင့်နဲ့ ဖွင့်ထားရမယ် |
| `FILE_READ_ACCESS \| FILE_WRITE_ACCESS` | `0x3 (3)` | ဖတ်+ရေး နှစ်ခုလုံး လိုတယ် |

## DeviceType (အပေါ် 16 bit) — FILE_DEVICE_* အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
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
| `FILE_DEVICE_UNKNOWN` | `0x0022` | မသိတဲ့ device |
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

ကိုယ်ပိုင် driver ဆိုရင် DeviceType က `0x8000` ကနေ `0xFFFF` ကြား သုံးရတယ်။ Function code ကိုယ်ပိုင်ဆိုရင် `0x800` ကနေ `0xFFF` ကြား။

## အသုံးများတဲ့ IOCTL / FSCTL code များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `IOCTL_DISK_GET_DRIVE_GEOMETRY` | `0x00070000` | Disk geometry (cylinder/head/sector) မေး |
| `IOCTL_DISK_GET_PARTITION_INFO` | `0x00074004` | Partition အချက်အလက် မေး |
| `IOCTL_DISK_GET_DRIVE_GEOMETRY_EX` | `0x000700A0` | Geometry အပြည့်အစုံ မေး |
| `IOCTL_DISK_GET_LENGTH_INFO` | `0x0007405C` | Disk/volume အရွယ် (bytes) မေး |
| `IOCTL_DISK_IS_WRITABLE` | `0x00070024` | ရေးလို့ရလား စစ် |
| `IOCTL_DISK_VERIFY` | `0x00070014` | Sector တွေ စစ်ဆေး |
| `IOCTL_DISK_GET_DRIVE_LAYOUT_EX` | `0x00070050` | Partition layout အပြည့်အစုံ မေး |
| `IOCTL_VOLUME_GET_VOLUME_DISK_EXTENTS` | `0x00560000` | Volume က ဘယ် disk တွေပေါ်မှာ ရှိလဲ မေး |
| `IOCTL_STORAGE_QUERY_PROPERTY` | `0x002D1400` | Storage device property မေး (model/serial စသည်) |
| `IOCTL_STORAGE_GET_MEDIA_TYPES` | `0x002D0C00` | Media အမျိုးအစား မေး |
| `IOCTL_STORAGE_EJECT_MEDIA` | `0x002D4808` | CD/DVD ထုတ် |
| `IOCTL_STORAGE_LOAD_MEDIA` | `0x002D480C` | Media ထည့် |
| `FSCTL_LOCK_VOLUME` | `0x00090018` | Volume ကို lock ချ (format လုပ်ခင်) |
| `FSCTL_UNLOCK_VOLUME` | `0x0009001C` | Volume lock ဖြုတ် |
| `FSCTL_DISMOUNT_VOLUME` | `0x00090020` | Volume ကို dismount လုပ် |
| `FSCTL_GET_REPARSE_POINT` | `0x000900A8` | Reparse point (link) data ဖတ် |
| `FSCTL_SET_REPARSE_POINT` | `0x000900A4` | Reparse point သတ်မှတ် |
| `FSCTL_DELETE_REPARSE_POINT` | `0x000900AC` | Reparse point ဖျက် |
| `FSCTL_SET_SPARSE` | `0x000900C4` | ဖိုင်ကို sparse အဖြစ် သတ်မှတ် |
| `FSCTL_SET_COMPRESSION` | `0x0009C040` | NTFS compression ဖွင့်/ပိတ် |
| `FSCTL_QUERY_ALLOCATED_RANGES` | `0x000940CF` | Sparse ဖိုင်ရဲ့ data ရှိတဲ့ နေရာတွေ မေး |
