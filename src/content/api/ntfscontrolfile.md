---
name: NtFsControlFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "File system ကို အထူး အမိန့် (FSCTL) ပို့တယ် — reparse point ဖတ်၊ sparse ဖိုင် လုပ်၊ USN journal ဖတ်၊ volume lock ချ စသဖြင့်။ DeviceIoControl ရဲ့ file-system သီးသန့် ပုံစံ။"
why_use: "Symlink/junction target ကို handle ကနေ ဖတ်တာ၊ sparse ဖိုင်၊ USN change journal နဲ့ ဖိုင်ပြောင်းလဲမှု စောင့်ကြည့်တာ စတဲ့ အဆင့်မြင့် file အလုပ်တွေ။"
related: [NtDeviceIoControlFile, NtCreateFile, NtQueryInformationFile]
pitfalls:
  - "Documented alternative: DeviceIoControl — documented ဖြစ်ပြီး FSCTL code တွေကိုပဲ ပို့တာ။ ပုံမှန်ဆို အဲဒါပဲ သုံး။"
  - "FSCTL code အလိုက် input/output struct ပုံစံ လုံးဝကွာတယ် — code တစ်ခုချင်းစီရဲ့ struct ကို သေချာ စစ်ပြီးမှ သုံး။"
  - "အချို့ FSCTL က admin privilege လိုတယ် (volume lock, USN journal) — STATUS_ACCESS_DENIED / PRIVILEGE_NOT_HELD ကျတတ်တယ်။"
  - "Async ဖြစ်သွားရင် STATUS_PENDING (0x103) ပြန်ပြီး IoStatusBlock ကို နောက်မှ ကြည့်ရတယ် — synchronous handle ဆို ဒါ မဖြစ်ဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwFsControlFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, fsctl, reparse point, usn journal, sparse]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtFsControlFile(
  HANDLE          FileHandle,
  HANDLE          Event,
  PIO_APC_ROUTINE ApcRoutine,
  PVOID           ApcContext,
  PIO_STATUS_BLOCK IoStatusBlock,
  ULONG           FsControlCode,
  PVOID           InputBuffer,
  ULONG           InputBufferLength,
  PVOID           OutputBuffer,
  ULONG           OutputBufferLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | ဖိုင်/folder/volume ရဲ့ handle |
| Event | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Async ပြီးရင် signal လုပ်မယ့် event၊ ပုံမှန် NULL |
| ApcRoutine / ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE / PVOID | Callback နဲ့ သူ့အချက်အလက်၊ ပုံမှန် NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | ရလဒ် — Information က output byte အရေအတွက် |
| FsControlCode | <span class="sal sal-in">[in]</span> | ULONG | FSCTL_* အမိန့်ကုဒ် — အောက်က တန်ဖိုးများ ကြည့် |
| InputBuffer / InputBufferLength | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PVOID / ULONG | အမိန့်နဲ့အတူ ပို့မယ့် data နဲ့ အရွယ်၊ မလိုရင် NULL / 0 |
| OutputBuffer / OutputBufferLength | <span class="sal sal-inout">[in, out]</span> | PVOID / ULONG | အဖြေ ထည့်ပေးမယ့် buffer နဲ့ အရွယ် |

## Values

**[FsControlCode Values →](/gwapi/api/ntfscontrolfile/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PIO_STATUS_BLOCK` | NT I/O API က အခြေအနေ (Status) နဲ့ ဖတ်/ရေးရတဲ့ byte အရေအတွက် (Information) ပြန်ရေးပေးတဲ့ struct ရဲ့ လိပ်စာ |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Buffer` | Data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH ပြန်တယ် |
| `APC` | Asynchronous Procedure Call — thread က alertable wait ထဲ ဝင်တဲ့အခါ ကြားဖြတ် ခေါ်ခံရတဲ့ callback |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အမိန့် ပြီးပြီ |
| 0x00000103 STATUS_PENDING | Async လုပ်နေတုန်း — event/APC စောင့် |
| 0xC0000010 STATUS_INVALID_DEVICE_REQUEST | ဒီ FSCTL ကို ဒီ handle/file system က မသိဘူး |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer သေးတယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Privilege/access မလောက်ဘူး |

## Example

```c
// Symlink/junction ရဲ့ target ကို ဖတ်တာ
BYTE buf[4096];
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtFsControlFile(hLink, NULL, NULL, NULL, &iosb,
    FSCTL_GET_REPARSE_POINT, NULL, 0, buf, sizeof(buf));
if (NT_SUCCESS(st)) {
    REPARSE_DATA_BUFFER *r = (REPARSE_DATA_BUFFER *)buf;
    // r->ReparseTag, r->SymbolicLinkReparseBuffer.PathBuffer ...
}
```
