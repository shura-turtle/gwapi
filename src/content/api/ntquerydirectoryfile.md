---
name: NtQueryDirectoryFile
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Folder ထဲက ဖိုင်စာရင်းကို တစ်ခါတည်း အများကြီး ဖတ်တယ်။ FindFirstFileW/FindNextFileW အောက်မှာ ဒါပဲ သုံးတာ — Win32 က တစ်ခုချင်း ပြန်ပေးပေမဲ့ ဒါက buffer ထဲ entry အများကြီး ထည့်ပေးတယ်။"
why_use: "ဖိုင်အများကြီးရှိတဲ့ folder ကို မြန်မြန် စာရင်းလုပ်ချင်တဲ့အခါ (file manager, scanner)။ ပုံမှန် program ဆို FindFirstFileW ပဲ လုံလောက်တယ်။"
related: [NtCreateFile, NtQueryInformationFile, FindFirstFileW, FindNextFileW]
pitfalls:
  - "Documented alternative: FindFirstFileW / FindNextFileW (တစ်ခုချင်း) ဒါမှမဟုတ် GetFileInformationByHandleEx(FileIdBothDirectoryInfo) — အဲဒါက documented ဖြစ်ပြီး ဒီ NT function ရဲ့ အပေါ်က wrapper ပဲ။"
  - "Buffer ထဲက entry တွေကို NextEntryOffset နဲ့ လျှောက်ရတယ် — struct အရွယ်နဲ့ မလျှောက်နဲ့။ နာမည်က null နဲ့ မဆုံးဘူး၊ FileNameLength (byte) နဲ့ပဲ ဖတ်။"
  - "ပထမခေါ်မှာ RestartScan=TRUE၊ နောက်အခေါ်တွေမှာ FALSE။ STATUS_NO_MORE_FILES (0x80000006) ရရင် စာရင်းကုန်ပြီ — error မဟုတ်ဘူး။"
  - "FileName pattern (ဥပမာ *.txt) ကို ပထမခေါ်မှာပဲ ပေးလို့ရတယ်၊ နောက်ပိုင်း ပြောင်းလို့မရဘူး။ Pattern မပေးရင် အကုန်ပြန်တယ် (. နဲ့ .. လည်း ပါတတ်တယ်)။"
  - "Folder handle ကို FILE_LIST_DIRECTORY | SYNCHRONIZE နဲ့ ဖွင့်ထားရမယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueryDirectoryFile ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, directory, list files, folder, ဖိုင်စာရင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryDirectoryFile(
  HANDLE                 FileHandle,
  HANDLE                 Event,
  PIO_APC_ROUTINE        ApcRoutine,
  PVOID                  ApcContext,
  PIO_STATUS_BLOCK       IoStatusBlock,
  PVOID                  FileInformation,
  ULONG                  Length,
  FILE_INFORMATION_CLASS FileInformationClass,
  BOOLEAN                ReturnSingleEntry,
  PUNICODE_STRING        FileName,
  BOOLEAN                RestartScan
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | Folder ရဲ့ handle — NtCreateFile နဲ့ FILE_LIST_DIRECTORY ပါအောင် ဖွင့်ထား |
| Event | <span class="sal sal-in">[in]</span> | HANDLE | Async I/O ပြီးရင် signal လုပ်မယ့် event၊ synchronous ဆို NULL |
| ApcRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PIO_APC_ROUTINE | ပြီးရင် ခေါ်မယ့် callback၊ ပုံမှန် NULL |
| ApcContext | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PVOID | Callback ကို ပြန်ပေးမယ့် ကိုယ့်အချက်အလက်၊ ပုံမှန် NULL |
| IoStatusBlock | <span class="sal sal-out">[out]</span> | PIO_STATUS_BLOCK | ရလဒ် အသေးစိတ် — Information က buffer ထဲ ရေးလိုက်တဲ့ byte အရေအတွက် |
| FileInformation | <span class="sal sal-out">[out]</span> | PVOID | Entry တွေ ထည့်ပေးမယ့် buffer (ကိုယ်ခွဲထားတာ) |
| Length | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ်အစား (byte) — ကြီးလေ တစ်ခါတည်း များများရလေ (64KB လောက်က ကောင်း) |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFORMATION_CLASS | ဘယ်လို entry ပုံစံ လိုချင်လဲ — အောက်က တန်ဖိုးများ ကြည့် (directory class တွေပဲ ရတယ်) |
| ReturnSingleEntry | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို တစ်ခုပဲ ပြန် (FindNextFile ပုံစံ)၊ FALSE ဆို ဆန့်သလောက် အများကြီး |
| FileName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PUNICODE_STRING | ရှာမယ့် ပုံစံ (ဥပမာ *.txt)၊ အကုန်လိုချင်ရင် NULL |
| RestartScan | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို စာရင်းအစကနေ ပြန်စ၊ FALSE ဆို ရပ်ခဲ့တဲ့နေရာက ဆက် |

## Values

**[FileInformationClass, Entry struct အထဲက field အရေးကြီးတာများ Values →](/gwapi/api/ntquerydirectoryfile/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PIO_STATUS_BLOCK` | NT I/O API က အခြေအနေ (Status) နဲ့ ဖတ်/ရေးရတဲ့ byte အရေအတွက် (Information) ပြန်ရေးပေးတဲ့ struct ရဲ့ လိပ်စာ |
| `PUNICODE_STRING` | UNICODE_STRING struct ရဲ့ လိပ်စာ — Length (byte, null မပါ), MaximumLength, Buffer (WCHAR*) သုံးခုပါတယ်။ RtlInitUnicodeString နဲ့ ပြင်ဆင် |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Buffer` | Data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH ပြန်တယ် |
| `APC` | Asynchronous Procedure Call — thread က alertable wait ထဲ ဝင်တဲ့အခါ ကြားဖြတ် ခေါ်ခံရတဲ့ callback |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Entry တွေ buffer ထဲ ရောက်ပြီ |
| 0x80000006 STATUS_NO_MORE_FILES | စာရင်းကုန်ပြီ / pattern နဲ့ ကိုက်တာ မရှိတော့ဘူး — ပုံမှန် အဆုံး |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer က entry တစ်ခုတောင် မဆန့်ဘူး — ကြီးပြီး ပြန်ခေါ် |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Directory class မဟုတ်တာ ပေးမိတယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | FILE_LIST_DIRECTORY access မပါဘူး |

## Example

```c
// hDir = NtCreateFile နဲ့ ဖွင့်ထားတဲ့ folder handle
BYTE buf[65536];
IO_STATUS_BLOCK iosb;
BOOLEAN restart = TRUE;
for (;;) {
    NTSTATUS st = NtQueryDirectoryFile(hDir, NULL, NULL, NULL, &iosb,
        buf, sizeof(buf), FileBothDirectoryInformation,
        FALSE, NULL, restart);
    restart = FALSE;
    if (st == STATUS_NO_MORE_FILES) break;
    if (!NT_SUCCESS(st)) break; // error
    for (BYTE *p = buf;;) {
        FILE_BOTH_DIR_INFORMATION *e = (FILE_BOTH_DIR_INFORMATION *)p;
        // e->FileName, e->FileNameLength (byte) နဲ့ နာမည်ဖတ်
        if (e->NextEntryOffset == 0) break;
        p += e->NextEntryOffset;
    }
}
```
