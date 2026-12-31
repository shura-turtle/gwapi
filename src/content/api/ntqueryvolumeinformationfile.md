---
name: NtQueryVolumeInformationFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "ဖိုင်ရှိတဲ့ volume (drive) ရဲ့ အချက်အလက် မေးတယ် — နေရာလွတ်၊ file system နာမည် (NTFS လား FAT လား)၊ volume label၊ sector အရွယ် စသဖြင့်။"
why_use: "Drive letter မသိဘဲ handle ကနေပဲ volume အချက်အလက် လိုတဲ့အခါ၊ sector အရွယ်လို အသေးစိတ် လိုတဲ့အခါ။"
related: [NtQueryInformationFile, NtFsControlFile, NtCreateFile]
pitfalls:
  - "Documented alternative: GetVolumeInformationW (label/serial/file system) နဲ့ GetDiskFreeSpaceExW (နေရာလွတ်) — path နဲ့ မေးတဲ့ documented နည်းလမ်း။"
  - "FS_INFORMATION_CLASS က 1 ကနေ စတယ် (0 မဟုတ်ဘူး) — FILE_INFORMATION_CLASS နဲ့ မရောနဲ့။"
  - "နေရာလွတ်က allocation unit (cluster) နဲ့ ပြန်တယ် — byte ရဖို့ SectorsPerAllocationUnit × BytesPerSector နဲ့ မြှောက်ရတယ်။"
  - "FileFsLabelInformation က query အတွက် မဟုတ်ဘူး (set သီးသန့်) — ဒီ function နဲ့ မေးရင် ကျတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueryVolumeInformationFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, volume, free space, နေရာလွတ်, ntfs]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryVolumeInformationFile(
  HANDLE               FileHandle,
  PIO_STATUS_BLOCK     IoStatusBlock,
  PVOID                FsInformation,
  ULONG                Length,
  FS_INFORMATION_CLASS FsInformationClass
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | အဲဒီ volume ပေါ်က ဖိုင်/folder တစ်ခုခုရဲ့ handle (volume ကိုယ်တိုင် ဖွင့်ထားတာလည်း ရတယ်) |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | ရလဒ် အသေးစိတ် |
| FsInformation | <span class="sal sal-out">[out]</span> | PVOID | အဖြေ ထည့်ပေးမယ့် buffer — class အလိုက် struct ကွာတယ် |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ်အစား (byte) |
| FsInformationClass | <span class="sal sal-in">[in]</span> | FS_INFORMATION_CLASS | ဘာမေးမလဲ — အောက်က တန်ဖိုးများ ကြည့် |

## Values

**[FsInformationClass Values →](/gwapi/api/ntqueryvolumeinformationfile/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PIO_STATUS_BLOCK` | NT I/O API က အခြေအနေ (Status) နဲ့ ဖတ်/ရေးရတဲ့ byte အရေအတွက် (Information) ပြန်ရေးပေးတဲ့ struct ရဲ့ လိပ်စာ |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Buffer` | Data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH ပြန်တယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အဖြေ ရပြီ |
| 0x80000005 STATUS_BUFFER_OVERFLOW | Buffer မလောက်ဘူး (label ရှည်တာမျိုး) |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Class မမှန်ဘူး |
| 0xC0000010 STATUS_INVALID_DEVICE_REQUEST | ဒီ device/volume မှာ မရတဲ့ class |

## Example

```c
FILE_FS_SIZE_INFORMATION size;
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtQueryVolumeInformationFile(hFile, &iosb, &size,
    sizeof(size), FileFsSizeInformation);
if (NT_SUCCESS(st)) {
    ULONGLONG cluster = (ULONGLONG)size.SectorsPerAllocationUnit
                      * size.BytesPerSector;
    ULONGLONG freeBytes = size.AvailableAllocationUnits.QuadPart * cluster;
}
```
