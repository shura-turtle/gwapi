---
name: NtDeviceIoControlFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Device (disk, driver) ကို အထူး အမိန့် (IOCTL) ပို့တယ်။ DeviceIoControl အောက်က NT function ပဲ — parameter တွေက အတူတူပဲ၊ return က NTSTATUS ဖြစ်သွားတာ ကွာတယ်။"
why_use: "Driver နဲ့ တိုက်ရိုက် စကားပြောတာ၊ disk အချက်အလက် မေးတာ စတဲ့ အလုပ်တွေ။ Win32 ကျော်ပြီး NT layer ကနေ သွားချင်တဲ့အခါ။"
related: [NtFsControlFile, NtCreateFile]
pitfalls:
  - "Documented alternative: DeviceIoControl — documented၊ ပုံမှန်ဆို အဲဒါပဲ သုံး။"
  - "IOCTL code အလိုက် struct ပုံစံ ကွာတယ် — driver documentation ကို စစ်ပြီးမှ သုံး။ Struct မှားရင် driver က reject လုပ်တာ ဒါမှမဟုတ် data အမှား ပြန်တာ ဖြစ်တတ်တယ်။"
  - "Disk ကို တိုက်ရိုက် ရေးတဲ့ IOCTL တွေက admin လိုပြီး data ပျက်နိုင်တယ် — သတိထား။"
  - "STATUS_PENDING ပြန်ရင် IoStatusBlock.Status ကို စောင့်ပြီးမှ ဖတ် — ချက်ချင်း ဖတ်ရင် အဖြေ မမှန်ဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwDeviceIoControlFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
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
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Device ရဲ့ handle — ဥပမာ \\.\PhysicalDrive0 ကို ဖွင့်ထားတာ |
| Event | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Async ပြီးရင် signal လုပ်မယ့် event၊ ပုံမှန် NULL |
| ApcRoutine / ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE / PVOID | Callback နဲ့ သူ့အချက်အလက်၊ ပုံမှန် NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | ရလဒ် — Information က output byte အရေအတွက် |
| IoControlCode | <span class="sal sal-in">[in]</span> | ULONG | IOCTL_* အမိန့်ကုဒ် — အောက်က တန်ဖိုးများ ကြည့် |
| InputBuffer / InputBufferLength | <span class="sal sal-in">[in]</span> | PVOID / ULONG | ပို့မယ့် data နဲ့ အရွယ် |
| OutputBuffer / OutputBufferLength | <span class="sal sal-inout">[in, out]</span> | PVOID / ULONG | အဖြေ buffer နဲ့ အရွယ် |

## Values

**[IoControlCode Values →](/gwapi/api/ntdeviceiocontrolfile/values/)**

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
| 0x00000103 STATUS_PENDING | Async လုပ်နေတုန်း |
| 0xC0000010 STATUS_INVALID_DEVICE_REQUEST | Driver က ဒီ IOCTL ကို မသိဘူး / မရဘူး |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer သေးတယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Admin/access မလောက်ဘူး |

## Example

```c
// Disk အရွယ်အစား မေးတာ
GET_LENGTH_INFORMATION len;
IO_STATUS_BLOCK iosb;
NTSTATUS st = NtDeviceIoControlFile(hDisk, NULL, NULL, NULL, &iosb,
    IOCTL_DISK_GET_LENGTH_INFO, NULL, 0, &len, sizeof(len));
if (NT_SUCCESS(st)) {
    // len.Length.QuadPart = disk byte အရေအတွက်
}
```

## Malicious usage

**Attacker view** — DeviceIoControl ရဲ့ NT ပုံစံဖြစ်လို့ BYOVD တိုက်ခိုက်မှုမှာ Win32 အဆင့် စောင့်ကြည့်မှုကို ကျော်ဖို့ တိုက်ရိုက်ခေါ်သုံးလေ့ရှိတယ် (T1068)။ အားနည်းချက်ရှိတဲ့ driver ကို control code ပို့ပြီး kernel memory ကို ထိခိုက်စေကာ EDR process တွေ ပိတ်ပစ်တဲ့ chain ရဲ့ အဓိက အဆင့်ဖြစ်တယ် (T1562.001)။

**Defender view** — Sysmon Event 6 (DriverLoaded)၊ driver ဖိုင်အသစ် disk ပေါ် ရောက်လာတာ (Sysmon 11) နဲ့ EDR service ရုတ်တရက် ရပ်သွားတာမျိုးပါ။

Defense — driver blocklist နဲ့ HVCI ကို ဖွင့်ထားပြီး kernel driver တင်ခွင့်ကို admin အတွက်ပဲ ကန့်သတ်ပါ။
